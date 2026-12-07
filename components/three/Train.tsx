"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, Vehicle } from "./shared";

// Oval track behind the quay.
export const TRACK = (t: number) => {
  const a = t * Math.PI * 2;
  return new THREE.Vector3(-6.5 + Math.cos(a) * 4.3, 0, 5.4 + Math.sin(a) * 2.4);
};

const CARS = [C.white, C.navy500, C.gold, C.white];

export default function Train() {
  const cars = useRef<(THREE.Group | null)[]>([]);
  useFrame((s) => {
    const base = (s.clock.elapsedTime * 0.045) % 1;
    cars.current.forEach((g, i) => {
      if (!g) return;
      const t = (base - i * 0.055 + 1) % 1;
      const p = TRACK(t);
      const n = TRACK((t + 0.001) % 1);
      g.position.copy(p);
      g.rotation.y = Math.atan2(-(n.z - p.z), n.x - p.x);
    });
  });
  return (
    <Vehicle mode="rail" tipY={2}>
      {CARS.map((c, i) => (
        <group key={i} ref={(g) => void (cars.current[i] = g)}>
          {i === 0 ? (
            <>
              <Box s={[1.4, 0.8, 0.8]} p={[0, 0.55, 0]} c={C.navy900} />
              <Box s={[0.5, 0.45, 0.82]} p={[0.45, 1.1, 0]} c={C.white} />
              <Box s={[1.42, 0.08, 0.82]} p={[0, 0.7, 0]} c={C.gold} />
            </>
          ) : (
            <>
              <Box s={[1.3, 0.15, 0.7]} p={[0, 0.25, 0]} c={C.navy900} />
              <Box s={[1.2, 0.6, 0.66]} p={[0, 0.65, 0]} c={c} />
            </>
          )}
        </group>
      ))}
    </Vehicle>
  );
}
