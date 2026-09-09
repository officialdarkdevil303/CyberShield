/**
 * HeroShield3D — Cinematic Security Core Installation
 *
 * Full-viewport 3D scene serving as the hero background.
 * No UI overlays, no mode switcher — just a single immersive scene.
 *
 * Visual:
 * - Central encrypted data core with layered defense shells
 * - Orbiting defense rings with physical materials
 * - Atmospheric particle wisps
 * - Mouse parallax tracking
 * - Cinematic camera perspective with depth
 */
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─── SECURITY CORE ─────────────────────────────────────────────────────────────

const SecurityCore: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const monolithRef = useRef<THREE.Mesh>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const ring4Ref = useRef<THREE.Mesh>(null);
  const ring5Ref = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    // Smooth mouse parallax
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.25 + Math.sin(t * 0.08) * 0.1,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.15 + Math.cos(t * 0.06) * 0.05,
        0.03
      );
    }

    // Inner core — gentle breathing
    if (innerCoreRef.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.03;
      innerCoreRef.current.scale.setScalar(s);
      innerCoreRef.current.rotation.y = t * 0.15;
    }

    // Monolith — slow rotation
    if (monolithRef.current) {
      monolithRef.current.rotation.y = -t * 0.04;
      monolithRef.current.rotation.z = t * 0.02;
    }

    // Outer wireframe shell
    if (outerShellRef.current) {
      outerShellRef.current.rotation.x = t * 0.02;
      outerShellRef.current.rotation.y = t * 0.03;
    }

    // Defense rings — distinct speeds, gyroscopic feel
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.x = -t * 0.09;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.11;
    if (ring4Ref.current) ring4Ref.current.rotation.z = -t * 0.07;
    if (ring5Ref.current) ring5Ref.current.rotation.x = t * 0.14;

    // Atmosphere pulse
    if (atmosphereRef.current) {
      const aScale = 1 + Math.sin(t * 0.8) * 0.015;
      atmosphereRef.current.scale.setScalar(aScale);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Quantum Core — warm emissive */}
      <mesh ref={innerCoreRef}>
        <dodecahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#E8E4DE"
          emissive="#E8E4DE"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>

      {/* Primary Monolith — dark obsidian ceramic */}
      <mesh ref={monolithRef}>
        <octahedronGeometry args={[2.0, 0]} />
        <meshPhysicalMaterial
          color="#0E0E0E"
          roughness={0.2}
          metalness={0.85}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
          reflectivity={0.8}
        />
      </mesh>

      {/* Outer Wireframe Exoskeleton */}
      <mesh ref={outerShellRef}>
        <icosahedronGeometry args={[3.0, 1]} />
        <meshStandardMaterial
          color="#1A1A1A"
          metalness={0.9}
          roughness={0.2}
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Defense Ring 1 — Titanium inner */}
      <mesh ref={ring1Ref} rotation-x={Math.PI / 3}>
        <torusGeometry args={[3.6, 0.025, 16, 128]} />
        <meshStandardMaterial color="#555555" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Defense Ring 2 — Amber signal */}
      <mesh ref={ring2Ref} rotation-y={Math.PI / 4} rotation-x={-Math.PI / 5}>
        <torusGeometry args={[4.1, 0.02, 16, 128]} />
        <meshStandardMaterial
          color="#D97706"
          emissive="#D97706"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Defense Ring 3 — White precision */}
      <mesh ref={ring3Ref} rotation-z={Math.PI / 6} rotation-x={Math.PI / 2.2}>
        <torusGeometry args={[4.6, 0.018, 16, 128]} />
        <meshStandardMaterial color="#CCCCCC" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Defense Ring 4 — Dark graphite */}
      <mesh ref={ring4Ref} rotation-x={-Math.PI / 3.5} rotation-y={Math.PI / 5}>
        <torusGeometry args={[5.0, 0.015, 16, 128]} />
        <meshStandardMaterial color="#2A2A2A" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Defense Ring 5 — Outer perimeter */}
      <mesh ref={ring5Ref} rotation-z={-Math.PI / 4} rotation-y={Math.PI / 3}>
        <torusGeometry args={[5.4, 0.012, 16, 128]} />
        <meshStandardMaterial color="#3A3A3A" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Atmosphere shell — extremely subtle */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial
          color="#E8E4DE"
          transparent
          opacity={0.02}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

// ─── FLOATING DATA PARTICLES ───────────────────────────────────────────────────

const DataParticles: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, count } = useMemo(() => {
    const n = 120;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 5 + Math.random() * 4;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return { positions: pos, count: n };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#555555"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────

export const HeroShield3D: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 1, 11], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        {/* Lighting — Studio cinematic setup */}
        <ambientLight intensity={0.3} />
        {/* Key light — warm white */}
        <directionalLight position={[6, 8, 5]} intensity={1.4} color="#FFFFFF" />
        {/* Rim light — subtle warm accent */}
        <directionalLight position={[-5, -3, -4]} intensity={0.6} color="#D97706" />
        {/* Top contour — cold white */}
        <spotLight position={[0, 12, 0]} intensity={0.8} angle={0.5} penumbra={0.9} color="#F0F0F0" />
        {/* Bottom fill */}
        <directionalLight position={[0, -6, 2]} intensity={0.2} color="#333333" />

        <SecurityCore />
        <DataParticles />
      </Canvas>
    </div>
  );
};
