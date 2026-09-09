/**
 * HeroShield3D — Sculptural 3D Physical Cyber Defense Installation
 *
 * WOW Moments 01 & 02:
 * - Physical & Architectural Materials (Dark Graphite, Brushed Titanium, Frosted Core)
 * - 5 Concentric Defense Rings (Awareness, Detection, Analysis, Prevention, Response)
 * - Physics-driven Threat Interception: Threat nodes approach, trigger defense shockwave, and get deflected
 * - Smooth Mouse Parallax Tracking with Inertia Damping
 */
import React, { useRef, useState, useCallback, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Shield, Globe, Box, RefreshCw } from 'lucide-react';
import { playSound } from '../../utils/audio';

export type Hero3DMode = 'shield' | 'globe' | 'matrix';

// ─── 1. SCULPTURAL ARCHITECTURAL SECURITY CORE ────────────────────────────────

const SculpturalSecurityCore: React.FC<{
  interceptionPhase: string;
}> = ({ interceptionPhase }) => {
  const masterGroup = useRef<THREE.Group>(null);
  const outerMatteRef = useRef<THREE.Mesh>(null);
  const centralCoreRef = useRef<THREE.Mesh>(null);
  const innerMonolithRef = useRef<THREE.Mesh>(null);

  // 5 Defense Rings
  const ring1Ref = useRef<THREE.Mesh>(null); // Awareness
  const ring2Ref = useRef<THREE.Mesh>(null); // Detection
  const ring3Ref = useRef<THREE.Mesh>(null); // Analysis
  const ring4Ref = useRef<THREE.Mesh>(null); // Prevention
  const ring5Ref = useRef<THREE.Mesh>(null); // Response
  const pulseFieldRef = useRef<THREE.Mesh>(null);

  const statusColor = useMemo(() => {
    switch (interceptionPhase) {
      case 'DETECTED': return '#FFB800'; // Warning Amber
      case 'ANALYZED': return '#FF5500'; // Tactical Signal Orange
      case 'BLOCKED':
      case 'PROTECTED': return '#22C55E'; // Secure Emerald
      default: return '#E5E5E0';
    }
  }, [interceptionPhase]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    // Smooth Mouse Tracking Parallax
    if (masterGroup.current) {
      masterGroup.current.rotation.y = THREE.MathUtils.lerp(
        masterGroup.current.rotation.y,
        pointer.x * 0.35 + Math.sin(t * 0.15) * 0.08,
        0.05
      );
      masterGroup.current.rotation.x = THREE.MathUtils.lerp(
        masterGroup.current.rotation.x,
        -pointer.y * 0.25,
        0.05
      );
    }

    // Outer Faceted Titanium Shell
    if (outerMatteRef.current) {
      outerMatteRef.current.rotation.x = t * 0.03;
      outerMatteRef.current.rotation.y = t * 0.05;
    }

    // Inner Obsidian Ceramic Monolith
    if (innerMonolithRef.current) {
      innerMonolithRef.current.rotation.y = -t * 0.07;
      innerMonolithRef.current.rotation.z = t * 0.025;
    }

    // Central Quantum Seed Breathing
    if (centralCoreRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05;
      centralCoreRef.current.scale.setScalar(scale);
    }

    // 5 Gyroscopic Defense Rings with distinct physical speeds
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.18;
    if (ring2Ref.current) ring2Ref.current.rotation.x = -t * 0.14;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.16;
    if (ring4Ref.current) ring4Ref.current.rotation.z = -t * 0.12;
    if (ring5Ref.current) ring5Ref.current.rotation.x = t * 0.22;

    // Interception Shockwave
    if (pulseFieldRef.current) {
      const isIntercepting = interceptionPhase === 'BLOCKED' || interceptionPhase === 'DETECTED';
      const pScale = isIntercepting ? 1.08 + Math.sin(t * 5) * 0.06 : 1 + Math.sin(t * 1.5) * 0.02;
      pulseFieldRef.current.scale.setScalar(pScale);
    }
  });

  return (
    <group ref={masterGroup}>
      {/* Outer Titanium Faceted Exoskeleton */}
      <mesh ref={outerMatteRef}>
        <icosahedronGeometry args={[3.4, 1]} />
        <meshStandardMaterial
          color="#181816"
          metalness={0.85}
          roughness={0.25}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Primary Matte Monolith (Black Obsidian Ceramic with Bevels) */}
      <mesh ref={innerMonolithRef}>
        <octahedronGeometry args={[2.3, 0]} />
        <meshPhysicalMaterial
          color="#111110"
          roughness={0.25}
          metalness={0.8}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
          reflectivity={0.7}
        />
      </mesh>

      {/* Central Quantum Seed with Studio Rim Emissive */}
      <mesh ref={centralCoreRef}>
        <dodecahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color={statusColor}
          emissive={statusColor}
          emissiveIntensity={interceptionPhase === 'BLOCKED' ? 1.6 : 0.7}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      {/* 5 Physical Defense Rings (Awareness, Detection, Analysis, Prevention, Response) */}
      {/* Ring 1: Awareness (Inner Brushed Titanium) */}
      <mesh ref={ring1Ref} rotation-x={Math.PI / 3}>
        <torusGeometry args={[4.2, 0.035, 16, 120]} />
        <meshStandardMaterial color="#6B6B66" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Ring 2: Detection (Signal Orange Marker) */}
      <mesh ref={ring2Ref} rotation-y={Math.PI / 4} rotation-x={-Math.PI / 5}>
        <torusGeometry args={[4.8, 0.03, 16, 120]} />
        <meshStandardMaterial
          color="#FF5500"
          emissive="#FF5500"
          emissiveIntensity={interceptionPhase === 'DETECTED' ? 1.4 : 0.4}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Ring 3: Analysis (Electric Lime Precision Rail) */}
      <mesh ref={ring3Ref} rotation-z={Math.PI / 6} rotation-x={Math.PI / 2.2}>
        <torusGeometry args={[5.4, 0.025, 16, 120]} />
        <meshStandardMaterial color="#CCFF00" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Ring 4: Prevention (Heavy Graphite Outer Arm) */}
      <mesh ref={ring4Ref} rotation-x={-Math.PI / 3.5} rotation-y={Math.PI / 5}>
        <torusGeometry args={[5.9, 0.02, 16, 120]} />
        <meshStandardMaterial color="#333330" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Ring 5: Response (Perimeter Lock Crest) */}
      <mesh ref={ring5Ref} rotation-z={-Math.PI / 4} rotation-y={Math.PI / 3}>
        <torusGeometry args={[6.3, 0.018, 16, 120]} />
        <meshStandardMaterial color="#4A4A46" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Subdued Defense Atmosphere Shell */}
      <mesh ref={pulseFieldRef}>
        <sphereGeometry args={[4.0, 32, 32]} />
        <meshBasicMaterial
          color={statusColor}
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

