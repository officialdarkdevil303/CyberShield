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

    // If scenario is an attack, correct answer is NO. If legitimate, correct answer is YES.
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
    <section id="spot-the-attack" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-amber-500/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="INTERACTIVE PHISHING GAME"
          title="CAN YOU SPOT THE ATTACK?"
          subtitle="Test your defensive instincts against real-world attack scenarios. Review the communication clues, make your call, and learn the critical warning signs."
          glowColor="emerald"
        />

        {/* Score & Progress Tracker Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/80 border border-slate-800 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">SCENARIO:</span>
            <span className="text-white font-bold">{currentScenarioIndex + 1} OF {SPOT_THE_ATTACK_SCENARIOS.length}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-slate-400">
              SCORE: <strong className="text-emerald-400">{score}</strong> / {answeredCount}
            </div>
            <button
              onClick={() => {
                playSound('click');
                setUserAnswer(null);
                setScore(0);
                setAnsweredCount(0);
                setCurrentScenarioIndex(0);
              }}
              className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              title="Reset Game"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* The Message Simulation Device Card */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-amber-500/30 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <ChannelIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">
                  {scenario.channel} COMMUNICATION
                </span>
                <h4 className="text-base sm:text-lg font-display font-bold text-white">
                  {scenario.category}
                </h4>
              </div>
            </div>

            <span className="text-xs font-mono text-slate-400">
              From: <strong className="text-slate-200">{scenario.senderAddress}</strong>
            </span>
          </div>

          {/* Realistic Message Bubble Box */}
          <div className="p-5 sm:p-6 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3 font-sans">
            <div className="text-xs font-mono text-slate-400 border-b border-slate-800/80 pb-2 flex items-center justify-between">
              <span>Subject: <strong className="text-white">{scenario.subjectOrHeader}</strong></span>
              <span className="text-[10px] text-slate-500">Sender: {scenario.senderDisplay}</span>
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans pt-1">
              {scenario.messageBody}
            </p>

            {scenario.linkPreviewUrl && (
              <div className="p-3 rounded-lg bg-cyber-slate/50 border border-cyan-500/30 font-mono text-xs text-cyan-300 truncate">
                🔗 Embedded Link Target: <span className="underline">{scenario.linkPreviewUrl}</span>
              </div>
            )}
          </div>

          {/* Clues Preview Accordion */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block">
              Observed Signal Indicators ({scenario.clues.length}):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {scenario.clues.map((clue, cIdx) => (
                <div key={cIdx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="font-bold text-slate-200 font-display flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{clue.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 font-sans">
                    {clue.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Decision Buttons: "Would you click it?" */}
          {userAnswer === null ? (
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-4">
              <h4 className="text-lg sm:text-xl font-display font-extrabold text-white">
                Would you click the link or trust this message?
              </h4>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                <button
                  onClick={() => handleAnswer('YES')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-emerald-950/60 border border-slate-700 hover:border-emerald-500/60 text-slate-200 hover:text-emerald-300 font-bold font-mono text-xs transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>YES &mdash; Looks Safe to Me</span>
                </button>

                <button
                  onClick={() => handleAnswer('NO')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold font-mono text-xs shadow-neon-rose transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>NO &mdash; Suspicious / Threat</span>
                </button>

                <button
                  onClick={() => handleAnswer('NOT_SURE')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-amber-950/60 border border-slate-700 hover:border-amber-500/60 text-slate-200 hover:text-amber-300 font-bold font-mono text-xs transition-all flex items-center gap-2"
                >
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <span>I'M NOT SURE</span>
                </button>
              </div>
            </div>
          ) : (
            /* Reveal Feedback Card */
            <div className={`p-6 rounded-2xl border space-y-4 animate-fadeIn ${
              isCorrect
                ? 'bg-emerald-950/30 border-emerald-500/40'
                : 'bg-rose-950/30 border-rose-500/40'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-neon-emerald">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-neon-rose">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      {isCorrect ? 'EXCELLENT DEFENSIVE TRIAGE' : 'DEFENSE ALERT'}
                    </span>
                    <h4 className={`text-xl font-display font-extrabold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isCorrect ? 'GOOD CATCH! YOU SPOTTED IT.' : 'THAT COULD HAVE BEEN RISKY!'}
                    </h4>
                  </div>
                </div>

                <span className={`text-xs font-mono font-bold px-3 py-1 rounded-xl border ${
                  scenario.dangerLevel === 'SAFE'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                }`}>
                  {scenario.dangerLevel}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10 text-xs sm:text-sm text-slate-200">
                <p className="font-bold text-white">
                  {scenario.explanation.verdict}
                </p>
                <p className="text-slate-300 font-sans leading-relaxed">
                  {scenario.explanation.mainTakeaway}
                </p>

                {scenario.explanation.redFlags.length > 0 && (
                  <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
                    <span className="text-[11px] font-mono text-rose-300 font-bold uppercase">
                      Critical Red Flags to Remember:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {scenario.explanation.redFlags.map((rf, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="text-rose-400">&bull;</span>
                          <span>{rf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 font-sans text-xs">
                  <strong className="font-mono text-white">Recommended Action: </strong>
                  {scenario.explanation.safeAction}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan flex items-center gap-2 transition-all"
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
