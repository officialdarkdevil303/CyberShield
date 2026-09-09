import React from 'react';
import { Globe, MessageSquareText, BrainCircuit, ShieldCheck, ArrowRight, Sparkles, Activity } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

export const DigitalDefenseCenter: React.FC = () => {
  const hubs = [
    {
      id: 'check-link',
      title: 'CHECK A LINK',
      tagline: 'Scan suspicious website URLs',
      desc: 'Inspect any link for typosquatting, deceptive subdomains, raw IP hosts, unencrypted HTTP protocols, and known phishing triggers.',
      href: '#threat-analyzer',
      icon: Globe,
      color: 'cyan',
      borderGlow: 'hover:border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.15)]',
      badge: 'URL HEURISTICS'
    },
    {
      id: 'check-msg',
      title: 'CHECK A MESSAGE',
      tagline: 'Analyze SMS, email & DM text',
      desc: 'Evaluate messages for artificial urgency, panic triggers, financial reward baits, and OTP / credential harvesting traps.',
      href: '#threat-analyzer',
      icon: MessageSquareText,
      color: 'purple',
      borderGlow: 'hover:border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.15)]',
      badge: 'NLP DECEPTION'
    },
    {
      id: 'test-yourself',
      title: 'TEST YOURSELF',
      tagline: 'Spot attacks & run simulations',
      desc: 'Put your instincts to the test with real-world fictional phishing scenarios, decision drills, and attack progression simulations.',
      href: '#spot-the-attack',
      icon: BrainCircuit,
      color: 'amber',
      borderGlow: 'hover:border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.15)]',
      badge: 'GAMIFIED LAB'
    },
    {
      id: 'improve-sec',
      title: 'IMPROVE YOUR SECURITY',
      tagline: 'Audit your cyber readiness profile',
      desc: 'Take our 6-dimension digital defense audit to generate your personalized Cyber Profile with actionable habit upgrades.',
      href: '#cyber-readiness',
      icon: ShieldCheck,
      color: 'emerald',
      borderGlow: 'hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.15)]',
      badge: 'SECURITY AUDIT'
    }
  ];

  const handleHubClick = (href: string) => {
    playSound('click');
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="command-center" className="relative py-20 bg-cyber-dark/80 cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="COMMAND HUB"
          title="YOUR DIGITAL DEFENSE CENTER"
          subtitle="Navigate CyberShield's core threat intelligence and defense suites. Scan, simulate, test, and elevate your personal digital security posture."
          glowColor="cyan"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hubs.map((hub) => {
            const Icon = hub.icon;

            return (
              <a
                key={hub.id}
                href={hub.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleHubClick(hub.href);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`p-6 rounded-2xl bg-cyber-navy/90 border border-slate-700/80 transition-all hover:scale-[1.03] flex flex-col justify-between space-y-4 glass-panel group ${hub.borderGlow}`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white group-hover:text-cyan-300 transition-colors shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-slate-700 text-slate-300 uppercase tracking-wider">
                    {hub.badge}
                  </span>
                </div>

                <div className="space-y-1.5 flex-1">
                  <h4 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {hub.title}
                  </h4>
                  <div className="text-xs font-mono font-semibold text-slate-400">
                    {hub.tagline}
                  </div>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1">
                    {hub.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-cyan-400 group-hover:text-cyan-300">
                  <span>Launch Tool</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
