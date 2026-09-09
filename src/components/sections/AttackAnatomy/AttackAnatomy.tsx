import React, { useState } from 'react';
import { Layers, ArrowRight, ShieldCheck, Target, LogIn, Skull, RefreshCw, Sparkles } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { ATTACK_ANATOMY_MODELS, AttackAnatomyModel } from '../../../data/attackAnatomyData';
import { playSound } from '../../../utils/audio';

export const AttackAnatomy: React.FC = () => {
  const [selectedModelId, setSelectedModelId] = useState<string>('phishing-anatomy');
  const activeModel: AttackAnatomyModel = ATTACK_ANATOMY_MODELS.find(m => m.id === selectedModelId) || ATTACK_ANATOMY_MODELS[0];

  const handleSelect = (id: string) => {
    playSound('pop');
    setSelectedModelId(id);
  };

  return (
    <section id="attack-anatomy" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="KILL-CHAIN DISSECTION"
          title="ANATOMY OF AN ATTACK"
          subtitle="Break down the precise structural anatomy of a cyber attack. Trace the vector from initial entry point to target asset and final system impact."
          glowColor="cyan"
        />

        {/* Attack Vector Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {ATTACK_ANATOMY_MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => handleSelect(m.id)}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all border ${
                selectedModelId === m.id
                  ? 'bg-blue-500 text-slate-950 border-blue-400 shadow-neon-blue scale-105'
                  : 'bg-cyber-navy/80 text-slate-400 border-slate-800 hover:border-blue-500/40 hover:text-white'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* 3-Step Interactive Anatomy Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Node 1: ENTRY POINT */}
          <div className="p-6 rounded-2xl bg-cyber-navy/95 border border-rose-500/40 glass-panel shadow-2xl space-y-4 relative flex flex-col justify-between group hover:border-rose-400 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase">
                  PHASE 01
                </span>
                <LogIn className="w-5 h-5 text-rose-400" />
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  {activeModel.entryPoint.title}
                </span>
                <h4 className="text-base sm:text-lg font-display font-extrabold text-white">
                  {activeModel.entryPoint.vector}
                </h4>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {activeModel.entryPoint.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] font-mono text-rose-300">
              Vector Ingress
            </div>
          </div>

          {/* Node 2: TARGET ASSET */}
          <div className="p-6 rounded-2xl bg-cyber-navy/95 border border-amber-500/40 glass-panel shadow-2xl space-y-4 relative flex flex-col justify-between group hover:border-amber-400 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase">
                  PHASE 02
                </span>
                <Target className="w-5 h-5 text-amber-400" />
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  {activeModel.targetAsset.title}
                </span>
                <h4 className="text-base sm:text-lg font-display font-extrabold text-white">
                  {activeModel.targetAsset.asset}
                </h4>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {activeModel.targetAsset.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] font-mono text-amber-300">
              Asset Compromise
            </div>
          </div>

          {/* Node 3: SYSTEM IMPACT */}
          <div className="p-6 rounded-2xl bg-cyber-navy/95 border border-purple-500/40 glass-panel shadow-2xl space-y-4 relative flex flex-col justify-between group hover:border-purple-400 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase">
                  PHASE 03
                </span>
                <Skull className="w-5 h-5 text-purple-400" />
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  {activeModel.systemImpact.title}
                </span>
                <h4 className="text-base sm:text-lg font-display font-extrabold text-white">
                  {activeModel.systemImpact.consequence}
                </h4>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {activeModel.systemImpact.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] font-mono text-purple-300">
              Final Impact
            </div>
          </div>
        </div>

        {/* Defensive Interception Layer Banner */}
        <div className="p-6 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-neon-emerald">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                HOW TO SEVER THE KILL-CHAIN
              </span>
              <h4 className="text-base sm:text-lg font-display font-bold text-white">
                {activeModel.defensiveIntervention.layer}
              </h4>
              <p className="text-xs text-emerald-200 font-sans mt-0.5">
                {activeModel.defensiveIntervention.action}
              </p>
            </div>
          </div>

          <span className="text-xs font-mono text-emerald-300 font-bold shrink-0 bg-black/40 px-3 py-1.5 rounded-xl border border-emerald-500/40">
            ✓ ZERO-TRUST INTERVENTION
          </span>
        </div>
      </div>
    </section>
  );
};
