"use client";
import { forwardRef, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { C } from "./shared";

// lat/lon → point on a sphere of radius r
const ll = (lat: number, lon: number, r: number) => {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const th = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};

// Small globe with India (Goa) pulsing in gold.
const Globe = forwardRef<THREE.Group, { position: [number, number, number] }>(function Globe({ position }, outer) {
  const spin = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const goa = ll(15.5, 73.8, 1.0);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (spin.current) spin.current.rotation.y = -1.9 + Math.sin(t * 0.25) * 0.35;
    if (pulse.current) {
      const k = (t * 0.8) % 1;
      pulse.current.scale.setScalar(1 + k * 2.5);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = 1 - k;
    }
  });
  return (
    <group ref={outer} position={position}>
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.7, 0.9, 0.3, 16]} />
        <meshStandardMaterial color={C.navy900} flatShading />
      </mesh>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color={C.navy500} flatShading roughness={0.6} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.005, 2]} />
          <meshBasicMaterial color={C.goldLight} wireframe transparent opacity={0.25} />
        </mesh>
        <group position={goa} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), goa.clone().normalize())}>
          <mesh>
            <circleGeometry args={[0.07, 16]} />
            <meshBasicMaterial color={C.gold} />
          </mesh>
          <mesh ref={pulse}>
            <ringGeometry args={[0.07, 0.1, 24]} />
            <meshBasicMaterial color={C.goldLight} transparent side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>
    </group>
  );
});
export default Globe;
