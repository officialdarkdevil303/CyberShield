import React, { useState } from 'react';
import {
  ShieldAlert, Target, LogIn, Key, Skull, ShieldCheck,
  ArrowRight, RefreshCw, AlertTriangle, Terminal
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
      case 'TARGET': return Target;
      case 'ENTRY POINT': return LogIn;
      case 'INITIAL ACCESS': return Key;
      case 'SYSTEM IMPACT': return Skull;
      case 'DEFENSE':
      default: return ShieldCheck;
    }
  };

  return (
    <section
      id="attack-simulator"
      className="relative py-24 sm:py-32 border-b border-[var(--cs-border)]"
      style={{ background: 'var(--cs-surface-elevated)' }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--cs-border)]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-semibold mb-2" style={{ color: 'var(--cs-primary)' }}>
              <Terminal className="w-3.5 h-3.5" />
              <span>04 // INTERACTIVE LABORATORY</span>
            </div>
            <h2 className="headline-editorial headline-section">
              ATTACK SIMULATOR
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-lg leading-relaxed" style={{ color: 'var(--cs-text-secondary)' }}>
            Step through each phase of real-world intrusion scenarios. Understand attacker mechanics and verify defensive protocols.
          </p>
        </div>

        {/* Attack Vector Selectors */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl border" style={{ background: 'var(--cs-surface)', borderColor: 'var(--cs-border)' }}>
          {ATTACK_SIMULATIONS.map((atk) => {
            const isSelected = atk.id === selectedAttackId;
            return (
              <button
                key={atk.id}
                onClick={() => handleSelectAttack(atk.id)}
                className="px-4 py-2 rounded-lg font-mono text-xs transition-all flex items-center gap-2.5 border cursor-pointer"
                style={{
                  background: isSelected ? 'var(--cs-primary)' : 'var(--cs-surface-card)',
                  color: isSelected ? '#FFFFFF' : 'var(--cs-text-secondary)',
                  borderColor: isSelected ? 'var(--cs-primary)' : 'var(--cs-border)',
                  fontWeight: isSelected ? 700 : 500,
                  boxShadow: isSelected ? 'var(--cs-shadow-glow)' : 'none',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: isSelected ? '#FFFFFF' : 'var(--cs-text-dim)' }} />
                <span>{atk.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Simulation Arena */}
        <div
          className="rounded-xl border p-6 sm:p-10 space-y-8"
          style={{ background: 'var(--cs-surface)', borderColor: 'var(--cs-border)', boxShadow: 'var(--cs-shadow-sm)' }}
        >

          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--cs-border)' }}>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-lg uppercase" style={{ background: 'var(--cs-danger-subtle)', color: 'var(--cs-danger)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  SIMULATION ACTIVE
                </span>
                <span className="text-xs font-mono" style={{ color: 'var(--cs-text-muted)' }}>{currentAttack.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold" style={{ color: 'var(--cs-text-primary)' }}>
                {currentAttack.name}
              </h3>
              <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--cs-text-muted)' }}>
                {currentAttack.summary}
              </p>
            </div>

            <div className="p-4 rounded-lg border text-right shrink-0" style={{ background: 'var(--cs-surface-card)', borderColor: 'var(--cs-border)' }}>
              <div className="text-[10px] font-mono uppercase font-medium" style={{ color: 'var(--cs-text-muted)' }}>DEFENSE COMPLEXITY</div>
              <div className="text-sm font-mono font-semibold mt-0.5" style={{ color: 'var(--cs-warning)' }}>{currentAttack.difficultyToDefend}</div>
            </div>
          </div>

          {/* 5-Stage Step Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {currentAttack.stages.map((stage, idx) => {
              const Icon = getStageIcon(stage.name);
              const isActive = activeStageIndex === idx;
              const isPast = activeStageIndex > idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => handleSelectStage(idx)}
                  className="p-4 rounded-lg border text-left transition-all flex flex-col justify-between gap-3 cursor-pointer"
                  style={{
                    background: isActive ? 'var(--cs-primary)' : 'var(--cs-surface-card)',
                    borderColor: isActive ? 'var(--cs-primary)' : 'var(--cs-border)',
                    color: isActive ? '#FFFFFF' : isPast ? 'var(--cs-text-primary)' : 'var(--cs-text-muted)',
                    boxShadow: isActive ? 'var(--cs-shadow-glow)' : 'none',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold" style={{ color: isActive ? 'rgba(255,255,255,0.7)' : 'var(--cs-text-dim)' }}>
                      0{idx + 1}
                    </span>
                    <Icon className="w-4 h-4" style={{ color: isActive ? 'rgba(255,255,255,0.7)' : 'var(--cs-text-dim)' }} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: isActive ? 'rgba(255,255,255,0.6)' : 'var(--cs-text-dim)' }}>
                      {stage.name}
                    </div>
                    <div className="text-xs sm:text-sm font-display font-bold truncate mt-0.5">
                      {stage.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">

            {/* Left: Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-lg border space-y-3" style={{ background: 'var(--cs-surface-card)', borderColor: 'var(--cs-border)' }}>
                <div className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--cs-primary)' }}>
                  STAGE 0{activeStageIndex + 1} &bull; {currentStage.name}
                </div>
                <h4 className="text-xl font-display font-bold" style={{ color: 'var(--cs-text-primary)' }}>
                  {currentStage.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--cs-text-muted)' }}>
                  {currentStage.description}
                </p>
              </div>

              {/* Warning Signs */}
              <div className="p-6 rounded-lg border space-y-3" style={{ background: 'var(--cs-surface-card)', borderColor: 'var(--cs-border)' }}>
                <div className="text-[10px] font-mono uppercase tracking-widest font-semibold flex items-center gap-1.5" style={{ color: 'var(--cs-warning)' }}>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>WARNING SIGNS</span>
                </div>
                <ul className="space-y-2 text-xs" style={{ color: 'var(--cs-text-primary)' }}>
                  {currentStage.warningSigns.map((sign, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ background: 'var(--cs-warning)' }} />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Defense */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-lg border space-y-4" style={{ background: 'var(--cs-surface-card)', borderColor: 'var(--cs-border)' }}>
                <div className="text-[10px] font-mono uppercase tracking-widest font-semibold flex items-center gap-1.5" style={{ color: 'var(--cs-success)' }}>
                  <ShieldCheck className="w-4 h-4" />
                  <span>DEFENSE COUNTERMEASURE</span>
                </div>
                <p className="text-sm leading-relaxed font-medium" style={{ color: 'var(--cs-text-primary)' }}>
                  {currentStage.countermeasure}
                </p>

                <div className="pt-2 flex items-center justify-between" style={{ borderTop: '1px solid var(--cs-border)' }}>
                  <span className="text-xs font-mono" style={{ color: 'var(--cs-text-muted)' }}>
                    {activeStageIndex < currentAttack.stages.length - 1
                      ? `Step ${activeStageIndex + 1} of ${currentAttack.stages.length}`
                      : 'Drill Completed'}
                  </span>
                  {activeStageIndex < currentAttack.stages.length - 1 ? (
                    <button
                      onClick={() => handleSelectStage(activeStageIndex + 1)}
                      className="btn-tactile btn-primary px-4 py-2 text-xs font-mono font-semibold"
                    >
                      <span>Next Stage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSelectStage(0)}
                      className="btn-tactile btn-secondary px-4 py-2 text-xs font-mono font-semibold"
                    >
                      <RefreshCw className="w-3.5 h-3.5" style={{ color: 'var(--cs-success)' }} />
                      <span>Restart Drill</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Technical Metadata */}
              <div className="p-4 rounded-lg border space-y-2 text-xs font-mono" style={{ background: 'var(--cs-surface-card)', borderColor: 'var(--cs-border)', color: 'var(--cs-text-muted)' }}>
                <div className="flex justify-between">
                  <span>Adversary Tactic:</span>
                  <span className="font-medium" style={{ color: 'var(--cs-text-primary)' }}>{currentStage.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>MITRE Technique:</span>
                  <span className="font-medium" style={{ color: 'var(--cs-primary)' }}>T1566.002</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
