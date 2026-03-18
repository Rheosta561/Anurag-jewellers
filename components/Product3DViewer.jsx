"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls, ContactShadows } from "@react-three/drei";

function Gem({ position = [0, 0, 0], scale = 1, color = "#f5f0d8" }) {
  return (
    <mesh position={position} scale={scale}>
      <octahedronGeometry args={[0.18, 0]} />
      <meshStandardMaterial color={color} metalness={0.15} roughness={0.05} />
    </mesh>
  );
}

function RingModel({ color, accent }) {
  return (
    <group rotation={[0.3, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[1.05, 0.23, 32, 180]} />
        <meshStandardMaterial color={color} metalness={0.94} roughness={0.16} />
      </mesh>
      <mesh position={[0, 0.42, 0.04]}>
        <cylinderGeometry args={[0.12, 0.18, 0.18, 6]} />
        <meshStandardMaterial color={accent} metalness={0.92} roughness={0.18} />
      </mesh>
      <Gem position={[0, 0.72, 0.06]} scale={1.1} />
    </group>
  );
}

function BraceletModel({ color, accent }) {
  return (
    <group rotation={[0.6, 0.2, 0]}>
      <mesh>
        <torusGeometry args={[1.45, 0.18, 28, 180]} />
        <meshStandardMaterial color={color} metalness={0.94} roughness={0.18} />
      </mesh>
      {Array.from({ length: 7 }).map((_, index) => {
        const angle = (Math.PI * 2 * index) / 7;
        return (
          <mesh key={index} position={[Math.cos(angle) * 1.45, Math.sin(angle) * 1.45, 0.08]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial color={index % 2 === 0 ? accent : "#f6ead7"} roughness={0.14} />
          </mesh>
        );
      })}
    </group>
  );
}

function NecklaceModel({ color, accent }) {
  const nodes = Array.from({ length: 14 }).map((_, index) => {
    const angle = Math.PI * (0.12 + index * 0.058);
    return [Math.cos(angle) * 1.65, Math.sin(angle) * 1.18, 0];
  });

  return (
    <group rotation={[0.12, 0.12, 0]}>
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.08, 20, 20]} />
          <meshStandardMaterial color={color} metalness={0.95} roughness={0.16} />
        </mesh>
      ))}
      {nodes.slice(0, -1).map((position, index) => {
        const next = nodes[index + 1];
        const mid = [
          (position[0] + next[0]) / 2,
          (position[1] + next[1]) / 2,
          (position[2] + next[2]) / 2
        ];
        const angle = Math.atan2(next[1] - position[1], next[0] - position[0]);

        return (
          <mesh key={`link-${index}`} position={mid} rotation={[0, 0, angle]}>
            <cylinderGeometry args={[0.035, 0.035, 0.32, 16]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.16} />
          </mesh>
        );
      })}
      <mesh position={[0, -1.48, 0.08]}>
        <cylinderGeometry args={[0.1, 0.22, 0.34, 6]} />
        <meshStandardMaterial color={accent} metalness={0.92} roughness={0.18} />
      </mesh>
      <Gem position={[0, -1.92, 0.08]} scale={1.5} color="#fff6e0" />
    </group>
  );
}

function ProductModel({ product }) {
  if (product.type === "ring") return <RingModel color={product.color} accent={product.accent} />;
  if (product.type === "bracelet") {
    return <BraceletModel color={product.color} accent={product.accent} />;
  }
  return <NecklaceModel color={product.color} accent={product.accent} />;
}

export default function Product3DViewer({ product }) {
  return (
    <div className="glass animated-border relative h-[460px] overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_20%_18%,rgba(255,240,204,0.26),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(255,255,255,0.22),transparent_24%),radial-gradient(circle_at_50%_72%,rgba(212,175,55,0.16),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-2 sm:h-[560px]">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 38 }}>
        <color attach="background" args={["#0b0b0d"]} />
        <fog attach="fog" args={["#0b0b0d", 7.5, 12]} />
        <ambientLight intensity={0.55} color="#fff8ea" />
        <spotLight
          position={[3.2, 5.4, 6]}
          angle={0.42}
          penumbra={0.7}
          intensity={120}
          color="#fff3d2"
          castShadow
        />
        <spotLight
          position={[-4.5, 1.8, 5]}
          angle={0.5}
          penumbra={0.9}
          intensity={45}
          color="#ffd7d9"
        />
        <spotLight
          position={[0, -3.8, 4.2]}
          angle={0.62}
          penumbra={1}
          intensity={22}
          color="#e6edf9"
        />
        <pointLight position={[0, 0, 6]} intensity={18} color="#fff9e8" />
        <Environment preset="studio" />
        <Float speed={1.3} rotationIntensity={0.45} floatIntensity={0.5}>
          <ProductModel product={product} />
        </Float>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.25, 0]}>
          <circleGeometry args={[4.5, 80]} />
          <meshStandardMaterial color="#141417" roughness={0.86} metalness={0.06} />
        </mesh>
        <ContactShadows position={[0, -2.22, 0]} opacity={0.55} scale={8.6} blur={2.4} far={5} />
        <OrbitControls enablePan={false} minDistance={3.8} maxDistance={7.5} />
      </Canvas>
      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-gold-500/30 bg-black/45 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold-400">
        Drag To Rotate
      </div>
    </div>
  );
}
