"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment } from "@react-three/drei";
import { useRef } from "react";

function GoldRing() {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.4;
    ref.current.rotation.x += delta * 0.2;
  });
  return (
    <mesh ref={ref} position={[0, 0.2, 0]}>
      <torusGeometry args={[1.4, 0.35, 64, 160]} />
      <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
    </mesh>
  );
}

function DiamondNecklace() {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.y -= delta * 0.25;
  });
  return (
    <group ref={ref} position={[1.8, -0.6, 0]}>
      <mesh>
        <torusKnotGeometry args={[0.5, 0.12, 120, 16]} />
        <meshStandardMaterial color="#F5E6B3" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.8, 0]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#ffffff" metalness={0.4} roughness={0.05} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-5, -2, 3]} intensity={0.8} color="#B76E79" />
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
          <GoldRing />
        </Float>
        <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.9}>
          <DiamondNecklace />
        </Float>
        <Sparkles count={80} size={1.8} scale={[8, 5, 5]} speed={0.6} color="#FFDFA3" />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
