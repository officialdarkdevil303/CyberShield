import React, { useState } from 'react';
import { Shield, Lock, Smartphone, EyeOff, HardDrive, Brain, Sparkles, CheckCircle2, RefreshCw, Zap } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { TiltCard } from '../../common/TiltCard';
import { playSound } from '../../../utils/audio';

interface ArmorLayer {
  id: string;
  name: string;
  category: string;
  icon: any;
  color: string;
  glowHex: string;
  description: string;
  defensiveImpact: string;
}

const ARMOR_LAYERS: ArmorLayer[] = [
  {
    id: 'layer-1',
    name: 'LAYER 01: STRONG PASSWORDS',
    category: 'Credential Layer',
    icon: Lock,
    color: 'border-blue-400 text-blue-300 bg-blue-950/40',
    glowHex: '#38bdf8',
    description: 'Unique 16+ character passphrases stored in an encrypted password manager.',
    defensiveImpact: 'Blocks brute force and credential stuffing cascade.'
  },
  {
    id: 'layer-2',
    name: 'LAYER 02: MULTI-FACTOR AUTH (MFA)',
    category: 'Authentication Shield',
    icon: Shield,
    color: 'border-emerald-400 text-emerald-300 bg-emerald-950/40',
    glowHex: '#10b981',
    description: 'Hardware FIDO2 keys and TOTP authenticator app tokens on all master accounts.',
    defensiveImpact: 'Neutralizes 99% of stolen password attacks.'
  },
  {
    id: 'layer-3',
    name: 'LAYER 03: SYSTEM PATCHING & UPDATES',
    category: 'Vulnerability Armor',
    icon: Smartphone,
    color: 'border-blue-400 text-blue-300 bg-blue-950/40',
    glowHex: '#3b82f6',
    description: 'Automated operating system and browser patches applied within 24 hours.',
    defensiveImpact: 'Eliminates known zero-day & memory corruption exploits.'
  },
  {
    id: 'layer-4',
    name: 'LAYER 04: DIGITAL PRIVACY & ENCRYPTION',
    category: 'Stealth Perimeter',
    icon: EyeOff,
    color: 'border-purple-400 text-purple-300 bg-purple-950/40',
    glowHex: '#a855f7',
    description: 'Encrypted VPN tunnels on public Wi-Fi, minimal social OSINT footprint.',
    defensiveImpact: 'Prevents Wi-Fi sniffing and spear-phishing profiling.'
  },
  {
    id: 'layer-5',
    name: 'LAYER 05: IMMUTABLE BACKUPS',
    category: 'Recovery Core',
    icon: HardDrive,
    color: 'border-amber-400 text-amber-300 bg-amber-950/40',
    glowHex: '#f59e0b',
    description: '3-2-1 air-gapped offline hard drive snapshots separated from network cables.',
    defensiveImpact: 'Guarantees zero-ransom data recovery.'
  },
  {
    id: 'layer-6',
    name: 'LAYER 06: THREAT AWARENESS',
    category: 'Cognitive Firewall',
    icon: Brain,
    color: 'border-pink-400 text-pink-300 bg-pink-950/40',
    glowHex: '#ec4899',
    description: 'Healthy skepticism: Pausing and verifying links and unexpected urgency.',
    defensiveImpact: 'Human perimeter defense against social engineering.'
  }
];

