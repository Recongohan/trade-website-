"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, G, Vehicle, live } from "./shared";

export default function Ship() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (!ref.current) return;
    live.shipY = Math.sin(t * 1.1) * 0.08;
    ref.current.position.y = -0.3 + live.shipY;
    ref.current.rotation.x = Math.sin(t * 0.8) * 0.02;
    ref.current.rotation.z = Math.cos(t * 0.7) * 0.015;
  });
  const stack = [
    [-0.55, -2.6, C.white], [0.55, -2.6, C.navy500], [-0.55, -1.2, C.gold], [0.55, -1.2, C.white],
  ] as const;
  return (
    <group ref={ref} position={[6.7, -0.3, 0]}>
      <Vehicle mode="sea" tipY={3.4}>
        <Box s={[2.5, 0.9, 8.4]} p={[0, 0.2, 0]} c={C.white} />
        <Box s={[2.52, 0.25, 8.42]} p={[0, -0.12, 0]} c={C.navy900} />
        <Box s={[1.25, 0.9, 1.25]} p={[0, 0.2, 4.4]} c={C.white} r={[0, Math.PI / 4, 0]} geo={G.box} />
        <Box s={[2.0, 1.4, 1.4]} p={[0, 1.35, -3.3]} c={C.white} />
        <Box s={[2.1, 0.22, 1.5]} p={[0, 2.12, -3.3]} c={C.navy700} />
        <Box s={[0.4, 0.9, 0.4]} p={[0, 2.6, -3.6]} c={C.gold} geo={G.cyl} />
        <Box s={[2.52, 0.08, 8.42]} p={[0, 0.6, 0]} c={C.gold} />
        {stack.map(([x, z, c]) => (
          <Box key={`${x}${z}`} s={[1, 0.65, 1.3]} p={[x, 0.98, z]} c={c} />
        ))}
      </Vehicle>
    </group>
  );
}
