'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Color, DoubleSide, Object3D, Shape, ShapeGeometry, type InstancedMesh } from 'three';
import { Scene } from './Scene';
import type { PetalOptions, Scene3DProps } from './types';

const COLORS = ['#F97316', '#F59E0B', '#FBBF24', '#EA580C', '#FDBA74'];

function petalGeometry() {
  const s = new Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(0.42, -0.3, 0.38, 0.32, 0, 0.5);
  s.bezierCurveTo(-0.38, 0.32, -0.42, -0.3, 0, -0.5);
  const g = new ShapeGeometry(s, 6);
  g.scale(0.1, 0.15, 1);
  return g;
}

/** Small seeded PRNG so the petal layout is pure and the same on every visit. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Petal {
  x: number;
  y: number;
  z: number;
  fall: number;
  sway: number;
  phase: number;
  spinX: number;
  spinY: number;
  spinZ: number;
  scale: number;
}

function Petals({ count }: { count: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const { viewport } = useThree();
  const geometry = useMemo(() => petalGeometry(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const w = viewport.width;
  const h = viewport.height;
  const petals = useMemo<Petal[]>(() => {
    const r = rng(count);
    return Array.from({ length: count }, () => ({
      x: (r() - 0.5) * w,
      y: (r() - 0.5) * h,
      z: (r() - 0.5) * 3,
      fall: 0.18 + r() * 0.3,
      sway: 0.15 + r() * 0.35,
      phase: r() * Math.PI * 2,
      spinX: (r() - 0.5) * 1.6,
      spinY: (r() - 0.5) * 1.6,
      spinZ: (r() - 0.5) * 0.8,
      scale: 0.7 + r() * 0.7,
    }));
  }, [count, w, h]);
  const respawn = useMemo(() => rng(count * 7 + 1), [count]);
  const dummy = useMemo(() => new Object3D(), []);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const c = new Color();
    petals.forEach((_, i) => m.setColorAt(i, c.set(COLORS[i % COLORS.length]!)));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [petals]);

  useFrame(({ clock, viewport: vp }, delta) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    const top = vp.height / 2 + 0.4;
    petals.forEach((p, i) => {
      p.y -= p.fall * delta;
      if (p.y < -top) {
        p.y = top;
        p.x = (respawn() - 0.5) * vp.width;
      }
      dummy.position.set(p.x + Math.sin(t * p.sway + p.phase) * 0.35, p.y, p.z);
      dummy.rotation.set(t * p.spinX + p.phase, t * p.spinY, t * p.spinZ + p.phase);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, count]} frustumCulled={false}>
      {/* Flat colours, as everywhere on the site; the tumbling gives the depth. */}
      <meshBasicMaterial side={DoubleSide} transparent opacity={0.85} toneMapped={false} />
    </instancedMesh>
  );
}

/** Marigold petals drifting down: one instanced mesh, 150-300 petals (half below 768px). Decorative. */
export default function MarigoldPetals({ options, onReady }: Scene3DProps<PetalOptions>) {
  const full = options.count ?? 160;
  const count = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches ? Math.round(full / 2) : full;
  return (
    <Scene camera={{ position: [0, 0, 8], fov: 50 }} onReady={onReady}>
      <Petals count={count} />
    </Scene>
  );
}
