"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, Vehicle } from "./shared";

const PATH = (t: number) => {
  const a = t * Math.PI * 2;
  return new THREE.Vector3(Math.cos(a) * 10.5, 7 + Math.sin(a * 2) * 0.8, Math.sin(a) * 8);
};

export default function Plane() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    const t = (s.clock.elapsedTime * 0.035) % 1;
    const p = PATH(t);
    const n = PATH((t + 0.002) % 1);
    if (!ref.current) return;
    ref.current.position.copy(p);
    ref.current.lookAt(n);
    ref.current.rotateZ(-0.35); // bank into the turn
  });
  return (
    <group ref={ref}>
      <Vehicle mode="air" tipY={1.4}>
        {/* modelled nose along +z so lookAt points it forward */}
        <Box s={[0.55, 0.55, 3.2]} p={[0, 0, 0]} c={C.white} />
        <Box s={[0.45, 0.4, 0.5]} p={[0, 0.03, 1.75]} c={C.white} />
        <Box s={[4.2, 0.08, 0.8]} p={[0, -0.05, 0.1]} c={C.white} />
        <Box s={[1.5, 0.06, 0.45]} p={[0, 0.05, -1.4]} c={C.white} />
        <Box s={[0.08, 0.8, 0.55]} p={[0, 0.5, -1.4]} c={C.gold} />
        <Box s={[0.57, 0.1, 3.22]} p={[0, 0.05, 0]} c={C.gold} />
        <Box s={[0.3, 0.3, 0.7]} p={[1.1, -0.25, 0.2]} c={C.navy600} />
        <Box s={[0.3, 0.3, 0.7]} p={[-1.1, -0.25, 0.2]} c={C.navy600} />
      </Vehicle>
    </group>
  );
}
