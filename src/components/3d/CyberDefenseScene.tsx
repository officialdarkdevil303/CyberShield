import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { Shield, Globe, Zap, RotateCw, Activity, Sparkles, Eye } from 'lucide-react';
import { playSound } from '../../utils/audio';

export type Defense3DMode = 'shield' | 'globe' | 'core';

interface CyberDefenseSceneProps {
  initialMode?: Defense3DMode;
  interactive?: boolean;
  className?: string;
  onOpenLab?: () => void;
}

export const CyberDefenseScene: React.FC<CyberDefenseSceneProps> = ({
  initialMode = 'shield',
  interactive = true,
  className = '',
  onOpenLab,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [currentMode, setCurrentMode] = useState<Defense3DMode>(initialMode);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [shieldIntegrity, setShieldIntegrity] = useState<number>(100);
  const [telemetryFps, setTelemetryFps] = useState<number>(60);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // References to keep track of Three.js objects across renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rootGroupRef = useRef<THREE.Group | null>(null);
  const modeGroupsRef = useRef<{
    shield?: THREE.Group;
    globe?: THREE.Group;
    core?: THREE.Group;
  }>({});
  const animFrameRef = useRef<number | null>(null);
  const mousePosRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });
  const dragRef = useRef<{
    isDown: boolean;
    prevX: number;
    prevY: number;
    rotX: number;
    rotY: number;
  }>({
    isDown: false,
    prevX: 0,
    prevY: 0,
    rotX: 0,
    rotY: 0,
  });
  const shockwavesRef = useRef<Array<{ mesh: THREE.Mesh; scale: number; opacity: number }>>([]);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 15);
    cameraRef.current = camera;

    // 3. Renderer with high performance & alpha transparency
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 4. Lighting setup with vibrant cyber lights
    const ambientLight = new THREE.AmbientLight(0x061830, 1.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00f0ff, 3.5, 60);
    pointLight1.position.set(10, 12, 15);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8b5cf6, 3.0, 60);
    pointLight2.position.set(-10, -10, 12);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x10b981, 2.0, 40);
    pointLight3.position.set(0, 14, -8);
    scene.add(pointLight3);

    // 5. Main Root Group (rotated by user / auto-rotate)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    rootGroupRef.current = rootGroup;

    // ==========================================
    // BUILD 3D MODE 1: CYBER SHIELD
    // ==========================================
    const shieldGroup = new THREE.Group();
    shieldGroup.visible = currentMode === 'shield';
    rootGroup.add(shieldGroup);

    // Outer Polyhedral Energy Shield
    const icosaGeo = new THREE.IcosahedronGeometry(4.2, 2);
    const icosaMat = new THREE.MeshStandardMaterial({
      color: 0x072744,
      roughness: 0.1,
      metalness: 0.9,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.45,
    });
    const icosaMesh = new THREE.Mesh(icosaGeo, icosaMat);
    shieldGroup.add(icosaMesh);

    // Inner Solid Faceted Core Shield
    const innerShieldGeo = new THREE.OctahedronGeometry(3.2, 2);
    const innerShieldMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      metalness: 0.8,
      roughness: 0.15,
      transmission: 0.65,
      thickness: 1.5,
      transparent: true,
      opacity: 0.7,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.35,
    });
    const innerShieldMesh = new THREE.Mesh(innerShieldGeo, innerShieldMat);
    shieldGroup.add(innerShieldMesh);

    // Orbiting Cyber Defense Rings
    const ring1Geo = new THREE.TorusGeometry(5.2, 0.05, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    shieldGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(5.8, 0.04, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.6 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    shieldGroup.add(ring2);

    // Shield Particle Cloud (Defense Nodes)
    const particleCount = 220;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 4.2 + (Math.random() - 0.5) * 0.8;
      const sinPhi = Math.sin(phi);

      particlePositions[i * 3] = r * sinPhi * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * sinPhi * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);

      particleColors[i * 3] = 0.0; // R
      particleColors[i * 3 + 1] = 0.94; // G
      particleColors[i * 3 + 2] = 1.0; // B
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    shieldGroup.add(particlePoints);

    // ==========================================
    // BUILD 3D MODE 2: CYBER THREAT GLOBE
    // ==========================================
    const globeGroup = new THREE.Group();
    globeGroup.visible = currentMode === 'globe';
    rootGroup.add(globeGroup);

    // Planet Sphere Base (Wireframe + Grid)
    const globeGeo = new THREE.SphereGeometry(4.0, 36, 36);
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0x051329,
      roughness: 0.3,
      metalness: 0.8,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.25,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // Atmosphere Glow Layer
    const atmosGeo = new THREE.SphereGeometry(4.25, 32, 32);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    globeGroup.add(atmosMesh);

    // Major Global Threat Coordinates (Lat, Lon)
    const globalNodes = [
      { name: 'Tokyo', lat: 35.6762, lon: 139.6503, color: 0xf43f5e },
      { name: 'London', lat: 51.5074, lon: -0.1278, color: 0x00f0ff },
      { name: 'New York', lat: 40.7128, lon: -74.006, color: 0xf43f5e },
      { name: 'Frankfurt', lat: 50.1109, lon: 8.6821, color: 0x10b981 },
      { name: 'Sydney', lat: -33.8688, lon: 151.2093, color: 0xf59e0b },
      { name: 'Mumbai', lat: 19.076, lon: 72.8777, color: 0x8b5cf6 },
      { name: 'Singapore', lat: 1.3521, lon: 103.8198, color: 0x00f0ff },
      { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333, color: 0xf43f5e },
      { name: 'San Francisco', lat: 37.7749, lon: -122.4194, color: 0x00f0ff },
    ];

    const latLonToVector3 = (lat: number, lon: number, radius: number): THREE.Vector3 => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    const nodePositions: THREE.Vector3[] = [];
    globalNodes.forEach((node) => {
      const pos = latLonToVector3(node.lat, node.lon, 4.05);
      nodePositions.push(pos);

      // Node marker
      const nodeGeo = new THREE.SphereGeometry(0.13, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({ color: node.color });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(pos);
      globeGroup.add(nodeMesh);

      // Node radar pulse ring
      const ringGeo = new THREE.RingGeometry(0.15, 0.24, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: node.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      });
      const nodeRing = new THREE.Mesh(ringGeo, ringMat);
      nodeRing.position.copy(pos);
      nodeRing.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(nodeRing);
    });

    // 3D Attack Arcs connecting global threat nodes
    const attackConnections = [
      [0, 2],
      [1, 5],
      [2, 3],
      [4, 6],
      [8, 1],
      [7, 2],
    ];

    attackConnections.forEach(([fromIdx, toIdx], arcIndex) => {
      const start = nodePositions[fromIdx];
      const end = nodePositions[toIdx];

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const distance = start.distanceTo(end);
      mid.normalize().multiplyScalar(4.0 + distance * 0.35);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);

      const isHostile = arcIndex % 2 === 0;
      const arcMat = new THREE.LineBasicMaterial({
        color: isHostile ? 0xf43f5e : 0x00f0ff,
        transparent: true,
        opacity: 0.8,
        linewidth: 2,
      });
      const arcLine = new THREE.Line(arcGeo, arcMat);
      globeGroup.add(arcLine);
    });

    // ==========================================
    // BUILD 3D MODE 3: QUANTUM DEFENSE CORE
    // ==========================================
    const coreGroup = new THREE.Group();
    coreGroup.visible = currentMode === 'core';
    rootGroup.add(coreGroup);

    // Central Pulsing Quantum Core
    const coreGeo = new THREE.DodecahedronGeometry(2.4, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x00f0ff,
      emissive: 0x0284c7,
      emissiveIntensity: 0.95,
      roughness: 0.1,
      metalness: 0.3,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Inner Hypercube Core Wireframe
    const boxGeo = new THREE.BoxGeometry(2.0, 2.0, 2.0);
    const boxMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    coreGroup.add(boxMesh);

    // Dynamic Quantum Torus Vortex Rings
    const coreRings: THREE.Mesh[] = [];
    const ringConfigs = [
      { r: 3.8, tube: 0.045, color: 0x00f0ff, rx: 0.4, ry: 0.2 },
      { r: 4.6, tube: 0.038, color: 0x8b5cf6, rx: -0.6, ry: 0.8 },
      { r: 5.4, tube: 0.032, color: 0x10b981, rx: 1.1, ry: -0.4 },
    ];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 90);
      const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.8 });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = cfg.rx;
      ring.rotation.y = cfg.ry;
      coreGroup.add(ring);
      coreRings.push(ring);
    });

    modeGroupsRef.current = {
      shield: shieldGroup,
      globe: globeGroup,
      core: coreGroup,
    };

    // ==========================================
    // INTERACTION & ANIMATION LOOP
    // ==========================================
    let lastTime = performance.now();
    let frameCounter = 0;
    let fpsTimer = performance.now();

    const animate = (time: number) => {
      animFrameRef.current = requestAnimationFrame(animate);

      const delta = (time - lastTime) * 0.001;
      lastTime = time;

      // FPS Telemetry update every 500ms
      frameCounter++;
      if (time - fpsTimer > 500) {
        setTelemetryFps(Math.round((frameCounter * 1000) / (time - fpsTimer)));
        frameCounter = 0;
        fpsTimer = time;
      }

      // Smooth mouse damping
      mousePosRef.current.x += (mousePosRef.current.targetX - mousePosRef.current.x) * 0.05;
      mousePosRef.current.y += (mousePosRef.current.targetY - mousePosRef.current.y) * 0.05;

      // Root rotation
      if (autoRotate && !dragRef.current.isDown) {
        rootGroup.rotation.y += 0.008;
      }

      // Add mouse parallax if not dragging
      if (!dragRef.current.isDown) {
        rootGroup.rotation.x = dragRef.current.rotX + mousePosRef.current.y * 0.3;
        rootGroup.rotation.y = rootGroup.rotation.y + mousePosRef.current.x * 0.002;
      }

      // Mode-specific animations
      if (shieldGroup.visible) {
        icosaMesh.rotation.x += 0.003;
        icosaMesh.rotation.z -= 0.002;
        innerShieldMesh.rotation.y -= 0.006;
        ring1.rotation.z += 0.012;
        ring2.rotation.z -= 0.009;
        particlePoints.rotation.y += 0.004;
      }

      if (globeGroup.visible) {
        globeMesh.rotation.y += 0.005;
        atmosMesh.rotation.y += 0.003;
      }

      if (coreGroup.visible) {
        coreMesh.rotation.x += 0.01;
        coreMesh.rotation.y += 0.015;
        boxMesh.rotation.x -= 0.012;
        boxMesh.rotation.y -= 0.008;
        coreRings.forEach((r, idx) => {
          r.rotation.z += (idx % 2 === 0 ? 1 : -1) * (0.015 + idx * 0.005);
        });
      }

      // Update interactive shockwaves with complete geometry and material disposal
      for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
        const sw = shockwavesRef.current[i];
        sw.scale += 0.15;
        sw.opacity -= 0.025;
        sw.mesh.scale.set(sw.scale, sw.scale, sw.scale);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, sw.opacity);

        if (sw.opacity <= 0) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          if (Array.isArray(sw.mesh.material)) {
            sw.mesh.material.forEach((m) => m.dispose());
          } else {
            sw.mesh.material.dispose();
          }
          shockwavesRef.current.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // Window Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  // Sync initialMode prop when it changes
  useEffect(() => {
    if (initialMode) setCurrentMode(initialMode);
  }, [initialMode]);

  // Update visible group when currentMode changes
  useEffect(() => {
    const groups = modeGroupsRef.current;
    if (groups.shield) groups.shield.visible = currentMode === 'shield';
    if (groups.globe) groups.globe.visible = currentMode === 'globe';
    if (groups.core) groups.core.visible = currentMode === 'core';
  }, [currentMode]);

  // Trigger 3D Shockwave Defense EMP Wave on Click
  const triggerEmpWave = useCallback(() => {
    playSound('shield');
    if (!sceneRef.current) return;

    const ringGeo = new THREE.RingGeometry(2.5, 2.7, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: currentMode === 'globe' ? 0xf43f5e : 0x00f0ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const shockwaveMesh = new THREE.Mesh(ringGeo, ringMat);
    shockwaveMesh.rotation.x = Math.PI / 2;
    sceneRef.current.add(shockwaveMesh);

    shockwavesRef.current.push({
      mesh: shockwaveMesh,
      scale: 1,
      opacity: 0.9,
    });

    setShieldIntegrity((prev) => Math.min(100, prev + 5));
  }, [currentMode]);

  // Mouse & Touch Orbit Controls
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    setIsDragging(true);
    dragRef.current.isDown = true;
    dragRef.current.prevX = e.clientX;
    dragRef.current.prevY = e.clientY;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const container = mountRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mousePosRef.current.targetX = nx;
    mousePosRef.current.targetY = ny;

    if (dragRef.current.isDown && rootGroupRef.current) {
      const deltaX = e.clientX - dragRef.current.prevX;
      const deltaY = e.clientY - dragRef.current.prevY;

      rootGroupRef.current.rotation.y += deltaX * 0.01;
      dragRef.current.rotX = Math.max(-1.0, Math.min(1.0, dragRef.current.rotX + deltaY * 0.01));
      rootGroupRef.current.rotation.x = dragRef.current.rotX;

      dragRef.current.prevX = e.clientX;
      dragRef.current.prevY = e.clientY;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    setIsDragging(false);
    dragRef.current.isDown = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const switchMode = (mode: Defense3DMode) => {
    playSound('pop');
    setCurrentMode(mode);
    triggerEmpWave();
  };

  return (
    <div className={`relative w-full h-full min-h-[380px] sm:min-h-[460px] flex items-center justify-center select-none overflow-hidden ${className}`}>
      {/* 3D Canvas Viewport */}
      <div
        ref={mountRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClick={triggerEmpWave}
        className={`w-full h-full cursor-${isDragging ? 'grabbing' : 'grab'} active:cursor-grabbing transition-transform duration-300`}
        title="Interactive 3D Model: Drag to rotate in 3D, click to trigger EMP Defense Wave"
      />

      {/* Top Floating 3D Telemetry HUD */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20 gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 border border-cyan-500/30 backdrop-blur-xl text-[11px] font-mono text-cyan-300 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold tracking-wider">3D ENGINE</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 font-semibold">{telemetryFps} FPS</span>
        </div>

        <div className="flex items-center gap-1.5">
          {onOpenLab && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                playSound('click');
                onOpenLab();
              }}
              className="pointer-events-auto flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 border border-cyan-300/50 text-[11px] font-mono font-bold text-slate-950 shadow-neon-cyan transition-all cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Full 3D Lab</span>
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound('pop');
              setAutoRotate(!autoRotate);
            }}
            className={`pointer-events-auto p-1.5 rounded-full border backdrop-blur-xl transition-all cursor-pointer ${
              autoRotate
                ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                : 'bg-slate-950/80 border-slate-700 text-slate-400 hover:text-white'
            }`}
            title={autoRotate ? 'Pause 3D Auto-Rotation' : 'Resume 3D Auto-Rotation'}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
          </button>
        </div>
      </div>

      {/* Bottom Unified Floating Mode Switcher & Tactical Dock */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center z-20 pointer-events-none">
        <div className="w-full max-w-md flex items-center justify-between gap-1 p-1.5 rounded-2xl bg-slate-950/90 border border-slate-700/80 backdrop-blur-2xl shadow-2xl pointer-events-auto">
          {/* Mode Selector Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                switchMode('shield');
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                currentMode === 'shield'
                  ? 'bg-cyan-400 text-slate-950 shadow-neon-cyan font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Shield</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                switchMode('globe');
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                currentMode === 'globe'
                  ? 'bg-rose-500 text-white shadow-neon-rose font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Globe</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                switchMode('core');
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                currentMode === 'core'
                  ? 'bg-purple-500 text-white shadow-neon-purple font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Core</span>
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-800 mx-0.5" />

          {/* Action & Stats */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold px-1.5">
              <Activity className="w-3 h-3 shrink-0" />
              <span>{shieldIntegrity}%</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerEmpWave();
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-500/50 text-[11px] font-mono font-bold text-cyan-300 shadow-sm transition-all cursor-pointer active:scale-95 whitespace-nowrap"
              title="Trigger an EMP defense shockwave pulse across 3D space"
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Pulse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