export const CyberArmor: React.FC = () => {
  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>({
    'layer-1': true,
    'layer-2': true
  });

  const toggleLayer = (id: string) => {
    playSound('pop');
    setActiveLayers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const equipAll = () => {
    playSound('success');
    const allEquipped: Record<string, boolean> = {};
    ARMOR_LAYERS.forEach(l => { allEquipped[l.id] = true; });
    setActiveLayers(allEquipped);
  };

  const resetArmor = () => {
    playSound('click');
    setActiveLayers({});
  };

  const equippedCount = Object.values(activeLayers).filter(Boolean).length;
  const isFullyArmored = equippedCount === ARMOR_LAYERS.length;

  return (
    <section id="cyber-armor" className="editorial-light-section relative py-24 border-b border-black/10 preserve-3d">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="LAYERED DEFENSE METAPHOR"
          title="BUILD YOUR CYBER ARMOR"
          subtitle="Cybersecurity is not a single product—it is a layered suit of armor. Activate each defensive layer to fortify your digital silhouette against threats."
          glowColor="cyan"
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Visual 3D Cyber Armor Stack Silhouette */}
          <div className="lg:col-span-5 rounded-2xl bg-[#E8E6DF] border border-black/10 p-8 shadow-sm flex flex-col items-center justify-center relative min-h-[480px] overflow-hidden preserve-3d">
            {/* Ambient Multi-Layer Radial Glow */}
            <div className={`absolute w-80 h-80 rounded-full transition-all duration-700 blur-3xl pointer-events-none ${
              isFullyArmored
                ? 'bg-blue-500/35 ring-8 ring-emerald-400/30 animate-pulse'
                : 'bg-purple-500/15'
            }`} />

            {/* 3D Stacked Isometric Armor Layers */}
            <div className="relative z-10 flex flex-col items-center space-y-6 w-full">
              {/* 3D Layer Visual Stack */}
              <div
                className="relative w-48 h-48 flex items-center justify-center preserve-3d"
                style={{ transform: 'perspective(800px) rotateX(20deg) rotateY(-10deg)' }}
              >
                {/* Render stacked transparent 3D shield planes */}
                {ARMOR_LAYERS.map((layer, idx) => {
                  const isEquipped = !!activeLayers[layer.id];
                  const offsetZ = (idx - 2.5) * 16;

                  return (
                    <div
                      key={layer.id}
                      className={`absolute w-36 h-44 rounded-2xl border-2 transition-all duration-500 flex items-center justify-center ${
                        isEquipped
                          ? 'border-blue-400/80 bg-blue-950/60 shadow-[0_0_20px_rgba(0,240,255,0.4)] backdrop-blur-sm'
                          : 'border-slate-800/80 bg-slate-950/40 opacity-30'
                      }`}
                      style={{
                        transform: `translateZ(${offsetZ}px) translateY(${idx * 3}px)`,
                        zIndex: idx + 1,
                      }}
                    >
                      <span className="text-[10px] font-mono font-bold text-white/80">
                        {isEquipped ? `L0${idx + 1}` : ''}
                      </span>
                    </div>
                  );
                })}

                {/* Central Core Shield Icon */}
                <div className="relative z-20 flex flex-col items-center justify-center">
                  <Shield className={`w-16 h-16 transition-all duration-500 ${
                    isFullyArmored
                      ? 'text-blue-300 drop-shadow-[0_0_15px_rgba(56,189,248,0.6)] animate-pulse'
                      : 'text-slate-500'
                  }`} />
                </div>
              </div>

              {/* Status Banner */}
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono text-blue-300">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>ARMOR INTEGRITY: {Math.round((equippedCount / ARMOR_LAYERS.length) * 100)}%</span>
                </div>

                <h4 className="text-xl font-display font-extrabold text-white mt-2">
                  {isFullyArmored ? '🛡️ CYBER ARMOR COMPLETE' : `DEFENSE LAYERS: ${equippedCount}/6`}
                </h4>
                <p className="text-xs font-mono text-slate-400">
                  {isFullyArmored
                    ? 'Maximum zero-trust perimeter established.'
                    : 'Activate remaining defense layers to achieve complete resilience.'}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={equipAll}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-mono font-bold transition-all shadow-sm"
                >
                  Equip All Layers
                </button>
                <button
                  onClick={resetArmor}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 text-xs font-mono transition-all"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Interactive Armor Layer Cards wrapped in TiltCard */}
          <div className="lg:col-span-7 space-y-3">
            {ARMOR_LAYERS.map((layer) => {
              const isEquipped = !!activeLayers[layer.id];
              const Icon = layer.icon;

              return (
                <TiltCard
                  key={layer.id}
                  maxTilt={3}
                  glowColor={isEquipped ? 'cyan' : 'purple'}
                  className="w-full"
                >
                  <button
                    onClick={() => toggleLayer(layer.id)}
                    className={`w-full p-4 rounded-xl border text-left transition-all flex items-start justify-between gap-3 ${
                      isEquipped
                        ? `${layer.color} shadow-lg scale-[1.005]`
                        : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-black/40 border border-current shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-display font-bold text-white">
                            {layer.name}
                          </span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-300">
                            {layer.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 font-sans mt-1 leading-snug">
                          {layer.description}
                        </p>
                        <div className="text-[10px] font-mono text-blue-300 mt-1.5">
                          Defensive Impact: {layer.defensiveImpact}
                        </div>
                      </div>
                    </div>

                    <span className={`text-xs font-mono font-bold shrink-0 px-2.5 py-1 rounded-lg border ${
                      isEquipped ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-neon-emerald' : 'bg-slate-900 border-slate-700 text-slate-500'
                    }`}>
                      {isEquipped ? '✓ ACTIVE' : '+ EQUIP'}
                    </span>
                  </button>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

