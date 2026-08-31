import React, { useEffect } from 'react';
import { X, ShieldCheck, AlertTriangle, Target, CheckCircle2, Eye, ShieldAlert, Cpu, Lock, MailWarning, Bug, Database, ServerCrash, Radio, Key, Users, Code2 } from 'lucide-react';
import { AttackDetail } from '../../data/attacksData';
import { playSound } from '../../utils/audio';

interface AttackModalProps {
  attack: AttackDetail | null;
  onClose: () => void;
}

export const AttackModal: React.FC<AttackModalProps> = ({ attack, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!attack) return null;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'MailWarning': return <MailWarning className="w-7 h-7 text-rose-400" />;
      case 'Bug': return <Bug className="w-7 h-7 text-rose-400" />;
      case 'Lock': return <Lock className="w-7 h-7 text-rose-400" />;
      case 'Database': return <Database className="w-7 h-7 text-amber-400" />;
      case 'ServerCrash': return <ServerCrash className="w-7 h-7 text-amber-400" />;
      case 'Radio': return <Radio className="w-7 h-7 text-amber-400" />;
      case 'Key': return <Key className="w-7 h-7 text-amber-400" />;
      case 'Users': return <Users className="w-7 h-7 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-7 h-7 text-rose-400" />;
      case 'Eye': return <Eye className="w-7 h-7 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-7 h-7 text-cyan-400" />;
      case 'Code2': return <Code2 className="w-7 h-7 text-amber-400" />;
      default: return <ShieldAlert className="w-7 h-7 text-cyan-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cyber-void/85 backdrop-blur-xl animate-fadeIn">
      <div
        className="relative w-full max-w-3xl bg-cyber-navy/95 border border-cyan-500/50 rounded-2xl shadow-2xl glass-panel overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-cyber-dark/80">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-cyan-500/30 flex items-center justify-center shadow-md">
              {renderIcon(attack.icon)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {attack.category}
                </span>
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    attack.riskLevel === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : attack.riskLevel === 'HIGH'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  }`}
                >
                  RISK: {attack.riskLevel}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mt-0.5">
                {attack.name}
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('pop');
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-400 hover:text-white hover:border-cyan-400 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          {/* Overview */}
          <div>
            <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2">
              Overview & Threat Context
            </h4>
            <p className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-slate-200">
              {attack.detailedExplanation}
            </p>
          </div>

          {/* How It Operates */}
          <div>
            <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2.5">
              Threat Mechanics (How Attackers Operate)
            </h4>
            <div className="space-y-2">
              {attack.howItWorks.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-cyber-slate/30 border border-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-slate-300 text-xs sm:text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Targets & Real World Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase mb-2">
                <Target className="w-4 h-4" /> Common Targets
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {attack.commonTargets.map((target, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {target}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-rose-400 font-bold uppercase mb-2">
                <AlertTriangle className="w-4 h-4" /> Real-World Impact
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {attack.realWorldImpact}
              </p>
            </div>
          </div>

          {/* Red Flag Indicators */}
          <div>
            <h4 className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Eye className="w-4 h-4" /> Warning Signs & Indicators of Compromise (IoC)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {attack.indicators.map((ind, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1 shrink-0" />
                  <span>{ind}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Defense & Prevention Checklist */}
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" /> Defense & Prevention Checklist
            </div>
            <div className="space-y-2">
              {attack.preventionChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-cyber-dark/90 border-t border-cyan-500/20 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500">
            Defensive Educational Intelligence &bull; CyberShield
          </span>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs font-mono hover:bg-cyan-400 transition-colors"
          >
            Close Intelligence Sheet
          </button>
        </div>
      </div>
    </div>
  );
};