// ─── 2. THREAT INTERCEPTION NODES & DEFLECTION PHYSICS ─────────────────────────

interface ThreatNodeProps {
  angle: number;
  radius: number;
  speed: number;
  phase: string;
  type: string;
  isNeutralized: boolean;
}

const ThreatVectorItem: React.FC<ThreatNodeProps> = ({
  angle,
  radius,
  speed,
  phase,
  type,
  isNeutralized,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const currentRadius = useRef(radius);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;

    if (isNeutralized) {
      // Deflection outward upon blocking
      currentRadius.current = THREE.MathUtils.lerp(currentRadius.current, radius + 2.8, 0.05);
    } else if (phase === 'DETECTED') {
      // Approach perimeter
      currentRadius.current = THREE.MathUtils.lerp(currentRadius.current, radius * 0.72, 0.03);
    } else {
      currentRadius.current = THREE.MathUtils.lerp(currentRadius.current, radius, 0.02);
    }

    const r = currentRadius.current;
    const a = angle + t;
    meshRef.current.position.x = Math.cos(a) * r;
    meshRef.current.position.z = Math.sin(a) * r;
    meshRef.current.position.y = Math.sin(t * 1.5 + angle) * 1.2;
    meshRef.current.rotation.x = t * 2;
    meshRef.current.rotation.y = t * 1.5;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.26, 0.26, 0.26]} />
      <meshStandardMaterial
        color={isNeutralized ? '#22C55E' : type === 'CRITICAL' ? '#FF3B30' : '#FF5500'}
        emissive={isNeutralized ? '#22C55E' : '#FF3B30'}
        emissiveIntensity={isNeutralized ? 1.5 : 0.9}
        roughness={0.25}
      />
    </mesh>
  );
};

// ─── 3. TOPOLOGY & GLOBE MODES ────────────────────────────────────────────────

const MonochromaticGlobe: React.FC = () => {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { pointer } = state;
    if (globeRef.current) {
      globeRef.current.rotation.y = THREE.MathUtils.lerp(
        globeRef.current.rotation.y,
        state.clock.elapsedTime * 0.08 + pointer.x * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={globeRef}>
      <mesh>
        <sphereGeometry args={[3.2, 24, 24]} />
        <meshStandardMaterial color="#2E2E2C" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[3.0, 32, 32]} />
        <meshStandardMaterial color="#121210" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[4.2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#FF5500" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
};

const NetworkTopology: React.FC = () => {
  const netRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { pointer } = state;
    if (netRef.current) {
      netRef.current.rotation.y = THREE.MathUtils.lerp(
        netRef.current.rotation.y,
        state.clock.elapsedTime * 0.05 + pointer.x * 0.2,
        0.05
      );
    }
  });

  return (
    <group ref={netRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 2.2, 1.6]} />
        <meshStandardMaterial color="#1A1A18" roughness={0.3} metalness={0.7} />
      </mesh>
      {[-2.8, 2.8].map((x, i) =>
        [-2.8, 2.8].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, Math.sin(i + j) * 0.5, z]}>
            <cylinderGeometry args={[0.4, 0.4, 0.8, 16]} />
            <meshStandardMaterial color="#333330" roughness={0.4} />
          </mesh>
        ))
      )}
    </group>
  );
};

// ─── 4. MASTER 3D VIEWPORT COMPONENT ──────────────────────────────────────────

