import React, { useRef, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, Torus, Ring, MeshDistortMaterial, Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { Suspense } from 'react';

// ─── Types ──────────────────────────────────────────────────────────────────

interface ThreatNode {
  id: string;
  position: [number, number, number];
  type: 'safe' | 'warning' | 'threat';
  size?: number;
  label?: string;
}

interface Connection {
  from: string;
  to: string;
  type: 'safe' | 'threat';
}

// ─── Color Map ───────────────────────────────────────────────────────────────

const NODE_COLORS = {
  safe:    '#35C759',
  warning: '#F5B942',
  threat:  '#E5484D',
} as const;

// ─── Individual Node ─────────────────────────────────────────────────────────

const NetworkNode: React.FC<{ node: ThreatNode; active: boolean; onClick: () => void }> = ({
  node,
  active,
  onClick,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const color = NODE_COLORS[node.type];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.position.y = node.position[1] + Math.sin(t * 0.8 + node.position[0]) * 0.15;
    if (ringRef.current && node.type === 'threat') {
      ringRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.2);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.3 + Math.sin(t * 2) * 0.2;
    }
  });

  const size = node.size ?? (node.type === 'threat' ? 0.28 : 0.18);

  return (
    <group position={node.position} onClick={onClick}>
      {/* Glow halo */}
      <mesh ref={ringRef}>
        <ringGeometry args={[size * 1.4, size * 2.2, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Core sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 1.2 : 0.5}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
};

// ─── Connection Line ──────────────────────────────────────────────────────────

const ConnectionLine: React.FC<{
  from: [number, number, number];
  to: [number, number, number];
  type: 'safe' | 'threat';
}> = ({ from, to, type }) => {
  const lineObj = React.useMemo(() => {
    const points = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: type === 'threat' ? 0xE5484D : 0x4C8DFF,
      transparent: true,
      opacity: 0.35,
    });
    return new THREE.Line(geometry, material);
  }, [from, to, type]);

  useFrame((state) => {
    if (!lineObj) return;
    const mat = lineObj.material as THREE.LineBasicMaterial;
    mat.opacity = 0.25 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
  });

  return <primitive object={lineObj} />;
};

// ─── Floating Packet (data in transit) ───────────────────────────────────────

const DataPacket: React.FC<{
  from: THREE.Vector3;
  to: THREE.Vector3;
  color: string;
  speed: number;
  offset: number;
}> = ({ from, to, color, speed, offset }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime * speed + offset) % 1);
    ref.current.position.lerpVectors(from, to, t);
    ref.current.visible = t < 0.95;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
};

// ─── Camera Parallax ─────────────────────────────────────────────────────────

const CameraRig: React.FC<{ mouse: React.MutableRefObject<{ x: number; y: number }> }> = ({ mouse }) => {
  useFrame((state) => {
    state.camera.position.x += (mouse.current.x * 1.5 - state.camera.position.x) * 0.04;
    state.camera.position.y += (-mouse.current.y * 1.0 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

// ─── Scene Content ────────────────────────────────────────────────────────────

const DEFAULT_NODES: ThreatNode[] = [
  { id: 'core',     position: [0, 0, 0],       type: 'safe',    size: 0.5,  label: 'Core' },
  { id: 'n1',       position: [3, 1.5, -1],    type: 'safe',    size: 0.22 },
  { id: 'n2',       position: [-3, -1, 0],     type: 'safe',    size: 0.18 },
  { id: 'n3',       position: [1.5, -2.5, 0],  type: 'warning', size: 0.2 },
  { id: 'threat1',  position: [-2, 2.5, -0.5], type: 'threat',  size: 0.28, label: 'Threat' },
  { id: 'threat2',  position: [2.5, -1, 1],    type: 'threat',  size: 0.22 },
  { id: 'n4',       position: [-1.5, -2, -1],  type: 'safe',    size: 0.16 },
  { id: 'n5',       position: [3.5, 0.5, 0.5], type: 'warning', size: 0.18 },
  { id: 'n6',       position: [-3.5, 1, 0],    type: 'safe',    size: 0.16 },
];

const DEFAULT_CONNECTIONS: Connection[] = [
  { from: 'core',    to: 'n1',      type: 'safe' },
  { from: 'core',    to: 'n2',      type: 'safe' },
  { from: 'core',    to: 'n3',      type: 'safe' },
  { from: 'threat1', to: 'core',    type: 'threat' },
  { from: 'threat2', to: 'n3',      type: 'threat' },
  { from: 'n1',      to: 'n5',      type: 'safe' },
  { from: 'n2',      to: 'n4',      type: 'safe' },
  { from: 'n2',      to: 'n6',      type: 'safe' },
];

const SceneContent: React.FC<{
  nodes: ThreatNode[];
  connections: Connection[];
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ nodes, connections, mouse }) => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // Build data packets
  const packets = connections.map((conn, i) => {
    const fromNode = nodeMap[conn.from];
    const toNode = nodeMap[conn.to];
    if (!fromNode || !toNode) return null;
    return (
      <DataPacket
        key={`packet-${i}`}
        from={new THREE.Vector3(...fromNode.position)}
        to={new THREE.Vector3(...toNode.position)}
        color={conn.type === 'threat' ? '#E5484D' : '#4C8DFF'}
        speed={0.3 + (i % 3) * 0.1}
        offset={i * 0.3}
      />
    );
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[8, 8, 8]} intensity={2.5} color="#4C8DFF" />
      <pointLight position={[-8, -4, 4]} intensity={2.0} color="#35C759" />
      <pointLight position={[0, -8, 4]} intensity={1.5} color="#E5484D" />

      {/* Camera rig */}
      <CameraRig mouse={mouse} />

      {/* Connections */}
      {connections.map((conn, i) => {
        const fromNode = nodeMap[conn.from];
        const toNode = nodeMap[conn.to];
        if (!fromNode || !toNode) return null;
        return (
          <ConnectionLine
            key={`conn-${i}`}
            from={fromNode.position}
            to={toNode.position}
            type={conn.type}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => (
        <NetworkNode
          key={node.id}
          node={node}
          active={activeNode === node.id}
          onClick={() => setActiveNode(node.id === activeNode ? null : node.id)}
        />
      ))}

      {/* Data packets */}
      {packets}

      {/* Background particle field */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 120 * 3 }, () => (Math.random() - 0.5) * 16)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.04} color="#4C8DFF" transparent opacity={0.4} />
      </points>
    </>
  );
};

// ─── Main Export ─────────────────────────────────────────────────────────────

interface NetworkGraph3DProps {
  nodes?: ThreatNode[];
  connections?: Connection[];
  className?: string;
  height?: number;
}

export const NetworkGraph3D: React.FC<NetworkGraph3DProps> = ({
  nodes = DEFAULT_NODES,
  connections = DEFAULT_CONNECTIONS,
  className = '',
  height = 400,
}) => {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5);
    mouse.current.y = ((e.clientY - rect.top) / rect.height - 0.5);
  }, []);

  return (
    <div
      className={`relative rounded-xl overflow-hidden ${className}`}
      style={{ height }}
      onMouseMove={handleMouseMove}
    >
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <SceneContent nodes={nodes} connections={connections} mouse={mouse} />
        </Suspense>
      </Canvas>

      {/* Fade edges */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, var(--cyber-void) 100%)'
        }}
      />
    </div>
  );
};
