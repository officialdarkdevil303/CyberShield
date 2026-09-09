import React, { useState } from 'react';
import { AlertOctagon, ShieldAlert, Sparkles, Brain, Lightbulb, RefreshCw, Eye } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { RED_FLAG_ITEMS, RedFlagItem } from '../../../data/redFlagWallData';
import { playSound } from '../../../utils/audio';

export const RedFlagWall: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    playSound('pop');
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getBadgeClass = (badge: RedFlagItem['dangerBadge']) => {
    switch (badge) {
      case 'CRITICAL WARNING':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'CREDENTIAL THEFT':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'FINANCIAL TRAP':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'HIGH DECEPTION':
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
    }
  };

  return (
    <section id="red-flags" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-rose-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="DECEPTION RADAR"
          title="RED FLAGS YOU SHOULD NEVER IGNORE"
          subtitle="Deceptive phrases engineered to manipulate your emotions and bypass caution. Click any card to decode the psychological trap behind it."
          glowColor="rose"
        />

        {/* 6 Visual Warning Flip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RED_FLAG_ITEMS.map((item) => {
            const isFlipped = !!flippedCards[item.id];

            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                onMouseEnter={() => playSound('hover')}
                className={`rounded-2xl border transition-all duration-500 p-6 flex flex-col justify-between cursor-pointer glass-panel min-h-[300px] select-none group ${
                  isFlipped
                    ? 'bg-rose-950/40 border-rose-500/60 shadow-neon-rose scale-[1.02]'
                    : 'bg-cyber-navy/90 border-slate-700/80 hover:border-rose-500/50 hover:scale-[1.01]'
                }`}
              >
                {/* Front Side: Suspicious Phrasing */}
                {!isFlipped ? (
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${getBadgeClass(item.dangerBadge)}`}>
                        {item.dangerBadge}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                        <Eye className="w-3 h-3" /> Click to decode
                      </span>
                    </div>

                    <div className="space-y-2 py-2">
                      <div className="text-lg sm:text-xl font-display font-extrabold text-white leading-snug group-hover:text-rose-300 transition-colors">
                        {item.phrase}
                      </div>
                      <div className="text-xs font-mono text-slate-400">
                        Attack Angle: <strong className="text-slate-300">{item.category}</strong>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-rose-400 font-bold">
                      <span>DECODE SOCIAL ENGINEERING</span>
                      <span className="text-slate-500 group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                  </div>
                ) : (
                  /* Back Side: Psychological Reveal & Defense */
                  <div className="flex flex-col justify-between h-full space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
                      <span className="text-[10px] font-mono font-bold text-rose-400 uppercase flex items-center gap-1">
                        <Brain className="w-3.5 h-3.5" /> PSYCHOLOGICAL TRIGGER
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {item.psychologicalTrigger}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <p className="text-slate-200 font-sans leading-relaxed">
                        <strong className="text-white block mb-0.5">Why This is Dangerous:</strong>
                        {item.whyItIsARedFlag}
                      </p>

                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-slate-300 font-sans">
                        <strong className="text-cyan-300 font-mono block">Attacker Goal:</strong>
                        {item.behindTheScenes}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-[11px] font-mono text-emerald-300">
                      <span>✓ {item.safeResponseRule}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
