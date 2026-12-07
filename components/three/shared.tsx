"use client";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Outlines } from "@react-three/drei";
import * as THREE from "three";
import type { Mode } from "@/lib/site";
import { modes } from "@/lib/site";

export const C = {
  navy900: "#0b1b3f",
  navy800: "#102352",
  navy700: "#13295e",
  navy600: "#1c3775",
  navy500: "#2a4a8f",
  gold: "#c9a54c",
  goldLight: "#e8cf8a",
  white: "#f4f6fb",
  grey: "#c7cedc",
};

type SceneState = {
  mobile: boolean;
  hovered: Mode | null;
  setHovered: (m: Mode | null) => void;
  onSelect: (m: Mode, at: THREE.Vector3) => void;
};

// Live positions shared between the moving vehicles and the cargo that rides on them (mutated every frame).
export const live = {
  dragging: false,
  truck: { pos: new THREE.Vector3(), rotY: 0, atPort: false },
  shipY: 0,
  ship: new THREE.Vector3(6.7, 0, 0),
};
export const SceneCtx = createContext<SceneState | null>(null);
export const useScene = () => useContext(SceneCtx)!;

const VehicleCtx = createContext<boolean>(false);

// Hover lift, gold outline, tooltip and click-to-fly for a vehicle (spec §3, interactions 2–3).
export function Vehicle({ mode, children, tipY = 2 }: { mode: Mode; children: ReactNode; tipY?: number }) {
  const { hovered, setHovered, onSelect, mobile } = useScene();
  const lift = useRef<THREE.Group>(null);
  const hot = hovered === mode;
  useFrame((_, dt) => {
    if (!lift.current) return;
    lift.current.position.y = THREE.MathUtils.damp(lift.current.position.y, hot ? 0.35 : 0, 8, dt);
  });
  return (
    <group
      ref={lift}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(mode);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(null);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(mode, e.point.clone());
      }}
    >
      <VehicleCtx.Provider value={hot}>{children}</VehicleCtx.Provider>
      {hot && !mobile && (
        <Html position={[0, tipY, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-navy-900 shadow-lg">
            {modes[mode].title}: <span className="font-normal">{modes[mode].route}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

// Geometries are created once and shared by every part.
export const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 12),
  cone: new THREE.ConeGeometry(0.5, 1, 12),
  sphere: new THREE.SphereGeometry(0.5, 16, 12),
};

// A flat-shaded solid that gets the gold outline while its vehicle is hovered.
export function Box({
  s,
  p,
  c,
  r,
  geo = G.box,
}: {
  s: [number, number, number];
  p: [number, number, number];
  c: string;
  r?: [number, number, number];
  geo?: THREE.BufferGeometry;
}) {
  const hot = useContext(VehicleCtx);
  return (
    <mesh geometry={geo} position={p} scale={s} rotation={r}>
      <meshStandardMaterial color={c} flatShading roughness={0.75} />
      {hot && <Outlines thickness={2.5} color={C.gold} screenspace />}
    </mesh>
  );
}
