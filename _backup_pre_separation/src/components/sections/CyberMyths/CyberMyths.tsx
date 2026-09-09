import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Sparkles, Lightbulb, RefreshCw } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { CYBER_MYTHS_DATA, CyberMyth } from '../../../data/cyberMythsData';
import { playSound } from '../../../utils/audio';

export const CyberMyths: React.FC = () => {
  const [revealedCardIds, setRevealedCardIds] = useState<Record<string, 'MYTH' | 'FACT'>>({});

  const handleGuess = (mythId: string, guess: 'MYTH' | 'FACT') => {
    playSound('pop');
    setRevealedCardIds(prev => ({ ...prev, [mythId]: guess }));
  };

  return (
    <section id="myths-facts" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="CYBER TRUTHS & MISCONCEPTIONS"
          title="MYTH OR FACT?"
          subtitle="Test your assumptions about common cybersecurity beliefs. Flip each card to reveal the technical reality and practical defense advice."
          glowColor="purple"
        />

        {/* 8 Interactive Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CYBER_MYTHS_DATA.map((item) => {
            const userChoice = revealedCardIds[item.id];
            const isRevealed = userChoice !== undefined;
            const isCorrect = isRevealed && ((item.isFact && userChoice === 'FACT') || (!item.isFact && userChoice === 'MYTH'));

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between space-y-4 glass-panel ${
                  isRevealed
                    ? item.isFact
                      ? 'bg-emerald-950/30 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : 'bg-purple-950/30 border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                    : 'bg-cyber-navy/90 border-slate-700 hover:border-purple-500/40'
                }`}
              >
                {/* Card Top Pill */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-slate-700 text-slate-300 uppercase">
                    {item.category}
                  </span>
                  {isRevealed && (
                    <span
                      className={`text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full border shadow-sm ${
                        item.isFact
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                      }`}
                    >
                      {item.isFact ? 'FACT' : 'MYTH'}
                    </span>
                  )}
                </div>

                {/* Statement Body */}
                <div className="space-y-2 flex-1">
                  <h4 className="text-sm sm:text-base font-display font-bold text-white leading-snug">
                    "{item.statement}"
                  </h4>

                  {/* Revealed Explanation */}
                  {isRevealed && (
                    <div className="pt-2 border-t border-white/10 space-y-2 text-xs animate-fadeIn">
                      <p className="text-slate-300 font-sans leading-relaxed">
                        {item.detailedExplanation}
                      </p>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-cyan-300 font-sans text-[11px] flex items-start gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 text-cyan-400 mt-0.5" />
                        <span><strong>Pro Tip: </strong>{item.proTip}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Guess Buttons */}
                {!isRevealed ? (
                  <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => handleGuess(item.id, 'MYTH')}
                      onMouseEnter={() => playSound('hover')}
                      className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/50 text-slate-300 hover:text-rose-300 text-xs font-mono font-bold transition-all"
                    >
                      MYTH
                    </button>
                    <button
                      onClick={() => handleGuess(item.id, 'FACT')}
                      onMouseEnter={() => playSound('hover')}
                      className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-emerald-950/60 border border-slate-700 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-300 text-xs font-mono font-bold transition-all"
                    >
                      FACT
                    </button>
                  </div>
                ) : (
                  <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className={isCorrect ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                      {isCorrect ? '✓ You guessed correctly!' : 'Evaluated & Learned'}
                    </span>
                    <button
                      onClick={() => {
                        playSound('click');
                        setRevealedCardIds(prev => {
                          const updated = { ...prev };
                          delete updated[item.id];
                          return updated;
                        });
                      }}
                      className="text-slate-500 hover:text-slate-300"
                    >
                      Flip Back
                    </button>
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
