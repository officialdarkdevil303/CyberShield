import React, { useState } from 'react';
import { 
  AlertCircle, Key, Users, FileWarning, ShieldAlert, Smartphone, 
  ExternalLink, CheckCircle2, ArrowRight, LifeBuoy, Sparkles 
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { EMERGENCY_RUNBOOKS, EmergencyRunbook } from '../../../data/emergencyResponseData';
import { playSound } from '../../../utils/audio';

export const EmergencyResponse: React.FC = () => {
  const [selectedRunbookId, setSelectedRunbookId] = useState<string>('em-1');
  const activeRunbook: EmergencyRunbook = EMERGENCY_RUNBOOKS.find(r => r.id === selectedRunbookId) || EMERGENCY_RUNBOOKS[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Key':
        return Key;
      case 'Users':
        return Users;
      case 'FileWarning':
        return FileWarning;
      case 'ShieldAlert':
        return ShieldAlert;
      case 'Smartphone':
        return Smartphone;
      case 'ExternalLink':
      default:
        return ExternalLink;
    }
  };

  const handleSelect = (id: string) => {
    playSound('pop');
    setSelectedRunbookId(id);
  };

  return (
    <section id="emergency-response" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-rose-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="ACTIONABLE CRISIS PROTOCOLS"
          title="IF THIS HAPPENS, DO THIS."
          subtitle="Immediate, practical emergency defense runbooks for common digital security accidents. No jargon—just clear, step-by-step triage actions."
          glowColor="rose"
        />

        {/* 6 Situation Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {EMERGENCY_RUNBOOKS.map((runbook) => {
            const isSelected = runbook.id === selectedRunbookId;
            const Icon = getIcon(runbook.iconName);

            return (
              <button
                key={runbook.id}
                onClick={() => handleSelect(runbook.id)}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                  isSelected
                    ? 'bg-rose-950/40 border-rose-400 text-white shadow-neon-rose scale-[1.02]'
                    : 'bg-cyber-navy/80 border-slate-800 text-slate-300 hover:border-rose-500/30'
                }`}
              >
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-rose-400 shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">
                    {runbook.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-display font-bold text-white leading-snug mt-0.5">
                    "{runbook.situation}"
                  </h4>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Emergency Runbook Detail Dossier */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-rose-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-500/20 pb-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">
                EMERGENCY SITUATION RESPONSE
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                "{activeRunbook.situation}"
              </h3>
            </div>

            <div className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono font-extrabold text-xs tracking-wider shrink-0 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>DON'T PANIC</span>
            </div>
          </div>

          {/* Don't Panic Summary Box */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            <strong className="text-blue-300 font-mono block mb-1">Reality Check: </strong>
            {activeRunbook.dontPanicSummary}
          </div>

          {/* 3 Step Action Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* First Step */}
            <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-500/40 space-y-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-extrabold text-rose-400 uppercase tracking-widest block">
                  STEP 01: FIRST STEP (IMMEDIATE)
                </span>
                <h4 className="text-sm font-display font-bold text-white">
                  {activeRunbook.firstStep.action}
                </h4>
                <p className="text-slate-300 font-sans leading-relaxed pt-1">
                  {activeRunbook.firstStep.details}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-rose-300">⚡ Execute within 60 seconds</div>
            </div>

            {/* Next Step */}
            <div className="p-5 rounded-xl bg-blue-950/20 border border-blue-500/40 space-y-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-extrabold text-blue-400 uppercase tracking-widest block">
                  STEP 02: NEXT STEP (CONTAINMENT)
                </span>
                <h4 className="text-sm font-display font-bold text-white">
                  {activeRunbook.nextStep.action}
                </h4>
                <p className="text-slate-300 font-sans leading-relaxed pt-1">
                  {activeRunbook.nextStep.details}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-blue-300">🛡️ Enforce session revocation</div>
            </div>

            {/* When to Get Help */}
            <div className="p-5 rounded-xl bg-purple-950/20 border border-purple-500/40 space-y-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-extrabold text-purple-400 uppercase tracking-widest block">
                  STEP 03: WHEN TO GET HELP
                </span>
                <h4 className="text-sm font-display font-bold text-white">
                  {activeRunbook.whenToGetHelp.condition}
                </h4>
                <p className="text-slate-300 font-sans leading-relaxed pt-1">
                  {activeRunbook.whenToGetHelp.action}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-purple-300">📞 Escalation pathway</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
