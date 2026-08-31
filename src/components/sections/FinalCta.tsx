import React from 'react';
import { Shield, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';
import { GlowingShield } from '../common/GlowingShield';
import { playSound } from '../../utils/audio';

export const FinalCta: React.FC = () => {
  return (
    <section className="relative py-28 bg-cyber-void overflow-hidden border-t border-cyan-500/20 preserve-3d">
      {/* 3D Perspective Digital Horizon Floor Grid */}
      <div className="soc-perspective-grid opacity-30 pointer-events-none">
        <div className="soc-perspective-grid-plane" />
      </div>

      {/* Background 3D Glowing Shield Ambient with Rotation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
        <GlowingShield size="cta" statusText="DEFENSE MATRIX ARMED" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-xs font-mono text-cyan-300 shadow-neon-cyan backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>CYBER DEFENSE COMMITMENT</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
          YOUR DIGITAL SECURITY{' '}
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            STARTS NOW.
          </span>
        </h2>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-xl mx-auto">
          Learn the threats. Build better habits. Protect what matters. Take the interactive security audit or explore our threat intelligence database.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="#attacks"
            onClick={() => playSound('click')}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm tracking-wide shadow-neon-cyan hover:shadow-neon-cyan-lg hover:brightness-110 transition-all transform hover:-translate-y-0.5"
          >
            <AlertTriangle className="w-4 h-4 text-slate-950 fill-cyan-300" />
            <span>Start Learning Threats</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#checker"
            onClick={() => playSound('click')}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-sm border border-cyan-500/30 hover:border-cyan-400 transition-all glass-panel transform hover:-translate-y-0.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Take Security Checkup</span>
          </a>
        </div>
      </div>
    </section>
  );
};

