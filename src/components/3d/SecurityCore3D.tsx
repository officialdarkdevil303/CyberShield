/**
 * SecurityCore3D — Sculptural layered defense core
 * Physical matte materials, studio rim highlights & concentric defense rings
 */
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CoreRingConfig {
  radius: number;
  tube: number;
  color: string;
  speed: number;
  rx: number;
  ry: number;
}

const RINGS: CoreRingConfig[] = [
  { radius: 2.8, tube: 0.035, color: '#FF5500', speed:  0.018, rx: 0.3,  ry: 0.1 },
  { radius: 3.5, tube: 0.03,  color: '#22C55E', speed: -0.014, rx: -0.5, ry: 0.6 },
  { radius: 4.1, tube: 0.025, color: '#E5E5E0', speed:  0.011, rx: 1.0,  ry: -0.3 },
  { radius: 4.7, tube: 0.02,  color: '#CCFF00', speed: -0.009, rx: -0.7, ry: 0.9 },
];

const CoreRing: React.FC<{ config: CoreRingConfig; active: boolean }> = ({ config, active }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.z += config.speed;
    ref.current.rotation.y += config.speed * 0.3;
    const mat = ref.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = active ? 1.2 : 0.2;
  });

  return (
    <mesh ref={ref} rotation={[config.rx, config.ry, 0]}>
      <torusGeometry args={[config.radius, config.tube, 16, 100]} />
      <meshStandardMaterial
        color={config.color}
        emissive={config.color}
        emissiveIntensity={active ? 1.0 : 0.2}
        metalness={0.8}
        roughness={0.25}
      />
    </mesh>
  );
};

const SculpturalCore: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.x = t * 0.1;
      ref.current.rotation.y = t * 0.15;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.08;
      wireRef.current.rotation.y = -t * 0.06;
    }
  });

  return (
    <>
      <mesh ref={ref}>
        <octahedronGeometry args={[1.9, 0]} />
        <meshPhysicalMaterial
          color="#161616"
          metalness={0.7}
          roughness={0.3}
          clearcoat={0.6}
        />
      </mesh>
      <mesh ref={wireRef}>
        <dodecahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial color="#FF5500" wireframe transparent opacity={0.6} />
      </mesh>
    </>
  );
};

const SecurityCoreScene: React.FC<{ activeLayer: number | null }> = ({ activeLayer }) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 8, 8]} intensity={1.5} color="#FFFFFF" />
      <directionalLight position={[-6, -4, -4]} intensity={0.8} color="#FF5500" />

      <SculpturalCore />
      {RINGS.map((ring, i) => (
        <CoreRing key={i} config={ring} active={activeLayer === i} />
      ))}
    </>
  );
};

interface SecurityCore3DProps {
  className?: string;
  height?: number;
  activeLayer?: number | null;
}

export const SecurityCore3D: React.FC<SecurityCore3DProps> = ({
  className = '',
  height = 320,
  activeLayer = null,
}) => {
  return (
    <div
      className={`relative rounded-2xl bg-[#121212] border border-[#262624] overflow-hidden ${className}`}
      style={{ height }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <SecurityCoreScene activeLayer={activeLayer} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export const CORE_LAYER_NAMES = [
  'Perimeter Defense',
  'Network Security',
  'Application Layer',
  'Data Protection',
] as const;
