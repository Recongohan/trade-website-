"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, C, G, Vehicle, live } from "./shared";

const FROM = -7.2;
const TO = 0.4;
const Z = -1.8;
const ease = (k: number) => k * k * (3 - 2 * k);

// Drives warehouse → port → warehouse; pauses while a carton is being dragged so it can be hit.
export default function Truck() {
  const ref = useRef<THREE.Group>(null);
  const clock = useRef(0);
  useFrame((_, dt) => {
    if (!live.dragging) clock.current += Math.min(dt, 0.1);
    const t = clock.current % 14;
    let x = FROM;
    let rot = 0;
    if (t < 1.5) x = FROM;
    else if (t < 6.5) x = THREE.MathUtils.lerp(FROM, TO, ease((t - 1.5) / 5));
    else if (t < 8) {
      x = TO;
      rot = ease((t - 6.5) / 1.5) * Math.PI;
    } else if (t < 13) {
      x = THREE.MathUtils.lerp(TO, FROM, ease((t - 8) / 5));
      rot = Math.PI;
    } else {
      x = FROM;
      rot = Math.PI + ease((t - 13) / 1) * Math.PI;
    }
    live.truck.pos.set(x, 0, Z);
    live.truck.rotY = rot;
    live.truck.atPort = t > 6.5 && t < 7;
    if (ref.current) {
      ref.current.position.copy(live.truck.pos);
      ref.current.rotation.y = rot;
    }
  });
  return (
    <group ref={ref}>
      <Vehicle mode="road" tipY={2.2}>
        <Box s={[1.0, 1.0, 1.0]} p={[0.95, 0.75, 0]} c={C.white} />
        <Box s={[0.08, 0.45, 0.86]} p={[1.46, 0.92, 0]} c={C.navy800} />
        <Box s={[2.0, 0.22, 1.05]} p={[-0.6, 0.42, 0]} c={C.navy900} />
        <Box s={[2.0, 0.07, 1.06]} p={[-0.6, 0.55, 0]} c={C.gold} />
        <Box s={[0.08, 0.5, 1.05]} p={[-1.58, 0.8, 0]} c={C.white} />
        {[0.95, -0.2, -1.1].map((x) =>
          [-0.5, 0.5].map((z) => <Box key={`${x}${z}`} s={[0.48, 0.18, 0.48]} p={[x, 0.24, z]} r={[Math.PI / 2, 0, 0]} c={C.navy900} geo={G.cyl} />),
        )}
      </Vehicle>
    </group>
  );
}
