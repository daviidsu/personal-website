"use client";

import { Canvas } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import type { ReactNode } from "react";

function FloatingOrb({
  position,
  color,
  size,
}: {
  position: [number, number, number];
  color: string;
  size: number;
}) {
  return (
    <Float
      speed={1.4}
      rotationIntensity={0.4}
      floatIntensity={0.7}
      position={position}
    >
      <mesh>
        <icosahedronGeometry args={[size, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>
    </Float>
  );
}

function SceneContents() {
  return (
    <>
      <color attach="background" args={["#020617"]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        intensity={1.2}
        position={[2, 4, 3]}
        color="#38bdf8"
      />
      <directionalLight
        intensity={0.7}
        position={[-3, -2, -1]}
        color="#f97316"
      />

      <group position={[0, 0.2, 0]}>
        <FloatingOrb position={[-1.4, 0.6, -2]} color="#38bdf8" size={0.8} />
        <FloatingOrb position={[1.2, -0.4, -2.5]} color="#a855f7" size={0.6} />
        <FloatingOrb position={[0.2, 0.1, -1.4]} color="#f97316" size={0.45} />
      </group>
    </>
  );
}

export function HeroScene({ children }: { children?: ReactNode }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      className="h-full w-full"
    >
      <PerspectiveCamera makeDefault position={[0, 0, 4]} />
      <SceneContents />
    </Canvas>
  );
}

