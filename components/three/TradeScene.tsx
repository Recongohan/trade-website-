"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import type { Mode } from "@/lib/site";
import { C, SceneCtx, live } from "./shared";
import Water from "./Water";
import Port from "./Port";
import Ship from "./Ship";
import Truck from "./Truck";
import Train from "./Train";
import Plane from "./Plane";
import Cargo from "./Cargo";
import Globe from "./Globe";

const TARGET = new THREE.Vector3(-0.5, 0.5, 0.5);
const HOME_DIR = new THREE.Vector3(1, 0.82, 1).normalize();
const GLOBE_AT = new THREE.Vector3(1.2, 1.45, 7.6);

export type SceneHandle = { select: (m: Mode | null) => void };

type Props = {
  mobile: boolean;
  active: boolean;
  selected: Mode | null;
  onSelect: (m: Mode | null) => void;
  scroll: React.MutableRefObject<number>;
  tilt: React.MutableRefObject<{ x: number; y: number }>;
  onLoaded?: (n: number) => void;
};

// Where to fly for each mode when chosen from the keyboard chips (the vehicles move, so clicks use the hit point).
const MODE_SPOT: Record<Mode, THREE.Vector3> = {
  sea: new THREE.Vector3(6.7, 0.5, 0),
  air: new THREE.Vector3(0, 7, 0),
  road: new THREE.Vector3(-3.5, 0.5, -1.8),
  rail: new THREE.Vector3(-6.5, 0.5, 5.4),
};

function Rig({ selected, flyTo, scroll, tilt, mobile, distance }: { selected: Mode | null; flyTo: THREE.Vector3 | null; scroll: Props["scroll"]; tilt: Props["tilt"]; mobile: boolean; distance: number }) {
  const { camera } = useThree();
  const view = useMemo(() => ({ dist: distance, target: TARGET.clone() }), [distance]);
  const world = useRef<THREE.Group>(null);
  const diorama = useRef<THREE.Group>(null);
  const globe = useRef<THREE.Group>(null);
  const cur = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const t = flyTo ?? TARGET;
    gsap.to(view.target, { x: t.x, y: t.y, z: t.z, duration: 1.2, ease: "power3.inOut" });
    gsap.to(view, { dist: selected ? distance * 0.45 : distance, duration: 1.2, ease: "power3.inOut" });
  }, [selected, flyTo, view, distance]);

  useFrame((_, dt) => {
    const p = scroll.current;
    cur.current.x = THREE.MathUtils.damp(cur.current.x, tilt.current.x, 4, dt);
    cur.current.y = THREE.MathUtils.damp(cur.current.y, tilt.current.y, 4, dt);
    if (world.current) {
      const max = THREE.MathUtils.degToRad(4);
      world.current.rotation.set(cur.current.y * max, cur.current.x * max, 0);
    }
    // Scroll exit: camera pulls back, the diorama shrinks into the globe, the globe grows.
    if (diorama.current) {
      const s = 1 - 0.85 * p;
      diorama.current.scale.setScalar(s);
      diorama.current.position.copy(GLOBE_AT).multiplyScalar(1 - s);
    }
    if (globe.current) globe.current.scale.setScalar(1 + p * 2.2);
    const d = view.dist * (1 + p * 0.5);
    camera.position.copy(view.target).addScaledVector(HOME_DIR, d);
    camera.lookAt(view.target);
  });

  return (
    <group ref={world}>
      <group ref={diorama}>
        <Port mobile={mobile} />
        <Water />
        <Ship />
        <Truck />
        {!mobile && <Train />}
        <Plane />
        <Cargo />
      </group>
      <Globe ref={globe} position={GLOBE_AT.toArray() as [number, number, number]} />
    </group>
  );
}

export default function TradeScene({ mobile, active, selected, onSelect, scroll, tilt }: Props) {
  const [hovered, setHovered] = useState<Mode | null>(null);
  const [flyTo, setFlyTo] = useState<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (!selected) setFlyTo(null);
    else setFlyTo((f) => f ?? MODE_SPOT[selected]);
  }, [selected]);

  const ctx = useMemo(
    () => ({
      mobile,
      hovered,
      setHovered,
      onSelect: (m: Mode, at: THREE.Vector3) => {
        if (live.dragging) return;
        setFlyTo(at);
        onSelect(m);
      },
    }),
    [mobile, hovered, onSelect],
  );

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      camera={{ fov: 25, near: 1, far: 300, position: [40, 34, 40] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => onSelect(null)}
      aria-label="Interactive 3D port scene"
      role="img"
    >
      <hemisphereLight args={["#dfe6ff", C.navy900, 1.1]} />
      <directionalLight position={[12, 20, 8]} intensity={1.6} color="#fff4dc" />
      <directionalLight position={[-10, 8, -6]} intensity={0.35} color="#9fb4ff" />
      <SceneCtx.Provider value={ctx}>
        <Rig selected={selected} flyTo={flyTo} scroll={scroll} tilt={tilt} mobile={mobile} distance={mobile ? 72 : 62} />
      </SceneCtx.Provider>
    </Canvas>
  );
}
