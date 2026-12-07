"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { C, G } from "./shared";
import { TRACK } from "./Train";

function Solid({ s, p, c, r, geo = G.box }: { s: [number, number, number]; p: [number, number, number]; c: string; r?: [number, number, number]; geo?: THREE.BufferGeometry }) {
  return (
    <mesh geometry={geo} position={p} scale={s} rotation={r}>
      <meshStandardMaterial color={c} flatShading roughness={0.8} />
    </mesh>
  );
}

function Crane({ z }: { z: number }) {
  return (
    <group position={[2.1, 0, z]}>
      {[-0.6, 0.6].map((dz) => (
        <group key={dz}>
          <Solid s={[0.18, 4.2, 0.18]} p={[-0.4, 2.1, dz]} c={C.white} />
          <Solid s={[0.18, 4.2, 0.18]} p={[0.8, 2.1, dz]} c={C.white} />
        </group>
      ))}
      <Solid s={[7.4, 0.28, 1.5]} p={[2.6, 4.3, 0]} c={C.gold} />
      <Solid s={[1.1, 0.7, 1.1]} p={[0.2, 4.8, 0]} c={C.white} />
      <Solid s={[0.6, 0.3, 0.8]} p={[4.6, 4.0, 0]} c={C.navy900} />
      <Solid s={[0.04, 1.6, 0.04]} p={[4.6, 3.1, 0]} c={C.grey} />
    </group>
  );
}

// Stacked containers as one instanced mesh (spec §3 performance rules).
function Containers({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cells = useMemo(() => {
    const out: { p: THREE.Vector3; c: string }[] = [];
    const palette = [C.white, C.navy500, C.gold, C.grey, C.navy600];
    const rows = mobile ? 2 : 4;
    for (let x = 0; x < 2; x++)
      for (let z = 0; z < rows; z++) {
        const h = 1 + ((x * 7 + z * 3) % 3);
        for (let y = 0; y < h; y++) out.push({ p: new THREE.Vector3(-2.2 + x * 1.15, 0.36 + y * 0.72, -7.6 + z * 0.82), c: palette[(x + z * 2 + y) % palette.length] });
      }
    return out;
  }, [mobile]);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    cells.forEach((cell, i) => {
      m.compose(cell.p, new THREE.Quaternion(), new THREE.Vector3(1.05, 0.7, 0.75));
      ref.current!.setMatrixAt(i, m);
      ref.current!.setColorAt(i, col.set(cell.c));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [cells]);
  return (
    <instancedMesh ref={ref} args={[G.box, undefined, cells.length]} key={cells.length}>
      <meshStandardMaterial flatShading roughness={0.8} />
    </instancedMesh>
  );
}

function Track() {
  const geo = useMemo(() => {
    const pts = Array.from({ length: 97 }, (_, i) => TRACK(i / 96)).map((v) => v.setY(0.03));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 160, 0.12, 4, true);
  }, []);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={C.gold} roughness={0.5} />
    </mesh>
  );
}

export default function Port({ mobile }: { mobile: boolean }) {
  return (
    <group>
      {/* Land slab with a gold edge along the quay */}
      <Solid s={[14.5, 0.8, 20]} p={[-4.75, -0.4, 0]} c={C.navy600} />
      <Solid s={[0.12, 0.82, 20]} p={[2.5, -0.4, 0]} c={C.gold} />
      {/* Road from the warehouse to the cranes */}
      <Solid s={[10.5, 0.02, 1.3]} p={[-3.2, 0.01, -1.8]} c={C.navy800} />
      {Array.from({ length: 8 }, (_, i) => (
        <Solid key={i} s={[0.6, 0.03, 0.08]} p={[-7.6 + i * 1.25, 0.02, -1.8]} c={C.goldLight} />
      ))}
      {/* Warehouse */}
      <group position={[-6.4, 0, -5.6]}>
        <Solid s={[4.6, 2.4, 3]} p={[0, 1.2, 0]} c={C.white} />
        <Solid s={[4.8, 0.3, 3.2]} p={[0, 2.55, 0]} c={C.navy700} />
        <Solid s={[1.4, 1.4, 0.05]} p={[0.8, 0.7, 1.52]} c={C.navy800} />
        <Solid s={[0.9, 0.9, 0.05]} p={[-1, 0.8, 1.52]} c={C.navy800} />
        {[-1.4, 0, 1.4].map((x) => (
          <Solid key={x} s={[0.9, 0.12, 0.6]} p={[x, 2.76, 0]} c={C.grey} />
        ))}
        <Solid s={[3.6, 0.08, 0.12]} p={[0, 2.2, 1.53]} c={C.gold} />
      </group>
      <Crane z={-4.2} />
      {!mobile && <Crane z={2.2} />}
      <Containers mobile={mobile} />
      {!mobile && <Track />}
    </group>
  );
}
