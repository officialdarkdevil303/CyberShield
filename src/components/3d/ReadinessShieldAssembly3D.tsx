/**
 * ReadinessShieldAssembly3D — Progressive 3D Assembling Cyber Defense Shield
 *
 * WOW Moment 05:
 * - Progressively assembles 5 physical armor plates as audit questions are answered:
 *   1. Core Cryptographic Seed (Layer 1 - Passwords)
 *   2. MFA Titanium Armor Brackets (Layer 2 - MFA)
 *   3. Gyroscopic Defense Ring (Layer 3 - Devices)
 *   4. Translucent Privacy Barrier (Layer 4 - Network Privacy)
 *   5. Outer Fortified Shield Crest (Layer 5 - Phishing & Backups)
 * - Rotates with smooth inertia and reflects the user's live score (0-100%)
 */
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ReadinessShieldAssembly3DProps {
  score: number; // 0 to 100
  answeredCount: number; // 0 to 6
}

const AssemblingShieldMesh: React.FC<{
  score: number;
  answeredCount: number;
}> = ({ score, answeredCount }) => {
  const masterGroup = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const armorPlate1Ref = useRef<THREE.Mesh>(null);
  const armorPlate2Ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerCrestRef = useRef<THREE.Mesh>(null);

  const isLayer1Active = answeredCount >= 1;
  const isLayer2Active = answeredCount >= 2;
  const isLayer3Active = answeredCount >= 3;
  const isLayer4Active = answeredCount >= 4;
  const isLayer5Active = answeredCount >= 5;

  const scoreColor =
    score >= 80 ? '#22C55E' : score >= 50 ? '#FFB800' : '#FF5500';

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    if (masterGroup.current) {
      masterGroup.current.rotation.y = THREE.MathUtils.lerp(
        masterGroup.current.rotation.y,
        pointer.x * 0.35 + t * 0.12,
        0.04
      );
      masterGroup.current.rotation.x = THREE.MathUtils.lerp(
        masterGroup.current.rotation.x,
        -pointer.y * 0.2,
        0.04
      );
    }

    if (coreRef.current && isLayer1Active) {
      coreRef.current.rotation.y = -t * 0.2;
    }

    if (ringRef.current && isLayer3Active) {
      ringRef.current.rotation.z = t * 0.3;
    }

    if (outerCrestRef.current && isLayer5Active) {
      outerCrestRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <group ref={masterGroup}>
      {/* ── LAYER 1: Core Cryptographic Vault (Passwords) ── */}
      {isLayer1Active && (
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshPhysicalMaterial
            color="#141412"
            emissive={scoreColor}
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      )}

      {/* ── LAYER 2: Heavy MFA Titanium Brackets ── */}
      {isLayer2Active && (
        <group>
          <mesh ref={armorPlate1Ref} position={[-1.3, 0, 0]}>
            <boxGeometry args={[0.3, 1.8, 0.5]} />
            <meshStandardMaterial color="#2E2E2C" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh ref={armorPlate2Ref} position={[1.3, 0, 0]}>
            <boxGeometry args={[0.3, 1.8, 0.5]} />
            <meshStandardMaterial color="#2E2E2C" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* ── LAYER 3: Device OS Gyroscopic Defense Ring ── */}
      {isLayer3Active && (
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.2, 0.035, 16, 64]} />
          <meshStandardMaterial color="#FF5500" metalness={0.8} roughness={0.2} />
        </mesh>
      )}

      {/* ── LAYER 4: Privacy & Zero-Trust Barrier Field ── */}
      {isLayer4Active && (
        <mesh>
          <icosahedronGeometry args={[2.6, 1]} />
          <meshStandardMaterial
            color={scoreColor}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      )}

      {/* ── LAYER 5: Outer Fortified Shield Crest (Backups & Disaster Recovery) ── */}
      {isLayer5Active && (
        <mesh ref={outerCrestRef} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[3.1, 0.04, 16, 80]} />
          <meshStandardMaterial
            color={score >= 80 ? '#22C55E' : '#E5E5E0'}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      )}

      {/* Ground Contact Shadow */}
      <mesh position={[0, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.4, 32]} />
        <meshBasicMaterial color="#050505" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

export const ReadinessShieldAssembly3D: React.FC<ReadinessShieldAssembly3DProps> = ({
  score,
  answeredCount,
}) => {
  return (
    <div className="relative w-full h-[240px] sm:h-[280px] rounded-2xl bg-[#111110] border border-[#262624] overflow-hidden select-none shadow-studio">
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${
            score >= 80 ? 'bg-[#22C55E]' : score >= 50 ? 'bg-[#FFB800]' : 'bg-[#FF5500]'
          } animate-pulse`}
        />
        <span className="text-[10px] font-mono text-[#9A9A95] uppercase tracking-wider font-bold">
          3D ARMOR ASSEMBLY &bull; {answeredCount}/6 LAYERS LOCKED
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 6, 5]} intensity={1.5} color="#FFFFFF" />
        <directionalLight position={[-5, -4, -4]} intensity={0.7} color="#FF5500" />
        <Suspense fallback={null}>
          <AssemblingShieldMesh score={score} answeredCount={answeredCount} />
        </Suspense>
      </Canvas>
    </div>
  );
};
