import React from 'react';
import { ShieldCheck, Lock, EyeOff, Trash2, Cpu, FileCheck } from 'lucide-react';

export const PrivacyNoticeCard: React.FC = () => {
  const privacyPillars = [
    {
      icon: EyeOff,
      title: 'In-Memory Client Processing',
      desc: 'All message heuristic scans run in your browser. Raw message text is never sent to external surveillance databases or permanent servers.'
    },
    {
      icon: Lock,
      title: 'Zero Credential Policy',
      desc: 'CyberShield will NEVER ask you for real passwords, bank OTP codes, PINs, or private keys. Do not submit sensitive personal identifiers.'
    },
    {
      icon: FileCheck,
      title: 'Isolated URL Inspection',
      desc: 'Links are analyzed through non-destructive syntax and reputational heuristics without executing untrusted scripts on your device.'
    },
    {
      icon: Trash2,
      title: 'Instant History Erasure',
      desc: 'Recent analysis logs exist solely in your browser localStorage. You have complete autonomy to clear your history at any time.'
    }
  ];

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 shadow-sec-card space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-sec-green" />
          <h4 className="text-sm sm:text-base font-display font-extrabold text-cyber-light">
            YOUR DATA, YOUR CONTROL
          </h4>
        </div>
        <span className="text-xs font-mono text-sec-green flex items-center gap-1.5 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-sec-green" />
          Privacy-First Architecture
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {privacyPillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div key={idx} className="p-4 rounded-lg bg-cyber-surface border border-cyber-border space-y-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-sec-blue/10 border border-sec-blue/20 text-sec-blue">
                  <Icon className="w-4 h-4" />
                </div>
                <h5 className="text-xs font-display font-bold text-cyber-light">
                  {p.title}
                </h5>
              </div>
              <p className="text-xs text-cyber-muted font-sans leading-relaxed">
                {p.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

