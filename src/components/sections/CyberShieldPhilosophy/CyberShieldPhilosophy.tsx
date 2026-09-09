import React from 'react';
import { Brain, CheckCircle2, ShieldCheck, Globe, Trophy, Database, ArrowRight, Sparkles } from 'lucide-react';
import { GlowingShield } from '../../common/GlowingShield';
import { playSound } from '../../../utils/audio';

export const CyberShieldPhilosophy: React.FC = () => {
  const handleScroll = (href: string) => {
    playSound('click');
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const principles = [
    {
      step: '01',
      title: 'THINK',
      tagline: 'Question unexpected requests.',
      description: 'Pause whenever a communication demands urgent action, offers unrealistic rewards, or invokes fear.',
      icon: Brain,
      color: 'border-blue-500/40 text-blue-400 bg-blue-950/20'
    },
    {
      step: '02',
      title: 'VERIFY',
      tagline: 'Check before trusting.',
      description: 'Independently inspect domain URLs, verify senders via secondary voice channels, and never share OTPs.',
      icon: CheckCircle2,
      color: 'border-purple-500/40 text-purple-400 bg-purple-950/20'
    },
    {
      step: '03',
      title: 'PROTECT',
      tagline: 'Secure what matters.',
      description: 'Enforce hardware MFA, use a password manager for unique passphrases, and maintain offline immutable backups.',
      icon: ShieldCheck,
      color: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/20'
    }
  ];

  return (
    <section id="philosophy" className="relative py-24 bg-gradient-to-b from-cyber-void via-cyber-dark to-cyber-void border-t border-blue-500/20 overflow-hidden">
      {/* Background Glowing Shield */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 transform scale-125">
        <GlowingShield size="hero" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Core Statement Banner */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-bold tracking-wider">CYBERSHIELD PHILOSOPHY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            "SECURITY IS NOT A PRODUCT.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500">
              IT'S A HABIT."
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            The most sophisticated enterprise firewalls cannot stop a user from typing credentials into a cloned form. Real digital defense begins with daily cognitive habits.
          </p>
        </div>

        {/* 3 Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((p) => {
            const Icon = p.icon;

            return (
              <div
                key={p.step}
                className={`p-6 rounded-2xl border transition-all hover:scale-[1.02] flex flex-col justify-between space-y-4 glass-panel ${p.color}`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-black/40 border border-current">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-extrabold tracking-widest text-slate-400">
                    PRINCIPLE {p.step}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">
                    {p.title}
                  </h3>
                  <div className="text-xs font-mono font-semibold text-slate-300">
                    {p.tagline}
                  </div>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1">
                    {p.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-slate-500">
                  Continuous Practice
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Shield Moment Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-cyber-navy/95 border border-blue-500/40 glass-panel shadow-2xl text-center space-y-6 max-w-4xl mx-auto">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-blue-500 via-blue-600 to-purple-600 p-0.5 shadow-neon-blue flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-10 h-10 animate-pulse" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              THE INTERNET IS FULL OF SIGNALS.
            </h3>
            <p className="text-base sm:text-xl font-display font-bold text-blue-300">
              LEARN TO RECOGNIZE THE DANGER.
            </p>
          </div>

          {/* 3 Prominent Final Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => handleScroll('#threat-analyzer')}
              onMouseEnter={() => playSound('hover')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-slate-950 font-display font-extrabold text-xs shadow-neon-blue hover:shadow-neon-blue-lg transition-all flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-slate-950" />
              <span>SCAN SOMETHING (URL/MSG)</span>
            </button>

            <button
              onClick={() => handleScroll('#cyber-escape')}
              onMouseEnter={() => playSound('hover')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-extrabold text-xs border border-slate-700 hover:border-blue-400 transition-all flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span>START A CHALLENGE (ESCAPE ROOM)</span>
            </button>

            <button
              onClick={() => handleScroll('#threat-database')}
              onMouseEnter={() => playSound('hover')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-extrabold text-xs border border-slate-700 hover:border-purple-400 transition-all flex items-center gap-2"
            >
              <Database className="w-4 h-4 text-purple-400" />
              <span>EXPLORE THREAT ENCYCLOPEDIA</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
