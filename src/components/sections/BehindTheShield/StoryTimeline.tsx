import React from 'react';
import { Sparkles, BookOpen, ShieldAlert, Code, HeartHandshake } from 'lucide-react';
import { CREATOR_PROFILE } from '../../../data/creatorProfile';

export const StoryTimeline: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return Sparkles;
      case 'BookOpen':
        return BookOpen;
      case 'ShieldAlert':
        return ShieldAlert;
      case 'Code':
        return Code;
      case 'HeartHandshake':
      default:
        return HeartHandshake;
    }
  };

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-5 shadow-sec-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-4">
        <div>
          <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest block">
            GENESIS & MOTIVATION
          </span>
          <h4 className="text-lg sm:text-xl font-display font-extrabold text-cyber-light">
            WHY I BUILT CYBERSHIELD
          </h4>
        </div>
        <span className="text-xs font-mono text-cyber-dim hidden sm:inline">The Journey</span>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-4 border-l border-cyber-border">
        {CREATOR_PROFILE.storyTimeline.map((item, idx) => {
          const Icon = getIcon(item.icon);

          return (
            <div key={idx} className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-cyber-surface border border-cyber-border flex items-center justify-center text-sec-blue shadow-xs group-hover:border-sec-blue transition-all">
                <span className="text-[9px] font-mono font-bold">{item.phase}</span>
              </div>

              {/* Story Content Card */}
              <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-border/80 transition-all space-y-1">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-sec-blue transition-colors" />
                  <h5 className="text-xs sm:text-sm font-display font-bold text-cyber-light transition-colors">
                    {item.title}
                  </h5>
                </div>
                <p className="text-xs text-cyber-muted font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

