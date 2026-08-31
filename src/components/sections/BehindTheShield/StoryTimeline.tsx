import React from 'react';
import { Sparkles, BookOpen, ShieldAlert, Code, HeartHandshake, ArrowDown } from 'lucide-react';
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
    <div className="rounded-2xl bg-cyber-navy/90 border border-purple-500/30 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
        <div>
          <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest block">
            GENESIS & MOTIVATION
          </span>
          <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            WHY I BUILT CYBERSHIELD
          </h4>
        </div>
        <span className="text-xs font-mono text-slate-400 hidden sm:inline">The Journey</span>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-6 border-l-2 border-cyan-500/30">
        {CREATOR_PROFILE.storyTimeline.map((item, idx) => {
          const Icon = getIcon(item.icon);

          return (
            <div key={idx} className="relative group">
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.4)] group-hover:scale-110 group-hover:border-purple-400 transition-all">
                <span className="text-[9px] font-mono font-bold">{item.phase}</span>
              </div>

              {/* Story Content Card */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-1">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-cyan-400 group-hover:text-purple-400 transition-colors" />
                  <h5 className="text-sm font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h5>
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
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
