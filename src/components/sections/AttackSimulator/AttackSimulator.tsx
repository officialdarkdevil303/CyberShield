import React, { useState } from 'react';
import { 
  ShieldAlert, Target, LogIn, Key, Skull, ShieldCheck, 
  ArrowRight, RefreshCw, AlertTriangle, CheckCircle2, ChevronRight, Activity, Terminal
} from 'lucide-react';
import { ATTACK_SIMULATIONS, AttackSimulation, AttackStage } from '../../../data/attackSimulatorData';
import { playSound } from '../../../utils/audio';

export const AttackSimulator: React.FC = () => {
  const [selectedAttackId, setSelectedAttackId] = useState<string>('phishing');
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const currentAttack: AttackSimulation = ATTACK_SIMULATIONS.find(a => a.id === selectedAttackId) || ATTACK_SIMULATIONS[0];
  const currentStage: AttackStage = currentAttack.stages[activeStageIndex] || currentAttack.stages[0];

  const handleSelectAttack = (id: string) => {
    playSound('click');
    setSelectedAttackId(id);
    setActiveStageIndex(0);
  };

  const handleSelectStage = (idx: number) => {
    playSound('pop');
    setActiveStageIndex(idx);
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
    <section id="attack-simulator" className="editorial-light-section relative py-24 sm:py-32 border-b border-black/10">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>07 // INTERACTIVE LABORATORY</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#0C0C0C]">
              ATTACK DRILLS & SIMULATOR
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#555550] max-w-lg leading-relaxed">
            Live interactive attack laboratory. Step through each phase of real-world intrusion scenarios to inspect attacker mechanics and verify defensive protocols.
          </p>
        </div>

        {/* Attack Vector Selectors */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#E8E6DF] border border-black/10 shadow-xs">
          {ATTACK_SIMULATIONS.map((atk) => {
            const isSelected = atk.id === selectedAttackId;

            return (
              <button
                key={atk.id}
                onClick={() => handleSelectAttack(atk.id)}
                className={`px-4 py-2 rounded-xl font-mono text-xs transition-all flex items-center gap-2.5 border cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF5500] text-white border-[#FF661A] font-bold shadow-accent-glow'
                    : 'bg-[#FFFFFF] text-[#555550] border-black/10 hover:border-black/25 hover:text-[#0C0C0C]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#9A9A95]'}`} />
                <span>{atk.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Simulation Arena */}
        <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 p-6 sm:p-10 space-y-8 shadow-sm animate-fadeIn">
          
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FF5500]/10 text-[#FF5500] border border-[#FF5500]/30 uppercase">
                  SIMULATION DRILL ACTIVE
                </span>
                <span className="text-xs font-mono text-[#555550]">{currentAttack.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-[#0C0C0C]">
                {currentAttack.name}
              </h3>
              <p className="text-sm text-[#555550] font-sans max-w-2xl leading-relaxed">
                {currentAttack.summary}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-black/10 text-right shrink-0 shadow-xs">
              <div className="text-[10px] font-mono text-[#555550] uppercase font-semibold">DEFENSE COMPLEXITY</div>
              <div className="text-sm font-mono font-bold text-[#FF5500] mt-0.5">{currentAttack.difficultyToDefend}</div>
            </div>
          </div>

          {/* 5-Stage Step Flow Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {currentAttack.stages.map((stage, idx) => {
              const Icon = getStageIcon(stage.name);
              const isActive = activeStageIndex === idx;
              const isPast = activeStageIndex > idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => handleSelectStage(idx)}
                  className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#0C0C0C] border-[#FF5500] text-[#F2F0EA] shadow-depth-2'
                      : isPast
                      ? 'bg-[#FFFFFF] border-black/10 text-[#0C0C0C]'
                      : 'bg-[#FFFFFF]/70 border-black/10 text-[#767670] hover:border-black/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-[#FF5500]' : 'text-[#555550]'}`}>
                      0{idx + 1}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF5500]' : 'text-[#555550]'}`} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#555550]">
                      {stage.name}
                    </div>
                    <div className={`text-xs sm:text-sm font-display font-extrabold truncate mt-0.5 ${isActive ? 'text-[#F2F0EA]' : 'text-[#0C0C0C]'}`}>
                      {stage.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            
            {/* Left: Tactical Breakdown & Adversary Vector */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-xl bg-[#FFFFFF] border border-black/10 space-y-3 shadow-xs">
                <div className="text-[10px] font-mono text-[#FF5500] uppercase tracking-widest font-bold">
                  STAGE 0{activeStageIndex + 1} &bull; {currentStage.name}
                </div>
                <h4 className="text-xl font-display font-bold text-[#0C0C0C]">
                  {currentStage.title}
                </h4>
                <p className="text-sm font-sans text-[#555550] leading-relaxed">
                  {currentStage.description}
                </p>
              </div>

              {/* Red Flags / Warning Signs */}
              <div className="p-6 rounded-xl bg-[#FFFFFF] border border-amber-500/30 space-y-3 shadow-xs">
                <div className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>WARNING SIGNS & INDICATORS OF COMPROMISE</span>
                </div>
                <ul className="space-y-2 text-xs font-sans text-[#0C0C0C]">
                  {currentStage.warningSigns.map((sign, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Defense Protocol & Actionable Countermeasure */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-xl bg-[#FFFFFF] border border-emerald-600/30 space-y-4 shadow-xs">
                <div className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>VERIFIED DEFENSE COUNTERMEASURE</span>
                </div>
                <p className="text-sm font-sans text-[#0C0C0C] leading-relaxed font-medium">
                  {currentStage.countermeasure}
                </p>

                <div className="pt-2 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#555550]">
                    {activeStageIndex < currentAttack.stages.length - 1
                      ? `Step ${activeStageIndex + 1} of ${currentAttack.stages.length}`
                      : 'Drill Completed'}
                  </span>
                  {activeStageIndex < currentAttack.stages.length - 1 ? (
                    <button
                      onClick={() => handleSelectStage(activeStageIndex + 1)}
                      className="btn-tactile btn-accent px-4 py-2 text-xs font-mono font-bold"
                    >
                      <span>Next Stage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSelectStage(0)}
                      className="btn-tactile bg-[#0C0C0C] hover:bg-[#20201E] text-[#F2F0EA] border border-black/10 px-4 py-2 text-xs font-mono font-bold"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#22C55E]" />
                      <span>Restart Drill</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Technical Indicator Metadata */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-black/10 space-y-2 text-xs font-mono text-[#555550] shadow-xs">
                <div className="flex justify-between">
                  <span>Adversary Tactic:</span>
                  <span className="text-[#0C0C0C] font-semibold">{currentStage.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>MITRE Technique:</span>
                  <span className="text-[#FF5500] font-semibold">T1566.002</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
