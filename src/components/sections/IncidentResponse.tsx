import React, { useState } from 'react';
import { Unplug, ShieldOff, KeyRound, CheckCircle2, FileSearch, AlertOctagon, RefreshCw, Eye, AlertTriangle, PhoneCall, ShieldAlert, Check } from 'lucide-react';
import { incidentSteps, IncidentStep } from '../../data/incidentSteps';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const IncidentResponse: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Unplug': return <Unplug className="w-6 h-6 text-rose-400" />;
      case 'ShieldOff': return <ShieldOff className="w-6 h-6 text-rose-400" />;
      case 'KeyRound': return <KeyRound className="w-6 h-6 text-amber-400" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-emerald-400" />;
      case 'FileSearch': return <FileSearch className="w-6 h-6 text-blue-400" />;
      case 'AlertOctagon': return <AlertOctagon className="w-6 h-6 text-rose-400" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6 text-blue-400" />;
      case 'Eye': return <Eye className="w-6 h-6 text-purple-400" />;
      default: return <AlertTriangle className="w-6 h-6 text-amber-400" />;
    }
  };

  const activeStep = incidentSteps[activeStepIndex];

  return (
    <section id="incident" className="relative py-24 bg-cyber-void border-t border-rose-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Emergency Containment"
          title="INCIDENT RESPONSE PLAYBOOK"
          subtitle="If you suspect a malware infection, hacked account, or unauthorized access, take immediate calm action following this 8-step containment and recovery protocol."
          glowColor="rose"
        />

        {/* Emergency Hotline Alert Box */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-rose-950/30 border border-rose-500/40 glass-panel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Under Active Attack or Major Financial Fraud?
              </h4>
              <p className="text-xs text-rose-200/80">
                Immediately report financial scams to your bank's fraud line and file official complaints with national authorities (IC3.gov, CERT-In, or your local cybercrime division).
              </p>
            </div>
          </div>

          <a
            href="https://www.ic3.gov"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold whitespace-nowrap shadow-neon-rose self-end sm:self-center"
          >
            REPORT TO IC3.GOV
          </a>
        </div>

        {/* 8-Step Timeline Horizontal / Grid Nav */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
          {incidentSteps.map((step, idx) => {
            const isSelected = activeStepIndex === idx;
            return (
              <button
                key={step.stepNumber}
                onClick={() => {
                  playSound('click');
                  setActiveStepIndex(idx);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-rose-950/40 border-rose-400 shadow-neon-rose scale-105'
                    : 'bg-cyber-navy/60 border-slate-700/60 hover:border-rose-500/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    0{step.stepNumber}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 uppercase truncate">
                    {step.phase}
                  </span>
                </div>

                <div className="text-xs font-bold text-slate-200 line-clamp-1 font-display">
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Timeline Step Deep-Dive Card */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-rose-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-950/60 border border-rose-500/40 flex items-center justify-center shrink-0">
                {getStepIcon(activeStep.icon)}
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                  PHASE: {activeStep.phase} &bull; STEP 0{activeStep.stepNumber} OF 08
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                  {activeStep.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Step Summary */}
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {activeStep.summary}
          </p>

          {/* Actionable Steps List */}
          <div>
            <h4 className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Immediate Action Directives:
            </h4>
            <div className="space-y-2.5">
              {activeStep.actions.map((act, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-cyber-slate/30 border border-slate-800 text-xs sm:text-sm text-slate-200"
                >
                  <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Critical Warning Note if present */}
          {activeStep.warningNote && (
            <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span><strong>Crucial Caution: </strong>{activeStep.warningNote}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
