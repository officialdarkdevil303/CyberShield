/**
 * CyberMatrixBackground — Multi-Layer 3D Architectural Space & Atmosphere
 *
 * Layers:
 * - Layer 1: Deep obsidian / near-black architectural base (#090909 / #0D0D0C)
 * - Layer 2: Soft studio depth lighting with warm titanium rim contours
 * - Layer 3: Subtle floating background geometries (giant partial defense rings, deep server cubes)
 * - Layer 4: Smooth mouse-parallax inertia damping
 */
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const EnvironmentalArchitecturalForms: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const cube1Ref = useRef<THREE.Mesh>(null);
  const cube2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.05,
        0.02
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.03,
        0.02
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.02;
    }
    if (cube1Ref.current) {
      cube1Ref.current.rotation.x = t * 0.03;
      cube1Ref.current.rotation.y = t * 0.02;
    }
    if (cube2Ref.current) {
      cube2Ref.current.rotation.y = -t * 0.025;
      cube2Ref.current.rotation.z = t * 0.015;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Giant Architectural Defense Ring (Far Background) */}
      <mesh ref={ringRef} position={[0, -2, -18]} rotation={[0.4, 0.2, 0]}>
        <torusGeometry args={[14, 0.15, 16, 120]} />
        <meshStandardMaterial
          color="#1A1A18"
          roughness={0.6}
          metalness={0.7}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Floating Deep Server Monolith (Far Left Depth Plane) */}
      <mesh ref={cube1Ref} position={[-12, 4, -14]}>
        <boxGeometry args={[3, 5, 3]} />
        <meshStandardMaterial
          color="#121210"
          roughness={0.5}
          metalness={0.6}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Subtle Encrypted Block (Far Right Depth Plane) */}
      <mesh ref={cube2Ref} position={[14, -5, -16]}>
        <octahedronGeometry args={[4, 0]} />
        <meshStandardMaterial
          color="#141412"
          roughness={0.7}
          metalness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Very subtle data nodes in 3D depth */}
      {[
        [-8, 6, -12],
        [9, 7, -10],
        [-11, -7, -15],
        [8, -8, -13],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshStandardMaterial
            color="#FF5500"
            emissive="#FF5500"
            emissiveIntensity={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

export const CyberMatrixBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Layer 1: Multi-stop architectural studio gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 15%, #161614 0%, #0D0D0C 45%, #080808 100%)',
        }}
      />

      {/* Layer 2: Subtle Studio Soft Lighting Accents */}
      <div
        className="absolute top-0 right-1/4 w-[600px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 85, 0, 0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Layer 3: 3D Architectural Depth Space */}
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: false, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 10]} intensity={0.6} color="#F2F0EA" />
        <directionalLight position={[-10, -5, -5]} intensity={0.3} color="#FF6B00" />
        <Suspense fallback={null}>
          <EnvironmentalArchitecturalForms />
        </Suspense>
      </Canvas>
    </div>
  );
};
