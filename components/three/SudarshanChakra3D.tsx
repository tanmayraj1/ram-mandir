'use client';

import { Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { ExtrudeGeometry, MathUtils, Shape, type Group } from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { CHAKRA_DOTS, CHAKRA_RINGS, CHAKRA_SPOKES, CHAKRA_TEETH } from '@/components/symbols/chakra-paths';
import { BrassLights } from './Brass';
import { Scene, passProgress } from './Scene';
import type { ChakraOptions, Scene3DProps } from './types';

function pathShapes(d: string) {
  const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  return svg.paths.flatMap((p) => p.toShapes());
}

function ring(cx: number, cy: number, outer: number, inner: number) {
  const s = new Shape().absarc(cx, cy, outer, 0, Math.PI * 2, false);
  const hole = new Shape().absarc(cx, cy, inner, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function disc(cx: number, cy: number, r: number) {
  return new Shape().absarc(cx, cy, r, 0, Math.PI * 2, false);
}

/** One extruded geometry (a single draw call) from the same paths the SVG chakra uses, in a 2-unit circle. */
function buildGeometry() {
  const { outer, inner, hub } = CHAKRA_RINGS;
  const shapes = [
    ...pathShapes(CHAKRA_TEETH),
    ...pathShapes(CHAKRA_SPOKES),
    ring(100, 100, outer + 2.5, outer - 2.5),
    ring(100, 100, inner + 1.25, inner - 1.25),
    ...CHAKRA_DOTS.map(([x, y]) => disc(x, y, 2.4)),
    ring(100, 100, hub, 9),
    disc(100, 100, 7),
  ];
  const geo = new ExtrudeGeometry(shapes, {
    depth: 6,
    bevelEnabled: true,
    bevelThickness: 1.2,
    bevelSize: 0.7,
    bevelSegments: 2,
    curveSegments: 10,
  });
  // SVG space (y down, 0-200) to a centred, y-up chakra of radius 1.
  geo.translate(-100, -100, -3);
  geo.scale(0.01, -0.01, 0.01);
  geo.computeVertexNormals();
  return geo;
}

function Chakra({ color, tilt, speed, scroll, hero }: ChakraOptions) {
  const spin = useRef<Group>(null);
  const idle = useRef(0);
  const extra = useRef(0);
  const anchor = useRef<Element | null>(null);
  const geometry = useMemo(() => buildGeometry(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const g = spin.current;
    if (!g) return;
    idle.current += (delta * Math.PI * 2) / speed;
    let target = 0;
    if (scroll || hero) {
      anchor.current ??= state.gl.domElement.closest(hero ? 'section' : '[data-3d]');
      if (hero && anchor.current) {
        const r = anchor.current.getBoundingClientRect();
        target = MathUtils.degToRad(180) * Math.min(1, Math.max(0, -r.top / r.height));
      } else {
        target = MathUtils.degToRad(240) * passProgress(anchor.current);
      }
    }
    // Ease toward the scroll target, like the SVG's scrubbed tween.
    extra.current += (target - extra.current) * Math.min(1, delta * 4);
    g.rotation.z = -(idle.current + extra.current);
  });

  return (
    <group rotation-x={-MathUtils.degToRad(tilt)}>
      <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.25} floatingRange={[-0.04, 0.04]}>
        <group ref={spin}>
          <mesh geometry={geometry}>
            <meshStandardMaterial color={color} metalness={0.9} roughness={0.3} envMapIntensity={1.5} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/** Brass Sudarshan chakra (brief section 8). Decorative: the canvas is aria-hidden. */
export default function SudarshanChakra3D({ options, onReady }: Scene3DProps<ChakraOptions>) {
  return (
    <Scene camera={{ position: [0, 0, 4.3], fov: 30 }} onReady={onReady}>
      <BrassLights />
      <Chakra {...options} />
    </Scene>
  );
}
