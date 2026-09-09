import React, { useState } from 'react';
import { Shield, Eye, Lock, ShieldCheck, Sparkles, CheckCircle2, ChevronRight, Trophy, Zap, ArrowRight } from 'lucide-react';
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
      case 'Eye': return Eye;
      case 'Lock': return Lock;
      case 'ShieldCheck': return ShieldCheck;
      case 'Sparkles': return Sparkles;
      case 'Shield':
      default: return Shield;
    }
  };

  return (
    <section id="journey" className="relative py-24 sm:py-32 bg-[#0C0C0C] border-b border-[#262624]">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#262624]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>08 // SKILL PROGRESSION ROADMAP</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#F2F0EA]">
              SECURITY LEARNING JOURNEY
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#9A9A95] max-w-lg leading-relaxed">
            Progress from baseline awareness to certified defender. Complete practical threat triage challenges to unlock defense protocols and master sovereign security.
          </p>
        </div>

        {/* Level Path Progression Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-2 rounded-2xl bg-[#141414] border border-[#262624]">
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
                className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1C1A] border-[#FF5500] text-[#F2F0EA] shadow-depth-2'
                    : 'bg-[#161616] border-[#262624] text-[#9A9A95] hover:border-[#383834]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-[#FF5500]' : 'text-[#666662]'}`}>
                    LVL 0{lvl.levelNumber}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-[#FF5500]' : 'text-[#666662]'}`} />
                </div>
                <div className="text-xs font-display font-extrabold text-[#F2F0EA] truncate">
                  {lvl.levelTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Arena Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Level Badge & Unlocked Skills */}
          <div className="lg:col-span-4 rounded-2xl bg-[#141414] border border-[#262624] p-6 sm:p-8 space-y-6 shadow-studio">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#181816] border border-[#2E2E2C] flex items-center justify-center text-[#FF5500] shrink-0">
                {React.createElement(getLevelIcon(currentLevel.badgeIcon), { className: 'w-7 h-7' })}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-[#FF5500] uppercase">
                  LEVEL 0{currentLevel.levelNumber} RANK
                </span>
                <h4 className="text-lg font-display font-extrabold text-[#F2F0EA]">
                  {currentLevel.levelTitle}
                </h4>
                <div className="text-xs font-mono text-[#9A9A95]">
                  {currentLevel.badgeName}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#9A9A95] font-sans leading-relaxed">
              {currentLevel.description}
            </p>

            <div className="space-y-2 pt-3 border-t border-[#262624]">
              <span className="text-[11px] font-mono text-[#666662] font-bold uppercase tracking-wider block">
                SKILLS IN THIS TIER:
              </span>
              <div className="space-y-2">
                {currentLevel.skillsUnlocked.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-xs font-mono text-[#F2F0EA]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#181816] border border-[#262624] text-xs font-mono text-[#9A9A95] flex items-center justify-between">
              <span>Earned Defense XP:</span>
              <span className="text-[#22C55E] font-bold font-display text-base">{totalXp} XP</span>
            </div>
          </div>

          {/* Right Column: Interactive Level Challenges */}
          <div className="lg:col-span-8 rounded-2xl bg-[#141414] border border-[#262624] p-6 sm:p-8 space-y-6 shadow-studio">
            <div className="flex items-center justify-between border-b border-[#262624] pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#FF5500] uppercase tracking-widest">
                  LEVEL 0{currentLevel.levelNumber} DRILL CHALLENGES
                </span>
                <h4 className="text-xl font-display font-bold text-[#F2F0EA]">
                  Practical Defense Scenarios
                </h4>
              </div>
            </div>

            <div className="space-y-6">
              {currentLevel.challenges.map((ch) => {
                const isCompleted = completedChallenges[ch.id];

                return (
                  <div
                    key={ch.id}
                    className="p-6 rounded-xl bg-[#181816] border border-[#262624] space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[10px] font-mono text-[#666662] uppercase tracking-widest">
                          DRILL CHALLENGE &bull; {ch.title}
                        </div>
                        <h5 className="text-base font-display font-bold text-[#F2F0EA] mt-0.5">
                          {ch.question}
                        </h5>
                      </div>
                      {isCompleted && (
                        <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/10 text-[#22C55E] text-[10px] font-mono font-bold border border-[#22C55E]/30 shrink-0">
                          CLEARED (+{ch.xp} XP)
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {ch.options.map((opt, oIdx) => {
                        const isPicked = selectedOption?.challengeId === ch.id && selectedOption.optionIdx === oIdx;
                        const isCorrectOption = opt.isCorrect;

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectOption(ch.id, oIdx, opt.isCorrect)}
                            className={`w-full text-left p-3.5 rounded-lg border text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                              isPicked
                                ? isCorrectOption
                                  ? 'bg-[#22C55E]/10 border-[#22C55E] text-[#22C55E] font-bold'
                                  : 'bg-[#FF3B30]/10 border-[#FF3B30] text-[#FF3B30]'
                                : 'bg-[#141414] border-[#262624] text-[#9A9A95] hover:border-[#383834] hover:text-[#F2F0EA]'
                            }`}
                          >
                            <span>{opt.text}</span>
                            {isPicked && (
                              <span className="font-bold text-[10px]">
                                {isCorrectOption ? '✓ CORRECT PROTOCOL' : '✗ VULNERABILITY DETECTED'}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isCompleted && selectedOption?.challengeId === ch.id && (
                      <div className="p-3 rounded-lg bg-[#141414] border border-[#262624] text-xs font-sans text-[#9A9A95] leading-relaxed">
                        <strong className="text-[#F2F0EA]">Defense Rationale:</strong> {ch.options[selectedOption.optionIdx]?.rationale}
                      </div>
                    )}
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
