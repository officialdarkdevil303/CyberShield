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

  return (
    <div className="space-y-6 pt-4">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest">
          CORE GUIDING PHILOSOPHY
        </span>
        <h4 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light">
          OUR THREE PILLARS
        </h4>
        <p className="text-xs text-cyber-muted font-sans max-w-xl mx-auto">
          "Make cybersecurity easier to understand, easier to practice, and accessible to everyone."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CREATOR_PROFILE.missionPillars.map((pillar) => {
          const Icon = getIcon(pillar.id);

          return (
            <div
              key={pillar.id}
              className="p-5 rounded-xl bg-cyber-card border border-cyber-border hover:border-cyber-border/80 transition-all flex flex-col justify-between space-y-3 shadow-sec-card"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-cyber-surface border border-cyber-border text-sec-blue">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-cyber-surface border border-cyber-border text-cyber-dim">
                  PILLAR {pillar.id.toUpperCase()}
                </span>
              </div>

              <div>
                <h5 className="text-base sm:text-lg font-display font-bold text-cyber-light tracking-wide">
                  {pillar.title}
                </h5>
                <div className="text-xs font-mono font-semibold text-cyber-muted mt-0.5">
                  {pillar.tagline}
                </div>
                <p className="text-xs text-cyber-muted font-sans mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-2 border-t border-cyber-border flex items-center justify-between text-[10px] font-mono text-cyber-dim">
                <span>Active Objective</span>
                <Target className="w-3 h-3 text-sec-blue" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

