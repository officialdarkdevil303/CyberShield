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
    <section id="myths-facts" className="editorial-light-section relative py-24 border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="CYBER TRUTHS & MISCONCEPTIONS"
          title="MYTH OR FACT?"
          subtitle="Test your assumptions about common cybersecurity beliefs. Flip each card to reveal the technical reality and practical defense advice."
          glowColor="purple"
          theme="light"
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
                className={`rounded-2xl border transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm ${
                  isRevealed
                    ? item.isFact
                      ? 'bg-emerald-50/80 border-emerald-500/40'
                      : 'bg-rose-50/80 border-rose-500/40'
                    : 'bg-[#E8E6DF] border-black/10 hover:border-black/30'
                }`}
              >
                {/* Card Top Pill */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-black/10 text-[#555550] uppercase">
                    {item.category}
                  </span>
                  {isRevealed && (
                    <span
                      className={`text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full border shadow-sm ${
                        item.isFact
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-500/40'
                          : 'bg-rose-100 text-rose-800 border-rose-500/40'
                      }`}
                    >
                      {item.isFact ? 'FACT' : 'MYTH'}
                    </span>
                  )}
                </div>

                {/* Statement Body */}
                <div className="space-y-2 flex-1">
                  <h4 className="text-sm sm:text-base font-display font-bold text-[#0C0C0C] leading-snug">
                    "{item.statement}"
                  </h4>

                  {isRevealed && (
                    <div className="pt-2 border-t border-black/10 space-y-1.5 animate-fadeIn">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                        {isCorrect ? (
                          <span className="text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct Guess!
                          </span>
                        ) : (
                          <span className="text-rose-700 flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Common Misconception
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#555550] font-sans leading-relaxed">
                        {item.detailedExplanation}
                      </p>
                    </div>
                  )}
                </div>

                {/* Guess Buttons or Key Takeaway */}
                {!isRevealed ? (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/10">
                    <button
                      onClick={() => handleGuess(item.id, 'MYTH')}
                      className="py-2 rounded-xl bg-[#FFFFFF] hover:bg-rose-50 border border-black/10 hover:border-rose-300 text-xs font-mono font-bold text-rose-700 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>MYTH</span>
                    </button>
                    <button
                      onClick={() => handleGuess(item.id, 'FACT')}
                      className="py-2 rounded-xl bg-[#FFFFFF] hover:bg-emerald-50 border border-black/10 hover:border-emerald-300 text-xs font-mono font-bold text-emerald-700 transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>FACT</span>
                    </button>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-black/10 flex items-center justify-between text-[10px] font-mono text-[#555550]">
                    <span className="truncate">Key Takeaway: {item.proTip}</span>
                    <button
                      onClick={() => {
                        playSound('click');
                        setRevealedCardIds(prev => {
                          const updated = { ...prev };
                          delete updated[item.id];
                          return updated;
                        });
                      }}
                      className="text-[#555550] hover:text-[#0C0C0C] shrink-0 ml-2 font-semibold underline cursor-pointer"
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
