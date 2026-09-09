/**
 * OffWhiteSculpture3D — Physical Black Security Monolith with Realistic Contact Shadow
 *
 * Designed specifically for the high-contrast Off-White (#F2F0EA) section:
 * - Obsidian ceramic block with dark metallic bevels and frosted cryptographic core
 * - Real-time contact shadow on the off-white surface
 * - Smooth scroll & pointer rotation response
 */
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CryptographicMonolith: React.FC = () => {
  const monolithRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    if (monolithRef.current) {
      monolithRef.current.rotation.y = THREE.MathUtils.lerp(
        monolithRef.current.rotation.y,
        pointer.x * 0.4 + t * 0.15,
        0.04
      );
      monolithRef.current.rotation.x = THREE.MathUtils.lerp(
        monolithRef.current.rotation.x,
        0.2 - pointer.y * 0.3,
        0.04
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.25;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = t * 0.3;
      const s = 1 + Math.sin(t * 2) * 0.06;
      innerCoreRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={monolithRef} position={[0, 0.4, 0]}>
      {/* Outer Obsidian Beveled Monolith Cube */}
      <mesh ref={cubeRef}>
        <boxGeometry args={[2.4, 2.4, 2.4]} />
        <meshPhysicalMaterial
          color="#0A0A0A"
          roughness={0.15}
          metalness={0.85}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* Titanium Defense Rail Crest */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.035, 16, 100]} />
        <meshStandardMaterial color="#FF5500" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Internal Quantum Cryptographic Seed */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#161616"
          emissive="#FF5500"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Data Inscription Pins */}
      {[
        [1.25, 0, 0],
        [-1.25, 0, 0],
        [0, 1.25, 0],
        [0, -1.25, 0],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.08, 0.08, 0.1, 16]} />
          <meshStandardMaterial color="#E8E6DF" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
};

// Soft Contact Shadow Plane underneath the monolith
const ContactShadowFloor: React.FC = () => {
  return (
    <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[7, 7]} />
      <meshBasicMaterial
        color="#0C0C0C"
        transparent
        opacity={0.14}
        depthWrite={false}
      />
    </mesh>
  );
};

export const OffWhiteSculpture3D: React.FC<{
  className?: string;
  height?: number;
}> = ({ className = '', height = 340 }) => {
  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden ${className}`}
      style={{ height }}
    >
      <Canvas
        camera={{ position: [0, 1.5, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} color="#FFFFFF" />
        <directionalLight position={[-5, -2, -3]} intensity={0.5} color="#FF6B00" />
        
        <Suspense fallback={null}>
          <CryptographicMonolith />
          <ContactShadowFloor />
        </Suspense>
      </Canvas>
    </div>
  );
};
