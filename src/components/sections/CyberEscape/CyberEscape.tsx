import React, { useState } from 'react';
import { ShieldCheck, Lock, Unlock, Terminal, CheckCircle2, XCircle, Sparkles, RefreshCw, Trophy, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { CYBER_ESCAPE_STAGES, EscapeStage } from '../../../data/cyberEscapeData';
import { playSound } from '../../../utils/audio';

export const CyberEscape: React.FC = () => {
  const [currentLevelIdx, setCurrentLevelIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isLevelCleared, setIsLevelCleared] = useState<boolean>(false);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);
  const [isEscaped, setIsEscaped] = useState<boolean>(false);

  const currentStage: EscapeStage = CYBER_ESCAPE_STAGES[currentLevelIdx] || CYBER_ESCAPE_STAGES[0];

  const handleSelectOption = (option: EscapeStage['options'][0]) => {
    setSelectedOptionId(option.id);
    setFeedbackText(option.feedback);

    if (option.isCorrect) {
      playSound('success');
      setIsLevelCleared(true);
      if (currentLevelIdx === CYBER_ESCAPE_STAGES.length - 1) {
        setIsEscaped(true);
      }
    } else {
      playSound('alert');
      setIsLevelCleared(false);
    }
  };

  const handleNextLevel = () => {
    playSound('pop');
    setSelectedOptionId(null);
    setFeedbackText(null);
    setIsLevelCleared(false);
    setCurrentLevelIdx(prev => prev + 1);
  };

  const handleResetEscape = () => {
    playSound('click');
    setCurrentLevelIdx(0);
    setSelectedOptionId(null);
    setFeedbackText(null);
    setIsLevelCleared(false);
    setIsEscaped(false);
  };

  return (
    <section id="cyber-escape" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-emerald-500/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="DEFENSIVE PUZZLE MINI-GAME"
          title="CYBER ESCAPE ROOM"
          subtitle="Solve 3 consecutive defensive puzzle protocols to isolate malware, harden credentials, and secure the network perimeter."
          glowColor="emerald"
        />

        {/* Level Path Indicator */}
        <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-slate-950/80 border border-slate-800 font-mono text-xs">
          {CYBER_ESCAPE_STAGES.map((stg, idx) => {
            const isCurrent = currentLevelIdx === idx && !isEscaped;
            const isCompleted = currentLevelIdx > idx || isEscaped;

            return (
              <div
                key={stg.levelNumber}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                  isCurrent
                    ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-neon-emerald'
                    : isCompleted
                    ? 'bg-slate-900 border-slate-700 text-emerald-400'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="text-[10px] text-slate-400 uppercase">LEVEL 0{stg.levelNumber}</div>
                  <div className="font-bold font-display truncate text-xs">{stg.title}</div>
                </div>
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isCurrent ? (
                  <Unlock className="w-4 h-4 text-blue-400 animate-pulse" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-600" />
                )}
              </div>
            );
          })}
        </div>

        {/* Terminal Simulation Room Card */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-emerald-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
          {!isEscaped ? (
            <>
              {/* Level Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-500/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                      PROTOCOL 0{currentStage.levelNumber} ACTIVE
                    </span>
                    <h4 className="text-xl font-display font-extrabold text-white">
                      {currentStage.title}
                    </h4>
                  </div>
                </div>

                <span className="text-xs font-mono text-slate-400">
                  Level {currentLevelIdx + 1} of {CYBER_ESCAPE_STAGES.length}
                </span>
              </div>

              {/* Brief & Prompt */}
              <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs sm:text-sm font-sans">
                <p className="text-slate-300 leading-relaxed font-mono text-xs">
                  &gt; SYSTEM ADVISORY: {currentStage.brief}
                </p>
                <div className="text-white font-bold font-display pt-1">
                  {currentStage.taskPrompt}
                </div>
              </div>

              {/* Puzzle Options */}
              <div className="space-y-3">
                {currentStage.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? opt.isCorrect
                            ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-neon-emerald'
                            : 'bg-rose-950/40 border-rose-500 text-white shadow-neon-rose'
                          : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs sm:text-sm font-sans">
                        <span>{opt.text}</span>
                        {isSelected && (
                          <span className="font-mono text-xs">
                            {opt.isCorrect ? '✓ CORRECT' : '✗ WRONG'}
                          </span>
                        )}
                      </div>
                      {opt.subtext && (
                        <p className="text-[11px] text-slate-400 font-mono">
                          {opt.subtext}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Next Level Button */}
              {feedbackText && (
                <div
                  className={`p-4 rounded-xl border space-y-3 text-xs animate-fadeIn ${
                    isLevelCleared
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                  }`}
                >
                  <p className="font-mono leading-relaxed">
                    {feedbackText}
                  </p>

                  {isLevelCleared && currentLevelIdx < CYBER_ESCAPE_STAGES.length - 1 && (
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleNextLevel}
                        className="px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-500 text-slate-950 font-display font-extrabold text-xs shadow-neon-emerald flex items-center gap-2"
                      >
                        <span>Advance to Level 0{currentLevelIdx + 2} &rarr;</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Final Escaped State */
            <div className="p-8 text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-emerald-500 to-blue-500 p-0.5 shadow-neon-emerald flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-10 h-10 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                  ALL PROTOCOLS VERIFIED
                </span>
                <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  SYSTEM SECURED
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-xl mx-auto leading-relaxed">
                  Congratulations! You neutralized incoming phishing lures, enforced maximum passphrase entropy, and isolated lookalike domains.
                </p>
              </div>

              {/* Unlocked Badge */}
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 max-w-md mx-auto flex items-center gap-4 text-left">
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/50">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                    UNLOCKED CYBER BADGE
                  </span>
                  <h5 className="text-base font-display font-extrabold text-white">
                    🛡️ DIGITAL DEFENDER ELITE
                  </h5>
                  <p className="text-[11px] text-slate-400 font-sans">
                    Mastered fundamental cyber defense triage protocols.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetEscape}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-mono flex items-center gap-2 mx-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Replay Escape Room</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
