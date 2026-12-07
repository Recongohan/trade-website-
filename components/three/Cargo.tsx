"use client";
import { useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { C, G, live, useScene } from "./shared";

type Where = "quay" | "truck" | "ship";
type Carton = { id: number; home: THREE.Vector3; where: Where; slot: number; color: string };

const HOMES = [
  [-1.4, 1.2],
  [-0.2, 1.4],
  [-0.9, 2.5],
].map(([x, z]) => new THREE.Vector3(x, 0.3, z));
const COLORS = [C.goldLight, C.white, C.gold];
const TRUCK_SLOTS = [-1.0, -0.2];
const SHIP_SLOTS = [-0.55, 0.55, 0];
const SHIP_Z = [1.4, 1.4, 2.8];
const tmp = new THREE.Vector3();

// Drag a carton onto the truck or ship; it snaps into place with a "Loaded ✓" pop (spec §3, interaction 4).
// Kinematic, not physics: see decisions.md. On touch devices a tap loads it onto the ship.
export default function Cargo({ onLoaded }: { onLoaded?: (n: number) => void }) {
  const { mobile } = useScene();
  const [cartons, setCartons] = useState<Carton[]>(() =>
    HOMES.map((home, id) => ({ id, home, where: "quay" as Where, slot: 0, color: COLORS[id] })),
  );
  const [drag, setDrag] = useState<number | null>(null);
  const [pop, setPop] = useState<{ at: THREE.Vector3; key: number } | null>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const dragPos = useRef(new THREE.Vector3());
  const plane = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.9));

  const place = (id: number, where: Where) => {
    setCartons((cs) => {
      const used = cs.filter((c) => c.where === where).length;
      const max = where === "truck" ? TRUCK_SLOTS.length : SHIP_SLOTS.length;
      if (where !== "quay" && used >= max) return cs;
      const next = cs.map((c) => (c.id === id ? { ...c, where, slot: used } : c));
      onLoaded?.(next.filter((c) => c.where !== "quay").length);
      return next;
    });
  };

  const loadedPop = (at: THREE.Vector3) => setPop({ at: at.clone().setY(at.y + 1.4), key: Date.now() });

  const down = (e: ThreeEvent<PointerEvent>, c: Carton) => {
    if (c.where !== "quay") return;
    e.stopPropagation();
    if (mobile) {
      place(c.id, "ship");
      loadedPop(live.ship);
      return;
    }
    (e.target as Element | null)?.setPointerCapture?.(e.pointerId);
    live.dragging = true;
    dragPos.current.copy(c.home);
    setDrag(c.id);
  };

  const move = (e: ThreeEvent<PointerEvent>) => {
    if (drag === null) return;
    if (e.ray.intersectPlane(plane.current, tmp)) dragPos.current.copy(tmp);
  };

  const up = () => {
    if (drag === null) return;
    const p = dragPos.current;
    const truck = live.truck.pos;
    if (Math.hypot(p.x - truck.x, p.z - truck.z) < 1.9) {
      place(drag, "truck");
      loadedPop(truck);
    } else if (Math.abs(p.x - live.ship.x) < 1.8 && Math.abs(p.z) < 4.6) {
      place(drag, "ship");
      loadedPop(p);
    }
    live.dragging = false;
    setDrag(null);
  };

  useFrame((_, dt) => {
    // Cartons on the truck transfer to the ship when it reaches the port.
    if (live.truck.atPort && cartons.some((c) => c.where === "truck")) {
      setCartons((cs) => {
        let n = cs.filter((c) => c.where === "ship").length;
        return cs.map((c) => (c.where === "truck" && n < SHIP_SLOTS.length ? { ...c, where: "ship", slot: n++ } : c));
      });
    }
    cartons.forEach((c) => {
      const m = meshes.current[c.id];
      if (!m) return;
      if (drag === c.id) tmp.copy(dragPos.current);
      else if (c.where === "quay") tmp.copy(c.home);
      else if (c.where === "truck") {
        const off = new THREE.Vector3(TRUCK_SLOTS[c.slot], 0.85, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), live.truck.rotY);
        tmp.copy(live.truck.pos).add(off);
      } else tmp.set(live.ship.x + SHIP_SLOTS[c.slot], 0.95 + live.shipY, SHIP_Z[c.slot]);
      m.position.x = THREE.MathUtils.damp(m.position.x, tmp.x, 14, dt);
      m.position.y = THREE.MathUtils.damp(m.position.y, tmp.y, 14, dt);
      m.position.z = THREE.MathUtils.damp(m.position.z, tmp.z, 14, dt);
      if (c.where === "truck") m.rotation.y = live.truck.rotY;
    });
  });

  return (
    <group>
      {cartons.map((c) => (
        <mesh
          key={c.id}
          ref={(m) => void (meshes.current[c.id] = m)}
          geometry={G.box}
          position={c.home}
          scale={[0.6, 0.55, 0.6]}
          onPointerDown={(e) => down(e, c)}
          onPointerOver={() => c.where === "quay" && (document.body.style.cursor = "grab")}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <meshStandardMaterial color={c.color} flatShading roughness={0.8} />
        </mesh>
      ))}
      {drag !== null && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.9, 0]} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
          <planeGeometry args={[80, 80]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      )}
      {pop && (
        <Html key={pop.key} position={pop.at} center style={{ pointerEvents: "none" }}>
          <div className="loaded-pop rounded-full bg-gold px-3 py-1 text-sm font-bold text-navy-900">Loaded ✓</div>
        </Html>
      )}
    </group>
  );
}
