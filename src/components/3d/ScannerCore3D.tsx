/**
 * ScannerCore3D — Interactive 3D Analytical Scanner & Verdict Visualizer
 *
 * WOW Moment 04:
 * - Dormant state: Gentle rotating precision optical sensor
 * - Scanning state: High-speed analytical laser matrix with scanning rings
 * - Verdict state: Fortified emerald shield barrier (Safe) or contained crimson threat prism (Suspicious/Phish)
 */
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ScannerCore3DProps {
  isScanning: boolean;
  verdict?: string | null;
  riskScore?: number;
}

const ScannerOptics: React.FC<{
  isScanning: boolean;
  verdict?: string | null;
  riskScore?: number;
}> = ({ isScanning, verdict, riskScore = 0 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  const isDangerous = riskScore >= 40 || (verdict && verdict.includes('PHISH'));
  const isSafe = verdict && !isDangerous;

  const coreColor = isScanning
    ? '#FF5500'
    : isDangerous
    ? '#FF3B30'
    : isSafe
    ? '#22C55E'
    : '#9A9A95';

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = isScanning ? 4.5 : 0.6;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.25,
        0.05
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * speed * 0.2;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = -t * speed * 0.3;
      innerRingRef.current.rotation.y = t * speed * 0.25;
    }

    if (coreRef.current) {
      const pulse = isScanning
        ? 1 + Math.sin(t * 10) * 0.15
        : 1 + Math.sin(t * 2) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }

    if (beamRef.current) {
      beamRef.current.visible = isScanning;
      if (isScanning) {
        beamRef.current.rotation.z = t * 6;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Titanium Scanner Chassis */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.5, 0.04, 16, 80]} />
        <meshStandardMaterial
          color="#333330"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Inner Precision Gyro Ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.0, 0.03, 16, 64]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreColor}
          emissiveIntensity={isScanning ? 1.4 : 0.5}
          metalness={0.8}
        />
      </mesh>

      {/* Central Heuristic Analysis Monolith */}
      <mesh ref={coreRef}>
        {isDangerous ? (
          <dodecahedronGeometry args={[1.1, 0]} />
        ) : (
          <octahedronGeometry args={[1.1, 0]} />
        )}
        <meshPhysicalMaterial
          color="#121210"
          emissive={coreColor}
          emissiveIntensity={verdict ? 1.2 : 0.3}
          roughness={0.2}
          metalness={0.85}
          clearcoat={0.8}
        />
      </mesh>

      {/* Scanning Inspection Laser Plane */}
      <mesh ref={beamRef} rotation={[0, 0, 0]}>
        <planeGeometry args={[4.5, 0.08]} />
        <meshBasicMaterial
          color="#FF5500"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export const ScannerCore3D: React.FC<ScannerCore3DProps> = ({
  isScanning,
  verdict,
  riskScore,
}) => {
  return (
    <div className="relative w-full h-[190px] sm:h-[220px] rounded-2xl bg-[#111110] border border-[#262624] overflow-hidden select-none shadow-depth-1 mb-6">
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${
            isScanning
              ? 'bg-[#FF5500] animate-ping'
              : verdict
              ? (riskScore || 0) >= 40
                ? 'bg-[#FF3B30]'
                : 'bg-[#22C55E]'
              : 'bg-[#666662]'
          }`}
        />
        <span className="text-[10px] font-mono text-[#9A9A95] uppercase tracking-wider font-bold">
          {isScanning
            ? '3D HEURISTIC SCANNER ACTIVE'
            : verdict
            ? `INSPECTION COMPLETE &bull; RISK SCORE ${riskScore}/100`
            : '3D HEURISTIC SCANNER DORMANT'}
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#FFFFFF" />
        <directionalLight position={[-5, -3, -3]} intensity={0.7} color="#FF5500" />
        <Suspense fallback={null}>
          <ScannerOptics
            isScanning={isScanning}
            verdict={verdict}
            riskScore={riskScore}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
