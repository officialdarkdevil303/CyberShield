import React, { useState } from 'react';
import { KeyRound, ShieldCheck, RefreshCw, MailCheck, Wifi, HardDrive, Cpu, UserCheck, GraduationCap, CheckCircle, ExternalLink, Wrench, Shield } from 'lucide-react';
import { preventionPillars, PreventionPillar } from '../../data/preventionData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const PreventionCenter: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('passwords');

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'KeyRound': return <KeyRound className="w-6 h-6 text-cyan-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6 text-blue-400" />;
      case 'MailCheck': return <MailCheck className="w-6 h-6 text-purple-400" />;
      case 'Wifi': return <Wifi className="w-6 h-6 text-cyan-400" />;
      case 'HardDrive': return <HardDrive className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-blue-400" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-purple-400" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-cyan-400" />;
      default: return <Shield className="w-6 h-6 text-emerald-400" />;
    }
  };

  const activePillar = preventionPillars.find((p) => p.id === selectedPillarId) || preventionPillars[0];

  return (
    <section id="prevention" className="relative py-24 bg-cyber-dark/70 border-y border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Defense Architecture"
          title="DEFENSE STARTS WITH YOU"
          subtitle="The majority of cyber incidents can be entirely prevented through disciplined digital hygiene. Master the 9 core pillars of modern cybersecurity defense."
          glowColor="emerald"
        />

        {/* 9 Pillars Grid + Focus Inspector Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 9 Interactive Pillar Buttons */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-2">
              9 CORE DEFENSE PILLARS
            </div>

            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {preventionPillars.map((pillar) => {
                const isSelected = selectedPillarId === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => {
                      playSound('click');
                      setSelectedPillarId(pillar.id);
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 border flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-neon-emerald scale-[1.01]'
                        : 'bg-cyber-navy/50 border-slate-700/60 text-slate-300 hover:border-emerald-500/40 hover:bg-cyber-navy/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                        {getPillarIcon(pillar.icon)}
                      </div>
                      <div>
                        <div className="text-sm font-display font-bold text-white">
                          {pillar.title}
                        </div>
                        <div className="text-xs text-slate-400">
                          {pillar.subtitle}
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-emerald-500/30 shrink-0 hidden sm:block">
                      {pillar.impactScore}% DEFENSE
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Deep-Dive Defense Playbook & Tool Recommendations */}
          <div className="lg:col-span-7 rounded-2xl bg-cyber-navy/90 border border-emerald-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
            {/* Header of Active Pillar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center shadow-neon-emerald shrink-0">
                  {getPillarIcon(activePillar.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {activePillar.tag}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Impact: {activePillar.impactScore}/100
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                    {activePillar.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              {activePillar.description}
            </p>

            {/* Actionable Defense Checklist */}
            <div>
              <h4 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> Actionable Defense Checklist
              </h4>
              <div className="space-y-2.5">
                {activePillar.practicalTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-cyber-slate/30 border border-slate-800 text-xs sm:text-sm text-slate-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Industry Tools */}
            <div className="pt-2 border-t border-slate-800">
              <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Wrench className="w-4 h-4" /> Recommended Defense Tools & Standards
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activePillar.recommendedTools.map((tool, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">{tool.name}</span>
                        <span
                          className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                            tool.free
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {tool.free ? 'FREE / OPEN' : 'PRO / ENT'}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">{tool.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
