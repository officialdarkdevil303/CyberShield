/**
 * KillChain3DTimeline — Interactive 3D Kill Chain Pipeline & Node Topology
 *
 * WOW Moment 03:
 * - 6 physical stage nodes aligned in 3D perspective space
 * - Physical conduit lines and traveling data packets
 * - Active stage camera tracking and glowing telemetry rings
 */
import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface KillChain3DTimelineProps {
  activeStageIndex: number;
  onSelectStage: (index: number) => void;
}

const STAGES_3D = [
  { id: 'recon', name: '01 RECON', pos: [-6.5, 0.8, -2], color: '#FFB800' },
  { id: 'weapon', name: '02 WEAPON', pos: [-3.8, -0.6, -1], color: '#FF5500' },
  { id: 'delivery', name: '03 DELIVERY', pos: [-1.2, 0.6, 0], color: '#FF3B30' },
  { id: 'exploit', name: '04 EXPLOIT', pos: [1.2, -0.6, 1], color: '#CCFF00' },
  { id: 'install', name: '05 INSTALL', pos: [3.8, 0.6, 2], color: '#FF5500' },
  { id: 'impact', name: '06 EXFIL', pos: [6.5, -0.8, 3], color: '#FF3B30' },
];

const KillChainNodeGraph: React.FC<{
  activeStageIndex: number;
  onSelectStage: (index: number) => void;
}> = ({ activeStageIndex, onSelectStage }) => {
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  // Traveling packet pulse along the pipeline
  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.4) % 1;
    const { pointer } = state;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.15,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.1,
        0.04
      );
    }

    if (packetRef.current) {
      const totalPoints = STAGES_3D.length;
      const exactIndex = t * (totalPoints - 1);
      const idx1 = Math.floor(exactIndex);
      const idx2 = Math.min(totalPoints - 1, idx1 + 1);
      const subRatio = exactIndex - idx1;

      const p1 = STAGES_3D[idx1].pos;
      const p2 = STAGES_3D[idx2].pos;

      packetRef.current.position.x = THREE.MathUtils.lerp(p1[0], p2[0], subRatio);
      packetRef.current.position.y = THREE.MathUtils.lerp(p1[1], p2[1], subRatio) + Math.sin(t * Math.PI * 6) * 0.2;
      packetRef.current.position.z = THREE.MathUtils.lerp(p1[2], p2[2], subRatio);
    }
  });

  // Spline curve for conduit cable
  const curvePoints = useMemo(() => {
    const vectors = STAGES_3D.map((s) => new THREE.Vector3(...s.pos));
    const curve = new THREE.CatmullRomCurve3(vectors);
    return curve.getPoints(50);
  }, []);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(curvePoints);
  }, [curvePoints]);

  return (
    <group ref={groupRef}>
      {/* Physical Connecting Conduit Cable */}
      {/* @ts-ignore */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#333330" linewidth={2} transparent opacity={0.6} />
      </line>

      {/* Traveling Data Packet Shard */}
      <mesh ref={packetRef}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#FF5500" emissive="#FF5500" emissiveIntensity={1.5} />
      </mesh>

      {/* 6 Physical Stage Nodes */}
      {STAGES_3D.map((stage, idx) => {
        const isActive = activeStageIndex === idx;

        return (
          <group
            key={stage.id}
            position={stage.pos as [number, number, number]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStage(idx);
            }}
          >
            {/* Outer Ring */}
            <mesh rotation={[Math.PI / 4, 0, 0]}>
              <torusGeometry args={[isActive ? 0.75 : 0.55, 0.025, 16, 32]} />
              <meshStandardMaterial
                color={isActive ? stage.color : '#444440'}
                emissive={isActive ? stage.color : '#000000'}
                emissiveIntensity={isActive ? 1.2 : 0}
                metalness={0.8}
              />
            </mesh>

            {/* Inner Core Monolith */}
            <mesh>
              <octahedronGeometry args={[isActive ? 0.45 : 0.32, 0]} />
              <meshPhysicalMaterial
                color={isActive ? '#141414' : '#1F1F1D'}
                emissive={isActive ? stage.color : '#000000'}
                emissiveIntensity={isActive ? 0.6 : 0}
                roughness={0.2}
                metalness={0.85}
              />
            </mesh>

            {/* Base Shadow Disk */}
            <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.4, 16]} />
              <meshBasicMaterial color="#050505" transparent opacity={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const KillChain3DTimeline: React.FC<KillChain3DTimelineProps> = ({
  activeStageIndex,
  onSelectStage,
}) => {
  return (
    <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl bg-[#111110] border border-[#262624] overflow-hidden select-none mb-8 shadow-depth-1">
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
        <span className="text-[10px] font-mono text-[#9A9A95] uppercase tracking-wider font-bold">
          3D ATTACK CONDUIT &bull; CLICK NODES TO INSPECT
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 9.2], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 6, 6]} intensity={1.4} color="#FFFFFF" />
        <directionalLight position={[-6, -4, -4]} intensity={0.6} color="#FF5500" />
        <Suspense fallback={null}>
          <KillChainNodeGraph
            activeStageIndex={activeStageIndex}
            onSelectStage={onSelectStage}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
