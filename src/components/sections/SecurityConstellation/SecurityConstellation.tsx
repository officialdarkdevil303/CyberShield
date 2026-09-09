import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Star, Shield, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { TiltCard } from '../../common/TiltCard';
import { CONSTELLATION_NODES, ConstellationNode } from '../../../data/constellationData';
import { playSound } from '../../../utils/audio';

export const SecurityConstellation: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('passwords');
  const activeNode = CONSTELLATION_NODES.find(n => n.id === selectedNodeId) || CONSTELLATION_NODES[0];
  const galaxyRef = useRef<HTMLDivElement | null>(null);
  const [cameraTilt, setCameraTilt] = useState({ x: 0, y: 0 });

  const handleSelectNode = (id: string) => {
    playSound('pop');
    setSelectedNodeId(id);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!galaxyRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = galaxyRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      setCameraTilt({
        x: Math.max(-5, Math.min(5, -deltaY * 5)),
        y: Math.max(-5, Math.min(5, deltaX * 5)),
      });
    };

    const currentGalaxy = galaxyRef.current;
    if (currentGalaxy) {
      currentGalaxy.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (currentGalaxy) {
        currentGalaxy.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section id="security-constellation" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-purple-500/20 preserve-3d">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="LAYERED DEFENSE TOPOLOGY"
          title="YOUR SECURITY CONSTELLATION"
          subtitle="Cybersecurity concepts are interconnected stars in a single defensive galaxy. Explore how each node reinforces the layered security perimeter."
          glowColor="purple"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Interactive 3D Galaxy Canvas */}
          <div
            ref={galaxyRef}
            className="lg:col-span-7 rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl relative min-h-[460px] flex items-center justify-center overflow-hidden preserve-3d"
            style={{
              transform: `perspective(1000px) rotateX(${cameraTilt.x}deg) rotateY(${cameraTilt.y}deg)`,
              transition: 'transform 0.2s ease-out',
            }}
          >
            {/* Background Cosmic Glow & Nebulae */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/40 via-cyber-void to-blue-950/40 pointer-events-none" />
            <div className="absolute w-96 h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

            {/* SVG Connecting Constellation Laser Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {CONSTELLATION_NODES.map((node) =>
                node.connections.map((targetId) => {
                  const target = CONSTELLATION_NODES.find(n => n.id === targetId);
                  if (!target) return null;

                  const isLinkedToActive = node.id === activeNode.id || target.id === activeNode.id;

                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={`${node.x}%`}
                      y1={`${node.y}%`}
                      x2={`${target.x}%`}
                      y2={`${target.y}%`}
                      stroke={isLinkedToActive ? '#38bdf8' : '#334155'}
                      strokeWidth={isLinkedToActive ? 2.5 : 1}
                      strokeDasharray={isLinkedToActive ? 'none' : '4 4'}
                      className="transition-all duration-500"
                      style={{
                        filter: isLinkedToActive ? 'drop-shadow(0 0 6px rgba(56,189,248,0.6))' : 'none',
                      }}
                    />
                  );
                })
              )}
            </svg>

            {/* 3D Floating Glowing Star Nodes */}
            <div className="relative w-full h-full min-h-[380px] z-10 preserve-3d">
              {CONSTELLATION_NODES.map((node) => {
                const isSelected = activeNode.id === node.id;

                return (
                  <button
                    key={node.id}
                    onClick={() => handleSelectNode(node.id)}
                    className={`absolute p-2 sm:p-2.5 rounded-xl border text-[10px] sm:text-xs font-mono font-bold transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 shadow-xl ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white border-blue-300 shadow-[0_0_20px_rgba(14,165,233,0.5)] scale-125 z-30 ring-2 ring-sky-300 translate-y-[-6px]'
                        : 'bg-slate-950/90 border-slate-700 text-slate-300 hover:border-indigo-400 hover:scale-110 z-10'
                    }`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: isSelected ? 'translate(-50%, -50%) translateZ(20px)' : 'translate(-50%, -50%)',
                    }}
                  >
                    <Star className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-200 fill-cyan-200 animate-spin' : 'text-purple-400'}`} style={{ animationDuration: '6s' }} />
                    <span className="truncate">{node.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Holographic Expanded Security Lesson Panel */}
          <div className="lg:col-span-5">
            <TiltCard
              maxTilt={4}
              glowColor="purple"
              className="rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 holo-card-shine holo-scan-beam"
            >
              <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block">
                    CONSTELLATION DEFENSE NODE
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                    {activeNode.name}
                  </h3>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-neon-purple">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="text-xs font-mono text-purple-300 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                  <span>Domain: {activeNode.category}</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-mono text-blue-300 font-bold uppercase block">
                    Layer Defense Role:
                  </span>
                  <p className="text-slate-200 leading-relaxed font-sans">
                    {activeNode.layerRole}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1">
                  <span className="text-[11px] font-mono text-purple-300 font-bold uppercase flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" /> Key Defensive Insight:
                  </span>
                  <p className="text-slate-200 leading-relaxed font-sans">
                    {activeNode.shortLesson}
                  </p>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800 flex items-center justify-between">
                <span>* Click any star in galaxy to trace links.</span>
                <span className="text-purple-400">NODE ACTIVE</span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};

