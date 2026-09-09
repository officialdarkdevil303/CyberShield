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
      case 'MailWarning': return <MailWarning className="w-6 h-6 text-sec-red" />;
      case 'Bug': return <Bug className="w-6 h-6 text-sec-red" />;
      case 'Lock': return <Lock className="w-6 h-6 text-sec-red" />;
      case 'Database': return <Database className="w-6 h-6 text-sec-amber" />;
      case 'ServerCrash': return <ServerCrash className="w-6 h-6 text-sec-amber" />;
      case 'Radio': return <Radio className="w-6 h-6 text-sec-amber" />;
      case 'Key': return <Key className="w-6 h-6 text-sec-amber" />;
      case 'Users': return <Users className="w-6 h-6 text-sec-amber" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-sec-red" />;
      case 'Eye': return <Eye className="w-6 h-6 text-sec-amber" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-sec-blue" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-sec-amber" />;
      default: return <ShieldAlert className="w-6 h-6 text-sec-blue" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div
        className="relative w-full max-w-3xl bg-cyber-card border border-cyber-border rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyber-border bg-cyber-surface">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyber-card border border-cyber-border flex items-center justify-center shadow-xs">
              {renderIcon(attack.icon)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20">
                  {attack.category}
                </span>
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    attack.riskLevel === 'CRITICAL'
                      ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                      : attack.riskLevel === 'HIGH'
                      ? 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                      : 'bg-sec-blue/10 text-sec-blue border border-sec-blue/20'
                  }`}
                >
                  RISK: {attack.riskLevel}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-extrabold text-cyber-light mt-0.5">
                {attack.name}
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('pop');
              onClose();
            }}
            className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-cyber-dim hover:text-cyber-light hover:border-cyber-border/80 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-5 text-sm text-cyber-light leading-relaxed font-sans">
          {/* Overview */}
          <div>
            <h4 className="text-xs font-mono text-sec-blue font-bold uppercase tracking-wider mb-2">
              Overview & Threat Context
            </h4>
            <p className="bg-cyber-surface p-4 rounded-lg border border-cyber-border text-cyber-muted text-xs sm:text-sm">
              {attack.detailedExplanation}
            </p>
          </div>

          {/* How It Operates */}
          <div>
            <h4 className="text-xs font-mono text-sec-blue font-bold uppercase tracking-wider mb-2">
              Threat Mechanics (How Attackers Operate)
            </h4>
            <div className="space-y-2">
              {attack.howItWorks.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-cyber-surface border border-cyber-border"
                >
                  <span className="w-5 h-5 rounded-full bg-sec-blue/10 text-sec-blue border border-sec-blue/20 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-cyber-muted text-xs sm:text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Targets & Real World Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border">
              <div className="flex items-center gap-1.5 text-xs font-mono text-sec-amber font-bold uppercase mb-1.5">
                <Target className="w-4 h-4" /> Common Targets
              </div>
              <ul className="space-y-1 text-xs text-cyber-muted">
                {attack.commonTargets.map((target, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sec-amber" />
                    {target}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border">
              <div className="flex items-center gap-1.5 text-xs font-mono text-sec-red font-bold uppercase mb-1.5">
                <AlertTriangle className="w-4 h-4" /> Real-World Impact
              </div>
              <p className="text-xs text-cyber-muted leading-relaxed">
                {attack.realWorldImpact}
              </p>
            </div>
          </div>

          {/* Red Flag Indicators */}
          <div>
            <h4 className="text-xs font-mono text-sec-amber font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Eye className="w-4 h-4" /> Warning Signs & Indicators of Compromise (IoC)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {attack.indicators.map((ind, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-sec-amber/10 border border-sec-amber/20 text-xs text-sec-amber flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sec-amber mt-1 shrink-0" />
                  <span>{ind}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Defense & Prevention Checklist */}
          <div className="p-4 sm:p-5 rounded-lg bg-sec-green/10 border border-sec-green/20">
            <div className="flex items-center gap-1.5 text-xs font-mono text-sec-green font-bold uppercase tracking-wider mb-2.5">
              <ShieldCheck className="w-4 h-4" /> Defense & Prevention Checklist
            </div>
            <div className="space-y-1.5">
              {attack.preventionChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-cyber-light">
                  <CheckCircle2 className="w-4 h-4 text-sec-green shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-cyber-surface border-t border-cyber-border flex items-center justify-between">
          <span className="text-xs font-mono text-cyber-dim">
            Defensive Educational Intelligence &bull; CyberShield
          </span>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-sec-blue text-white font-bold text-xs font-mono hover:bg-blue-600 transition-colors cursor-pointer shadow-xs"
          >
            Close Intelligence Sheet
          </button>
        </div>
      </div>
    </div>
  );
};

