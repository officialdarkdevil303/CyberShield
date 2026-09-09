import React, { useState } from 'react';
import { 
  CheckCircle2, XCircle, AlertTriangle, HelpCircle, ArrowRight, RefreshCw, 
  Eye, ShieldCheck, ShieldAlert, Sparkles, MessageSquare, Mail, Bell, Smartphone
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { SPOT_THE_ATTACK_SCENARIOS, SpotScenario } from '../../../data/spotTheAttackScenarios';
import { playSound } from '../../../utils/audio';

export const SpotTheAttack: React.FC = () => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<'YES' | 'NO' | 'NOT_SURE' | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);

  const scenario: SpotScenario = SPOT_THE_ATTACK_SCENARIOS[currentScenarioIndex];

  const handleAnswer = (choice: 'YES' | 'NO' | 'NOT_SURE') => {
    setUserAnswer(choice);
    setAnsweredCount(prev => prev + 1);

    const isCorrect = (scenario.isAttack && choice === 'NO') || (!scenario.isAttack && choice === 'YES');

    if (isCorrect) {
      playSound('success');
      setScore(prev => prev + 1);
    } else {
      playSound('alert');
    }
  };

  const handleNext = () => {
    playSound('pop');
    setUserAnswer(null);
    setCurrentScenarioIndex((prev) => (prev + 1) % SPOT_THE_ATTACK_SCENARIOS.length);
  };

  const getChannelIcon = (ch: SpotScenario['channel']) => {
    switch (ch) {
      case 'EMAIL':
        return Mail;
      case 'SMS':
        return Smartphone;
      case 'WHATSAPP':
        return MessageSquare;
      case 'NOTIFICATION':
      default:
        return Bell;
    }
  };

  const ChannelIcon = getChannelIcon(scenario.channel);
  const isCorrect = userAnswer !== null && ((scenario.isAttack && userAnswer === 'NO') || (!scenario.isAttack && userAnswer === 'YES'));

  return (
    <section id="spot-the-attack" className="editorial-light-section relative py-20 border-b border-black/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <SectionHeader
          badge="PHISHING TRIAGE GAME"
          title="CAN YOU SPOT THE ATTACK?"
          subtitle="Test your defensive instincts against real-world attack scenarios. Review communication clues, identify red flags, and make the right call."
          badgeVariant="amber"
          theme="light"
        />

        {/* Score & Progress Tracker Bar */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#E8E6DF] border border-black/10 font-mono text-xs shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-[#555550]">SCENARIO:</span>
            <span className="text-[#0C0C0C] font-bold">{currentScenarioIndex + 1} OF {SPOT_THE_ATTACK_SCENARIOS.length}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-[#555550]">
              SCORE: <strong className="text-emerald-700">{score}</strong> / {answeredCount}
            </div>
            <button
              onClick={() => {
                playSound('click');
                setUserAnswer(null);
                setScore(0);
                setAnsweredCount(0);
                setCurrentScenarioIndex(0);
              }}
              className="text-[11px] text-[#555550] hover:text-[#0C0C0C] flex items-center gap-1 cursor-pointer transition-colors"
              title="Reset Game"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Message Simulation Device Card */}
        <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-sec-amber/10 text-sec-amber border border-sec-amber/20">
                <ChannelIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-sec-amber uppercase">
                  {scenario.channel} COMMUNICATION
                </span>
                <h4 className="text-base sm:text-lg font-display font-bold text-cyber-light">
                  {scenario.category}
                </h4>
              </div>
            </div>

            <span className="text-xs font-mono text-cyber-muted">
              From: <strong className="text-cyber-light">{scenario.senderAddress}</strong>
            </span>
          </div>

          {/* Realistic Message Bubble Box */}
          <div className="p-5 sm:p-6 rounded-lg bg-cyber-surface border border-cyber-border space-y-3 font-sans">
            <div className="text-xs font-mono text-cyber-dim border-b border-cyber-border pb-2 flex items-center justify-between">
              <span>Subject: <strong className="text-cyber-light">{scenario.subjectOrHeader}</strong></span>
              <span className="text-[10px] text-cyber-dim">Sender: {scenario.senderDisplay}</span>
            </div>

            <p className="text-sm sm:text-base text-cyber-muted leading-relaxed font-sans pt-1">
              {scenario.messageBody}
            </p>

            {scenario.linkPreviewUrl && (
              <div className="p-3 rounded-md bg-cyber-card border border-cyber-border font-mono text-xs text-sec-blue truncate">
                🔗 Link Target: <span className="underline">{scenario.linkPreviewUrl}</span>
              </div>
            )}
          </div>

          {/* Clues Preview Accordion */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-cyber-dim font-bold uppercase tracking-wider block">
              Observed Signal Indicators ({scenario.clues.length}):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {scenario.clues.map((clue, cIdx) => (
                <div key={cIdx} className="p-3 rounded-lg bg-cyber-surface border border-cyber-border text-xs">
                  <div className="font-bold text-cyber-light font-display flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sec-amber" />
                    <span>{clue.label}</span>
                  </div>
                  <p className="text-[11px] text-cyber-muted mt-1 font-sans">
                    {clue.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Decision Buttons: "Would you click it?" */}
          {userAnswer === null ? (
            <div className="p-6 rounded-lg bg-cyber-surface border border-cyber-border text-center space-y-4">
              <h4 className="text-base sm:text-lg font-display font-extrabold text-cyber-light">
                Would you trust this message or click the embedded link?
              </h4>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  onClick={() => handleAnswer('YES')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-5 py-2.5 rounded-lg bg-cyber-card hover:bg-sec-green/10 border border-cyber-border hover:border-sec-green/50 text-cyber-muted hover:text-sec-green font-bold font-mono text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-sec-green" />
                  <span>YES &mdash; Looks Legitimate</span>
                </button>

                <button
                  onClick={() => handleAnswer('NO')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-6 py-2.5 rounded-lg bg-sec-red hover:bg-red-600 text-white font-bold font-mono text-xs transition-all flex items-center gap-2 shadow-xs cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  <span>NO &mdash; Suspicious / Threat</span>
                </button>

                <button
                  onClick={() => handleAnswer('NOT_SURE')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-5 py-2.5 rounded-lg bg-cyber-card hover:bg-sec-amber/10 border border-cyber-border hover:border-sec-amber/50 text-cyber-muted hover:text-sec-amber font-bold font-mono text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-sec-amber" />
                  <span>I'M NOT SURE</span>
                </button>
              </div>
            </div>
          ) : (
            /* Reveal Feedback Card */
            <div className={`p-6 rounded-lg border space-y-4 animate-fadeIn ${
              isCorrect
                ? 'bg-sec-green/10 border-sec-green/30'
                : 'bg-sec-red/10 border-sec-red/30'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <div className="p-2 rounded-lg bg-sec-green/20 text-sec-green border border-sec-green/30">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-sec-red/20 text-sec-red border border-sec-red/30">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      {isCorrect ? 'ACCURATE DEFENSIVE TRIAGE' : 'SECURITY ALERT'}
                    </span>
                    <h4 className={`text-lg sm:text-xl font-display font-extrabold ${isCorrect ? 'text-sec-green' : 'text-sec-red'}`}>
                      {isCorrect ? 'CORRECT! YOU IDENTIFIED IT PROPERLY.' : 'HIGH RISK — THAT COULD HAVE LED TO A BREACH.'}
                    </h4>
                  </div>
                </div>

                <span className={`text-xs font-mono font-bold px-3 py-1 rounded border ${
                  scenario.dangerLevel === 'SAFE'
                    ? 'bg-sec-green/20 text-sec-green border-sec-green/40'
                    : 'bg-sec-red/20 text-sec-red border-sec-red/40'
                }`}>
                  {scenario.dangerLevel}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-cyber-border text-xs sm:text-sm text-cyber-light">
                <p className="font-bold text-cyber-light">
                  {scenario.explanation.verdict}
                </p>
                <p className="text-cyber-muted font-sans leading-relaxed">
                  {scenario.explanation.mainTakeaway}
                </p>

                {scenario.explanation.redFlags.length > 0 && (
                  <div className="p-3 rounded-md bg-cyber-surface border border-cyber-border space-y-1">
                    <span className="text-[11px] font-mono text-sec-red font-bold uppercase">
                      Critical Red Flags:
                    </span>
                    <ul className="space-y-1 text-xs text-cyber-muted">
                      {scenario.explanation.redFlags.map((rf, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="text-sec-red">&bull;</span>
                          <span>{rf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3 rounded-md bg-sec-green/10 border border-sec-green/20 text-cyber-muted font-sans text-xs">
                  <strong className="font-mono text-cyber-light">Recommended Action: </strong>
                  {scenario.explanation.safeAction}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-lg bg-sec-blue hover:bg-blue-600 text-white font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <span>Next Challenge &rarr;</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

