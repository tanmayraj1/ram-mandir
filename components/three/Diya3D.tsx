'use client';

import { Billboard } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  LatheGeometry,
  Vector2,
  type PointLight,
  type ShaderMaterial,
} from 'three';
import { BrassLights } from './Brass';
import { Scene } from './Scene';
import type { DiyaOptions, Scene3DProps } from './types';

const RIM = 0.42;
const SPOUT = { x: 1.18, y: 0.5 };

/** Shallow clay-lamp bowl, lathed and then pinched into a spout on +x. */
function bowlGeometry() {
  const profile = [
    [0, 0],
    [0.32, 0.02],
    [0.62, 0.1],
    [0.86, 0.26],
    [0.96, 0.4],
    [0.93, RIM],
    [0.86, 0.38],
    [0.6, 0.27],
    [0, 0.24],
  ].map(([x, y]) => new Vector2(x, y));
  const geo = new LatheGeometry(profile, 64);
  const pos = geo.attributes.position!;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const w = Math.pow(Math.max(0, Math.cos(angle)), 10) * (y / RIM); // only near the rim, facing +x
    const pinch = 1 - 0.55 * w * Math.min(1, Math.abs(Math.sin(angle)) * 4);
    pos.setXYZ(i, x * (1 + 0.32 * w), y + 0.1 * w * w, z * pinch);
  }
  geo.computeVertexNormals();
  return geo;
}

function standGeometry() {
  const profile = [
    [0, -0.42],
    [0.42, -0.42],
    [0.44, -0.38],
    [0.2, -0.3],
    [0.14, -0.12],
    [0.22, 0.02],
    [0, 0.02],
  ].map(([x, y]) => new Vector2(x, y));
  return new LatheGeometry(profile, 40);
}

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Soft teardrop with a flickering, swaying tip. Additive, so the two layers glow where they overlap.
const fragment = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  float wobble(float t) {
    return sin(t * 7.1 + uSeed) * 0.5 + sin(t * 11.3 + uSeed * 2.0) * 0.3 + sin(t * 17.9) * 0.2;
  }
  void main() {
    float y = vUv.y / (1.0 + 0.12 * wobble(uTime));
    float x = (vUv.x - 0.5) * 2.0 - 0.18 * wobble(uTime * 0.8) * y * y;
    float hw = sqrt(max(y, 0.0)) * pow(max(1.0 - y, 0.0), 0.7) * 1.45;
    float edge = 1.0 - smoothstep(hw * 0.35, hw, abs(x));
    float a = edge * smoothstep(0.0, 0.06, y) * (1.0 - smoothstep(0.92, 1.0, y));
    gl_FragColor = vec4(uColor * uStrength, a * uStrength);
  }
`;

const glowFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(1.0 - d, 0.0), 2.2) * (0.6 + 0.06 * sin(uTime * 9.0));
    gl_FragColor = vec4(vec3(0.99, 0.73, 0.45) * a, a);
  }
`;

function flameMaterialProps(color: string, seed: number, strength: number) {
  return {
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: seed },
      uColor: { value: new Color(color) },
      uStrength: { value: strength },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  };
}

function Lamp() {
  const bowl = useMemo(() => bowlGeometry(), []);
  const stand = useMemo(() => standGeometry(), []);
  useEffect(
    () => () => {
      bowl.dispose();
      stand.dispose();
    },
    [bowl, stand],
  );
  const outer = useRef<ShaderMaterial>(null);
  const inner = useRef<ShaderMaterial>(null);
  const glow = useRef<ShaderMaterial>(null);
  const light = useRef<PointLight>(null);
  const outerProps = useMemo(() => flameMaterialProps('#F97316', 0.3, 1), []);
  const innerProps = useMemo(() => flameMaterialProps('#FDE047', 1.7, 1.15), []);
  const glowProps = useMemo(
    () => ({
      vertexShader: vertex,
      fragmentShader: glowFragment,
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (const m of [outer.current, inner.current, glow.current]) if (m) m.uniforms.uTime!.value = t;
    // The lamp light flickers with the same rhythm as the flame shader.
    const w = Math.sin(t * 7.1 + 0.3) * 0.5 + Math.sin(t * 11.3 + 0.6) * 0.3 + Math.sin(t * 17.9) * 0.2;
    if (light.current) light.current.intensity = 2.2 * (1 + 0.18 * w);
  });

  return (
    <group position={[-0.16, -0.1, 0]} rotation-y={-0.35}>
      <mesh geometry={bowl}>
        <meshStandardMaterial color="#E8B04A" metalness={0.75} roughness={0.3} side={DoubleSide} />
      </mesh>
      <mesh geometry={stand}>
        <meshStandardMaterial color="#C98A1B" metalness={0.75} roughness={0.35} />
      </mesh>
      {/* Ghee surface */}
      <mesh position={[0, 0.33, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.82, 48]} />
        <meshStandardMaterial color="#9A6212" metalness={0.3} roughness={0.2} />
      </mesh>
      {/* Wick, resting in the spout */}
      <mesh position={[SPOUT.x - 0.12, SPOUT.y - 0.06, 0]} rotation-z={-0.9}>
        <cylinderGeometry args={[0.025, 0.03, 0.26, 8]} />
        <meshStandardMaterial color="#3B2405" roughness={0.9} />
      </mesh>
      <Billboard position={[SPOUT.x, SPOUT.y + 0.4, 0]}>
        <mesh position={[0, 0.06, 0.01]}>
          <planeGeometry args={[1.6, 1.6]} />
          <shaderMaterial ref={glow} {...glowProps} />
        </mesh>
        <mesh>
          <planeGeometry args={[0.46, 0.9]} />
          <shaderMaterial ref={outer} {...outerProps} />
        </mesh>
        <mesh position={[0, -0.1, 0.02]}>
          <planeGeometry args={[0.26, 0.56]} />
          <shaderMaterial ref={inner} {...innerProps} />
        </mesh>
      </Billboard>
      <pointLight ref={light} position={[SPOUT.x, SPOUT.y + 0.5, 0.2]} color="#FFB45E" intensity={2.2} distance={4} decay={1.6} />
    </group>
  );
}

/** Brass diya with a shader flame and a flickering lamp light (brief section 8). Decorative. */
export default function Diya3D({ onReady }: Scene3DProps<DiyaOptions>) {
  return (
    <Scene camera={{ position: [0, 1.1, 3.6], fov: 36 }} onReady={onReady}>
      <BrassLights />
      <group position={[0, -0.25, 0]}>
        <Lamp />
      </group>
    </Scene>
  );
}
