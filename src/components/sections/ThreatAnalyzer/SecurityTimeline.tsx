import React from 'react';
import { ArrowRight, CheckCircle2, FileText, Cpu, AlertTriangle, ShieldCheck } from 'lucide-react';

interface SecurityTimelineProps {
  currentStep?: number; // 1 to 5, or undefined for completed state
  isComplete?: boolean;
}

export const SecurityTimeline: React.FC<SecurityTimelineProps> = ({
  currentStep = 5,
  isComplete = true
}) => {
  const steps = [
    { number: 1, label: 'INPUT', desc: 'Syntax & Lexical Ingestion', icon: FileText },
    { number: 2, label: 'SIGNAL DETECTION', desc: 'Protocol, Host & Patterns', icon: Cpu },
    { number: 3, label: 'RISK ANALYSIS', desc: 'Heuristic Weight Evaluation', icon: AlertTriangle },
    { number: 4, label: 'THREAT CLASSIFY', desc: 'Intent & Vector Mapping', icon: CheckCircle2 },
    { number: 5, label: 'FINAL VERDICT', desc: 'Confidence & Action Advisory', icon: ShieldCheck },
  ];

  return (
    <div className="w-full rounded-xl bg-slate-950/70 border border-slate-800/90 p-4 font-mono">
      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
        <span className="text-blue-400 font-bold uppercase tracking-wider">
          Security Analysis Timeline
        </span>
        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Zero-Trust Inspection Complete
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 relative">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isActive = idx + 1 <= currentStep;
          const isCurrent = idx + 1 === currentStep;

          return (
            <div
              key={s.number}
              className={`p-2.5 rounded-lg border transition-all flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2 relative ${
                isActive
                  ? 'bg-blue-950/30 border-blue-500/30 text-white'
                  : 'bg-slate-900/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    isActive
                      ? 'bg-blue-500 text-slate-950 shadow-[0_0_8px_rgba(56,189,248,0.5)]'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {s.number}
                </span>
                <span className="text-xs font-bold font-display">{s.label}</span>
              </div>

              <div className="text-[10px] text-slate-400 hidden sm:block">
                {s.desc}
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-blue-500/40 pointer-events-none">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
