import React, { useState } from 'react';
import { 
  ShieldAlert, Target, LogIn, Key, Skull, ShieldCheck, 
  ArrowRight, Play, RefreshCw, AlertTriangle, CheckCircle2, ChevronRight, Activity, Terminal
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { ATTACK_SIMULATIONS, AttackSimulation, AttackStage } from '../../../data/attackSimulatorData';
import { playSound } from '../../../utils/audio';

export const AttackSimulator: React.FC = () => {
  const [selectedAttackId, setSelectedAttackId] = useState<string>('phishing');
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isPlayingAuto, setIsPlayingAuto] = useState<boolean>(false);

  const currentAttack: AttackSimulation = ATTACK_SIMULATIONS.find(a => a.id === selectedAttackId) || ATTACK_SIMULATIONS[0];
  const currentStage: AttackStage = currentAttack.stages[activeStageIndex] || currentAttack.stages[0];

  const handleSelectAttack = (id: string) => {
    playSound('click');
    setSelectedAttackId(id);
    setActiveStageIndex(0);
    setIsPlayingAuto(false);
  };

  const handleSelectStage = (idx: number) => {
    playSound('pop');
    setActiveStageIndex(idx);
    setIsPlayingAuto(false);
  };

  const getStageIcon = (name: AttackStage['name']) => {
    switch (name) {
      case 'TARGET':
        return Target;
      case 'ENTRY POINT':
        return LogIn;
      case 'INITIAL ACCESS':
        return Key;
      case 'SYSTEM IMPACT':
        return Skull;
      case 'DEFENSE':
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="attack-simulator" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-rose-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="SAFE VISUAL SIMULATION"
          title="ENTER THE ATTACK SIMULATOR"
          subtitle="Explore the step-by-step progression of common cyber attacks. Inspect attacker objectives, technical vectors, warning signs, and defensive countermeasures at every stage."
          glowColor="rose"
        />

        {/* Attack Vector Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 p-2 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-md">
          {ATTACK_SIMULATIONS.map((atk) => {
            const isSelected = atk.id === selectedAttackId;

            return (
              <button
                key={atk.id}
                onClick={() => handleSelectAttack(atk.id)}
                className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/60 shadow-neon-rose scale-105'
                    : 'bg-cyber-navy/50 text-slate-400 border-slate-800 hover:border-rose-500/40 hover:text-white'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>{atk.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Simulation Arena */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-rose-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-8 animate-fadeIn">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-500/20 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase">
                  SIMULATION ACTIVE
                </span>
                <span className="text-xs font-mono text-slate-400">{currentAttack.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                {currentAttack.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-2xl">
                {currentAttack.summary}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-right shrink-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase">DEFENSE COMPLEXITY</div>
              <div className="text-sm font-mono font-bold text-rose-400">{currentAttack.difficultyToDefend}</div>
            </div>
          </div>

          {/* 5-Stage Interactive Cyber Flow Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 relative">
            {currentAttack.stages.map((stage, idx) => {
              const Icon = getStageIcon(stage.name);
              const isActive = activeStageIndex === idx;
              const isPast = activeStageIndex > idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => handleSelectStage(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 relative ${
                    isActive
                      ? 'bg-rose-950/40 border-rose-400 text-white shadow-neon-rose scale-[1.03]'
                      : isPast
                      ? 'bg-slate-900/90 border-slate-700 text-slate-300'
                      : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:border-rose-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-rose-400">
                      0{idx + 1}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-rose-400 animate-pulse' : 'text-slate-500'}`} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      {stage.name}
                    </div>
                    <div className="text-xs font-display font-bold text-white truncate">
                      {stage.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Detail Inspector Card */}
          <div className="p-6 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
                  {React.createElement(getStageIcon(currentStage.name), { className: 'w-5 h-5' })}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-rose-400 font-bold uppercase">
                    STAGE {activeStageIndex + 1}: {currentStage.name}
                  </span>
                  <h4 className="text-lg sm:text-xl font-display font-bold text-white">
                    {currentStage.title}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playSound('pop');
                    setActiveStageIndex((prev) => (prev > 0 ? prev - 1 : currentAttack.stages.length - 1));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700"
                >
                  &larr; Prev Stage
                </button>
                <button
                  onClick={() => {
                    playSound('pop');
                    setActiveStageIndex((prev) => (prev + 1) % currentAttack.stages.length);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-xs font-mono text-rose-300 border border-rose-500/40 font-bold"
                >
                  Next Stage &rarr;
                </button>
              </div>
            </div>

            {/* Narrative & Technical Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block mb-1">
                    What Happens at this Stage:
                  </span>
                  <p className="text-slate-200 font-sans leading-relaxed">
                    {currentStage.description}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                    <Terminal className="w-3.5 h-3.5" /> Technical Mechanism:
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans">
                    {currentStage.technicalMechanism}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <div className="flex items-center gap-1.5 text-amber-400 font-mono font-bold text-xs uppercase">
                    <AlertTriangle className="w-4 h-4" /> Warning Signs to Spot:
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300 font-sans">
                    {currentStage.warningSigns.map((sign, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="text-amber-400 font-mono">&bull;</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold text-xs uppercase">
                    <ShieldCheck className="w-4 h-4" /> Defensive Countermeasure:
                  </div>
                  <p className="text-xs text-emerald-200 font-sans leading-relaxed">
                    {currentStage.countermeasure}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
