"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 2]} intensity={1.4} />
      <pointLight position={[-4, -2, -2]} intensity={0.8} color="#f3dec8" />
      <pointLight position={[3, -3, 2]} intensity={0.5} color="#bca596" />

      <Float speed={2} rotationIntensity={1.1} floatIntensity={1.6}>
        <mesh>
          <icosahedronGeometry args={[1.5, 1]} />
          <MeshDistortMaterial
            color="#2e4163"
            distort={0.35}
            speed={2}
            roughness={0.15}
            metalness={0.4}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1} position={[2.3, -1.2, -1]}>
        <mesh>
          <torusGeometry args={[0.4, 0.14, 32, 100]} />
          <meshStandardMaterial color="#bca596" roughness={0.3} metalness={0.3} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.4} position={[-2.1, 1.3, -0.8]}>
        <mesh>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#8f9bb4" roughness={0.35} metalness={0.25} />
        </mesh>
      </Float>

      <Float speed={2.4} rotationIntensity={0.5} floatIntensity={1.2} position={[1.6, 1.7, -1.4]}>
        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color="#f3dec8" roughness={0.4} metalness={0.2} />
        </mesh>
      </Float>
    </Canvas>
  );
}
