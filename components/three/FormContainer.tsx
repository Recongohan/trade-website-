"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { C } from "./shared";

function Box({ progress }: { progress: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Group>(null);
  const speed = useRef(0.3);
  useFrame((_, dt) => {
    speed.current = THREE.MathUtils.damp(speed.current, 0.3 + progress.current * 4, 3, dt);
    if (ref.current) {
      ref.current.rotation.y += dt * speed.current;
      ref.current.position.y = Math.sin(performance.now() / 700) * 0.08;
    }
  });
  return (
    <group ref={ref} rotation={[0.3, 0, 0.1]}>
      <mesh>
        <boxGeometry args={[2.4, 1.1, 1.1]} />
        <meshStandardMaterial color={C.navy600} flatShading roughness={0.6} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-1.0 + i * 0.25, 0, 0.56]}>
          <boxGeometry args={[0.06, 0.95, 0.02]} />
          <meshStandardMaterial color={C.navy500} />
        </mesh>
      ))}
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[2.42, 0.04, 1.12]} />
        <meshStandardMaterial color={C.gold} />
      </mesh>
      <mesh position={[1.21, 0, 0]}>
        <boxGeometry args={[0.02, 0.9, 0.9]} />
        <meshStandardMaterial color={C.goldLight} />
      </mesh>
    </group>
  );
}

// Floating container that spins faster as the contact form fills (spec §6).
export default function FormContainer({ progress }: { progress: React.MutableRefObject<number> }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.6, 4.2], fov: 35 }} gl={{ alpha: true }}>
      <hemisphereLight args={["#ffffff", C.navy900, 1.2]} />
      <directionalLight position={[3, 4, 3]} intensity={1.5} color="#fff4dc" />
      <Box progress={progress} />
    </Canvas>
  );
}
