"use client";
import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Flat-shaded shader water: low waves plus faint gold glints on the crests.
export default function Water({ size = [12, 20] as [number, number], position = [8, -0.35, 0] as [number, number, number] }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: /* glsl */ `
          uniform float uTime;
          varying float vH;
          void main() {
            vec3 p = position;
            float h = sin(p.x * 0.9 + uTime * 1.2) * 0.08 + cos(p.y * 1.3 + uTime * 0.9) * 0.06;
            p.z += h;
            vH = h;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying float vH;
          void main() {
            vec3 deep = vec3(0.07, 0.16, 0.37);
            vec3 crest = vec3(0.16, 0.29, 0.56);
            vec3 c = mix(deep, crest, smoothstep(-0.1, 0.12, vH));
            c = mix(c, vec3(0.91, 0.81, 0.54), smoothstep(0.125, 0.14, vH) * 0.25);
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    [],
  );
  useFrame((s) => (mat.uniforms.uTime.value = s.clock.elapsedTime));
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} material={mat}>
      <planeGeometry args={[size[0], size[1], 48, 80]} />
    </mesh>
  );
}
