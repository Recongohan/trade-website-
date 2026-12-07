"use client";
import { Canvas } from "@react-three/fiber";
import { View, PerspectiveCamera } from "@react-three/drei";
import { Bottle, Shirt, Board, Tap } from "./DivisionModels";

const MODELS = { bottle: Bottle, shirt: Shirt, board: Board, tap: Tap };

// A tracked view inside a card. All views draw into the one shared canvas below (drei <View>), instead of four WebGL contexts.
export function DivisionView({ model }: { model: keyof typeof MODELS }) {
  const Model = MODELS[model];
  return (
    <View className="absolute inset-0">
      <PerspectiveCamera makeDefault position={[0, 1.2, 5]} fov={35} onUpdate={(c) => c.lookAt(0, 0, 0)} />
      <hemisphereLight args={["#ffffff", "#0b1b3f", 1.3]} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff4dc" />
      <Model />
    </View>
  );
}

export default function DivisionCanvas({ eventSource }: { eventSource: React.RefObject<HTMLElement | null> }) {
  return (
    <Canvas eventSource={eventSource as React.RefObject<HTMLElement>} dpr={[1, 1.5]} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5 }}>
      <View.Port />
    </Canvas>
  );
}