export const HeroShield3D: React.FC<{
  onThreatBlocked?: () => void;
}> = ({ onThreatBlocked }) => {
  const [mode, setMode] = useState<Hero3DMode>('shield');
  const [phase, setPhase] = useState<'DORMANT' | 'DETECTED' | 'ANALYZED' | 'BLOCKED' | 'PROTECTED'>('PROTECTED');
  const [neutralizedCount, setNeutralizedCount] = useState(0);

  const triggerInterception = useCallback(() => {
    playSound('scan');
    setPhase('DETECTED');
    setTimeout(() => {
      setPhase('ANALYZED');
      setTimeout(() => {
        playSound('success');
        setPhase('BLOCKED');
        setNeutralizedCount((c) => c + 1);
        onThreatBlocked?.();
        setTimeout(() => setPhase('PROTECTED'), 2500);
      }, 1400);
    }, 1200);
  }, [onThreatBlocked]);

  return (
    <div className="relative w-full h-[540px] sm:h-[640px] lg:h-[720px] flex items-center justify-center select-none">
      
      {/* 3D Canvas with Realistic Studio Rim Lighting & Soft Contact Shadows */}
      <Canvas
        camera={{ position: [0, 1.5, 9.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        className="cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.45} />
        {/* Key Studio Light */}
        <directionalLight position={[6, 8, 6]} intensity={1.6} color="#FFFFFF" />
        {/* Warm Studio Rim Accent */}
        <directionalLight position={[-6, -4, -4]} intensity={0.9} color="#FF5500" />
        {/* Cold Overhead Contour */}
        <spotLight position={[0, 10, 0]} intensity={1.2} angle={0.6} penumbra={0.8} color="#F2F0EA" />

        <Suspense fallback={null}>
          <group>
            {mode === 'shield' && <SculpturalSecurityCore interceptionPhase={phase} />}
            {mode === 'globe' && <MonochromaticGlobe />}
            {mode === 'matrix' && <NetworkTopology />}

            {/* Orbiting Physical Threat Nodes */}
            {mode === 'shield' && (
              <>
                <ThreatVectorItem angle={0.2} radius={4.8} speed={0.4} phase={phase} type="CRITICAL" isNeutralized={phase === 'BLOCKED'} />
                <ThreatVectorItem angle={2.1} radius={5.2} speed={0.3} phase={phase} type="MALWARE" isNeutralized={phase === 'BLOCKED'} />
                <ThreatVectorItem angle={4.2} radius={4.5} speed={0.5} phase={phase} type="PHISH" isNeutralized={phase === 'BLOCKED'} />
                <ThreatVectorItem angle={5.6} radius={5.5} speed={0.35} phase={phase} type="ZERO_DAY" isNeutralized={phase === 'BLOCKED'} />
              </>
            )}
          </group>
        </Suspense>
      </Canvas>

      {/* Mode Switcher Pill (Top Right) */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 p-1 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#262624] text-xs font-mono">
        <button
          onClick={() => {
            playSound('click');
            setMode('shield');
          }}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
            mode === 'shield' ? 'bg-[#FF5500] text-white font-bold' : 'text-[#9A9A95] hover:text-[#F2F0EA]'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Core</span>
        </button>
        <button
          onClick={() => {
            playSound('click');
            setMode('globe');
          }}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
            mode === 'globe' ? 'bg-[#FF5500] text-white font-bold' : 'text-[#9A9A95] hover:text-[#F2F0EA]'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Globe</span>
        </button>
        <button
          onClick={() => {
            playSound('click');
            setMode('matrix');
          }}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
            mode === 'matrix' ? 'bg-[#FF5500] text-white font-bold' : 'text-[#9A9A95] hover:text-[#F2F0EA]'
          }`}
        >
          <Box className="w-3.5 h-3.5" />
          <span>Topology</span>
        </button>
      </div>

      {/* Tactical Status Overlay (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 p-3 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-[#262624]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
        <div>
          <div className="text-[10px] font-mono text-[#9A9A95] uppercase tracking-wider">DEFENSE POSTURE</div>
          <div className="text-xs font-display font-bold text-[#F2F0EA] flex items-center gap-2">
            <span>{phase === 'PROTECTED' ? '5-LAYER ZERO-TRUST' : phase}</span>
            {neutralizedCount > 0 && (
              <span className="text-[10px] font-mono text-[#FF5500]">+{neutralizedCount} BLOCKED</span>
            )}
          </div>
        </div>
      </div>

      {/* Manual Attack Drill Trigger (Bottom Right) */}
      <div className="absolute bottom-4 right-4 z-20">
        <button
          onClick={triggerInterception}
          className="px-3.5 py-2 rounded-xl bg-[#181816]/95 hover:bg-[#222220] border border-[#2E2E2C] text-xs font-mono font-bold text-[#F2F0EA] flex items-center gap-2 transition-all cursor-pointer shadow-depth-1"
          title="Inject simulated packet to test defense intercept"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#FF5500] ${phase === 'DETECTED' ? 'animate-spin' : ''}`} />
          <span>Simulate Intercept</span>
        </button>
      </div>

    </div>
  );
};
