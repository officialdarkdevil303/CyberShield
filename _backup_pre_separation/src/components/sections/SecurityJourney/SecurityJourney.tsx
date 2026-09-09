import React, { useState } from 'react';
import { Shield, Eye, Lock, ShieldCheck, Sparkles, CheckCircle2, ChevronRight, Trophy, Zap } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { SECURITY_JOURNEY_LEVELS, JourneyLevel } from '../../../data/securityJourneyData';
import { playSound } from '../../../utils/audio';

export const SecurityJourney: React.FC = () => {
  const [activeLevelIdx, setActiveLevelIdx] = useState<number>(0);
  const [completedChallenges, setCompletedChallenges] = useState<Record<string, boolean>>({});
  const [selectedOption, setSelectedOption] = useState<{ challengeId: string; optionIdx: number } | null>(null);

  const currentLevel: JourneyLevel = SECURITY_JOURNEY_LEVELS[activeLevelIdx] || SECURITY_JOURNEY_LEVELS[0];

  const totalXp = Object.keys(completedChallenges).length * 75;

  const handleSelectOption = (challengeId: string, optionIdx: number, isCorrect: boolean) => {
    setSelectedOption({ challengeId, optionIdx });
    if (isCorrect) {
      playSound('success');
      setCompletedChallenges(prev => ({ ...prev, [challengeId]: true }));
    } else {
      playSound('alert');
    }
  };

  const getLevelIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return Eye;
      case 'Lock':
        return Lock;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Sparkles':
        return Sparkles;
      case 'Shield':
      default:
        return Shield;
    }
  };

  return (
    <section id="journey" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="SECURITY LEVEL PROGRESSION"
          title="BUILD YOUR SECURITY LEVEL"
          subtitle="Progress from Digital Beginner to Cyber Defender. Complete practical threat triage challenges to unlock defense skills and level up."
          glowColor="cyan"
        />

        {/* Level Path Progression Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
          {SECURITY_JOURNEY_LEVELS.map((lvl, idx) => {
            const Icon = getLevelIcon(lvl.badgeIcon);
            const isSelected = activeLevelIdx === idx;

            return (
              <button
                key={lvl.levelNumber}
                onClick={() => {
                  playSound('click');
                  setActiveLevelIdx(idx);
                  setSelectedOption(null);
                }}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-400 text-white shadow-neon-cyan scale-[1.03]'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-cyan-400">
                    LVL 0{lvl.levelNumber}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                </div>
                <div className="text-xs font-display font-bold text-white truncate">
                  {lvl.levelTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Arena Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Level Badge & Unlocked Skills */}
          <div className="lg:col-span-4 rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 glass-panel space-y-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-neon-cyan flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400">
                  {React.createElement(getLevelIcon(currentLevel.badgeIcon), { className: 'w-8 h-8 animate-pulse' })}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">
                  LEVEL {currentLevel.levelNumber} RANK
                </span>
                <h4 className="text-lg font-display font-extrabold text-white">
                  {currentLevel.levelTitle}
                </h4>
                <div className="text-xs font-mono text-slate-400">
                  {currentLevel.badgeName}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {currentLevel.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                Skills in this Tier:
              </span>
              <div className="space-y-1.5">
                {currentLevel.skillsUnlocked.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Earned Defense XP:</span>
              <span className="text-emerald-400 font-bold font-display text-sm">{totalXp} XP</span>
            </div>
          </div>

          {/* Right Column: Interactive Level Challenges */}
          <div className="lg:col-span-8 rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 sm:p-8 glass-panel space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                  LEVEL 0{currentLevel.levelNumber} DEFENSE CHALLENGES
                </span>
                <h4 className="text-xl font-display font-bold text-white">
                  Demonstrate Your Competency
                </h4>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {currentLevel.challenges.length} Practical Drill{currentLevel.challenges.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="space-y-6">
              {currentLevel.challenges.map((ch, chIdx) => {
                const isChallengeDone = completedChallenges[ch.id];

                return (
                  <div
                    key={ch.id}
                    className={`p-5 rounded-xl border transition-all space-y-4 ${
                      isChallengeDone
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : 'bg-slate-950/80 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-display font-bold text-white flex items-center gap-2">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span>Challenge {chIdx + 1}: {ch.title}</span>
                      </h5>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                        +{ch.xp} XP
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-200 font-sans font-medium">
                      {ch.question}
                    </p>

                    <div className="space-y-2">
                      {ch.options.map((opt, oIdx) => {
                        const isPicked = selectedOption?.challengeId === ch.id && selectedOption.optionIdx === oIdx;

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectOption(ch.id, oIdx, opt.isCorrect)}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-sans transition-all flex flex-col gap-1 ${
                              isPicked
                                ? opt.isCorrect
                                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200 shadow-neon-emerald'
                                  : 'bg-rose-500/20 border-rose-500 text-rose-200'
                                : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold">
                              <span>{opt.text}</span>
                              {isPicked && (
                                <span className="font-mono text-[10px]">
                                  {opt.isCorrect ? '✓ CORRECT' : '✗ INCORRECT'}
                                </span>
                              )}
                            </div>
                            {isPicked && (
                              <p className="text-[11px] text-slate-300 font-mono mt-1 border-t border-white/10 pt-1">
                                {opt.rationale}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
