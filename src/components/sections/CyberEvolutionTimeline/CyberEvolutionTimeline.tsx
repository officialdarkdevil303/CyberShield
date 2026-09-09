import React, { useState } from 'react';
import { History, Disc, Globe, Smartphone, Cloud, Cpu, ArrowRight, ArrowLeft } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { EVOLUTION_TIMELINE, TimelineMilestone } from '../../../data/evolutionTimelineData';
import { playSound } from '../../../utils/audio';

export const CyberEvolutionTimeline: React.FC = () => {
  const [activeEraIdx, setActiveEraIdx] = useState<number>(0);
  const activeMilestone: TimelineMilestone = EVOLUTION_TIMELINE[activeEraIdx];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Disc':
        return Disc;
      case 'Globe':
        return Globe;
      case 'Smartphone':
        return Smartphone;
      case 'Cloud':
        return Cloud;
      case 'Cpu':
      default:
        return Cpu;
    }
  };

  const handleSelect = (idx: number) => {
    playSound('pop');
    setActiveEraIdx(idx);
  };

  return (
    <section id="cyber-evolution" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="HISTORICAL CHRONOLOGY"
          title="HOW CYBERSECURITY EVOLVED"
          subtitle="From the first floppy-disk boot viruses to modern AI-assisted synthetic phishing attacks. Trace the cat-and-mouse evolution of cyber warfare and defense."
          glowColor="purple"
        />

        {/* Horizontal Era Navigation Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800">
          {EVOLUTION_TIMELINE.map((m, idx) => {
            const Icon = getIcon(m.iconName);
            const isSelected = activeEraIdx === idx;

            return (
              <button
                key={m.id}
                onClick={() => handleSelect(idx)}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-purple-950/40 border-purple-400 text-white shadow-neon-purple scale-[1.02]'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-purple-400">
                    {m.year}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-purple-400 animate-pulse' : 'text-slate-500'}`} />
                </div>
                <div className="text-xs font-display font-bold text-white truncate">
                  {m.era}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Era Milestone Card */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/20 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block">
                ERA {activeEraIdx + 1} &bull; {activeMilestone.year}
              </span>
              <h3 className="text-2xl font-display font-extrabold text-white mt-0.5">
                {activeMilestone.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelect(activeEraIdx > 0 ? activeEraIdx - 1 : EVOLUTION_TIMELINE.length - 1)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white"
                title="Previous Era"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleSelect((activeEraIdx + 1) % EVOLUTION_TIMELINE.length)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white"
                title="Next Era"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm font-sans">
            <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
              <span className="text-[11px] font-mono text-rose-400 font-bold uppercase tracking-wider block">
                Emerging Threat Vector:
              </span>
              <p className="text-slate-200 leading-relaxed font-sans">
                {activeMilestone.threatEvolution}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-emerald-950/25 border border-emerald-500/30 space-y-2">
              <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                Defensive Innovation Countermeasure:
              </span>
              <p className="text-emerald-200 leading-relaxed font-sans">
                {activeMilestone.defenseEvolution}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
