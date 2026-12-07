"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { C } from "./shared";

// Small illustrative low-poly models for the division cards.
function Spin({ children, speed = 0.5 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => ref.current && (ref.current.rotation.y += dt * speed));
  return <group ref={ref} rotation={[0.25, 0, 0]}>{children}</group>;
}
const M = ({ c, ...p }: { c: string } & Record<string, unknown>) => <meshStandardMaterial color={c} flatShading roughness={0.5} metalness={0.15} {...p} />;

export function Bottle() {
  return (
    <Spin>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.75, 0.85, 1.6, 8]} />
        <M c="#e8eef8" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.62, 0.7, 1.1, 8]} />
        <M c={C.goldLight} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.22, 0.3, 0.35, 8]} />
        <M c={C.gold} metalness={0.6} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.55, 0.5, 0.55]} />
        <M c={C.navy900} />
      </mesh>
    </Spin>
  );
}

export function Shirt() {
  return (
    <Spin>
      <mesh>
        <boxGeometry args={[1.8, 0.28, 2.1]} />
        <M c={C.white} />
      </mesh>
      <mesh position={[0, 0.16, -0.85]}>
        <boxGeometry args={[0.8, 0.12, 0.35]} />
        <M c={C.navy600} />
      </mesh>
      <mesh position={[0, 0.15, 0.1]}>
        <boxGeometry args={[0.08, 0.04, 1.7]} />
        <M c={C.gold} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[1.8, 0.2, 2.1]} />
        <M c={C.navy500} />
      </mesh>
    </Spin>
  );
}

export function Board() {
  return (
    <Spin speed={0.35}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 0.12 - 0.12, i * 0.2 - 0.2, -i * 0.12]}>
          <boxGeometry args={[2.2, 0.16, 1.5]} />
          <M c={i === 2 ? "#f3f1ea" : C.grey} />
        </mesh>
      ))}
      <mesh position={[0.12, 0.1, 0.77]}>
        <boxGeometry args={[2.2, 0.05, 0.02]} />
        <M c={C.gold} />
      </mesh>
    </Spin>
  );
}

export function Tap() {
  return (
    <Spin>
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.2, 16]} />
        <M c={C.navy900} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 1.5, 16]} />
        <M c={C.gold} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.45, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 1.0, 12]} />
        <M c={C.gold} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.92, 0.45, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.35, 12]} />
        <M c={C.gold} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.05, 0.85, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.7, 0.1, 0.18]} />
        <M c={C.navy600} />
      </mesh>
    </Spin>
  );
}
