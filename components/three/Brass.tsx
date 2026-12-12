'use client';

import { Environment, Lightformer } from '@react-three/drei';

/** Warm studio lighting for brass, built from light formers so no HDR file is fetched. Rendered once. */
export function BrassLights() {
  return (
    <>
      <ambientLight intensity={0.8} color="#FFE7C2" />
      <directionalLight position={[2, 3, 4]} intensity={2.2} color="#FFE2B0" />
      <directionalLight position={[-3, 1, 3]} intensity={0.9} color="#FFB870" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={5} color="#FFD49A" position={[0, 4, 3]} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2} color="#FF9A3C" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={4} />
        <Lightformer form="rect" intensity={1.4} color="#FFFFFF" position={[5, -1, 3]} rotation-y={-Math.PI / 2} scale={[3, 5, 1]} />
        <Lightformer form="rect" intensity={3} color="#FFF4E0" position={[0, 0, 6]} scale={[10, 10, 1]} />
        <Lightformer form="circle" intensity={0.8} color="#7A3A10" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={6} />
      </Environment>
    </>
  );
}
