import React from 'react';
import { BookOpen, Search, ShieldCheck, Target } from 'lucide-react';
import { CREATOR_PROFILE } from '../../../data/creatorProfile';

export const MissionCards: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'educate':
        return BookOpen;
      case 'analyze':
        return Search;
      case 'protect':
      default:
        return ShieldCheck;
    }
  };

  const getColorClasses = (color: 'cyan' | 'purple' | 'emerald') => {
    switch (color) {
      case 'cyan':
        return 'border-cyan-500/40 bg-cyan-950/20 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.15)]';
      case 'purple':
        return 'border-purple-500/40 bg-purple-950/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]';
      case 'emerald':
      default:
        return 'border-emerald-500/40 bg-emerald-950/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
          CORE GUIDING PHILOSOPHY
        </span>
        <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white">
          OUR THREE PILLARS
        </h4>
        <p className="text-xs text-slate-400 font-sans max-w-xl mx-auto">
          "Make cybersecurity easier to understand, easier to practice, and easier to access."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CREATOR_PROFILE.missionPillars.map((pillar) => {
          const Icon = getIcon(pillar.id);
          const colorClass = getColorClasses(pillar.color);

          return (
            <div
              key={pillar.id}
              className={`p-5 rounded-2xl border transition-all hover:scale-[1.02] flex flex-col justify-between space-y-3 glass-panel ${colorClass}`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-black/40 border border-current">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-black/40 border border-current">
                  PILLAR {pillar.id.toUpperCase()}
                </span>
              </div>

              <div>
                <h5 className="text-lg font-display font-bold text-white tracking-wide">
                  {pillar.title}
                </h5>
                <div className="text-xs font-mono font-semibold text-slate-300 mt-0.5">
                  {pillar.tagline}
                </div>
                <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Active Objective</span>
                <Target className="w-3 h-3" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
