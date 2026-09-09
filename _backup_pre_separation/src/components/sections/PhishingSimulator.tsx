import React, { useState } from 'react';
import { Mail, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, HelpCircle, ArrowRight, RotateCcw, Eye, Shield } from 'lucide-react';
import { phishingScenarios, PhishingScenario } from '../../data/phishingScenarios';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const PhishingSimulator: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userChoice, setUserChoice] = useState<'Safe' | 'Suspicious' | null>(null);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [answersHistory, setAnswersHistory] = useState<boolean[]>([]);

  const currentScenario = phishingScenarios[currentIndex];

  const handleAnswer = (choice: 'Safe' | 'Suspicious') => {
    if (userChoice !== null) return; // Prevent double clicking

    const isCorrect = (choice === 'Suspicious' && currentScenario.isPhishing) ||
                      (choice === 'Safe' && !currentScenario.isPhishing);

    if (isCorrect) {
      playSound('success');
      setScore((prev) => prev + 1);
    } else {
      playSound('alert');
    }

    setUserChoice(choice);
    setAnswersHistory((prev) => [...prev, isCorrect]);
  };

  const handleNext = () => {
    playSound('click');
    if (currentIndex + 1 < phishingScenarios.length) {
      setCurrentIndex((prev) => prev + 1);
      setUserChoice(null);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    playSound('pop');
    setCurrentIndex(0);
    setUserChoice(null);
    setScore(0);
    setCompleted(false);
    setAnswersHistory([]);
  };

  const isCurrentCorrect = userChoice !== null && (
    (userChoice === 'Suspicious' && currentScenario.isPhishing) ||
    (userChoice === 'Safe' && !currentScenario.isPhishing)
  );

  return (
    <section id="simulator" className="relative py-24 bg-cyber-void cyber-grid-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Interactive Defense Lab"
          title="PHISHING SIMULATOR & AWARENESS QUIZ"
          subtitle="Test your threat-detection instincts against realistic simulated emails. Inspect the headers, analyze the message body, and determine whether the message is Safe or Suspicious."
          glowColor="cyan"
        />

        {!completed ? (
          <div className="space-y-6">
            {/* Scenario Progress Bar */}
            <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-cyber-navy/80 border border-slate-700/80 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>SCENARIO 0{currentIndex + 1} OF 0{phishingScenarios.length}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-300 font-bold">SCORE: {score}/{currentIndex + (userChoice !== null ? 1 : 0)}</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  DIFFICULTY: {currentScenario.difficulty}
                </span>
              </div>
            </div>

            {/* Email Client Simulation Container */}
            <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl overflow-hidden">
              {/* Fake Email Window Header */}
              <div className="px-6 py-4 bg-cyber-dark border-b border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">INBOX // MESSAGE VIEWER</span>
                </div>
                <span className="text-xs font-mono text-slate-500">{currentScenario.timestamp}</span>
              </div>

              {/* Email Metadata Headers */}
              <div className="p-6 border-b border-slate-800 space-y-2 text-xs sm:text-sm bg-slate-900/40">
                <div className="flex items-start gap-2">
                  <span className="font-mono text-slate-400 w-16 shrink-0">From:</span>
                  <div className="text-slate-200">
                    <strong className="text-white">{currentScenario.senderName}</strong>{' '}
                    <span className="font-mono text-cyan-400/90 text-xs">&lt;{currentScenario.senderEmail}&gt;</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-mono text-slate-400 w-16 shrink-0">Subject:</span>
                  <span className="font-bold text-white">{currentScenario.subject}</span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 pt-1">
                  <span>Category: {currentScenario.category}</span>
                  <span>&bull;</span>
                  <span>Inspect headers closely before answering</span>
                </div>
              </div>

              {/* Email Body Content */}
              <div
                className="p-6 text-sm text-slate-200 leading-relaxed font-sans prose prose-invert max-w-none min-h-[140px]"
                dangerouslySetInnerHTML={{ __html: currentScenario.bodyHtml }}
              />

              {/* Action Buttons: Safe vs Suspicious */}
              {userChoice === null ? (
                <div className="p-6 bg-cyber-dark/80 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-cyan-400" />
                    <span>Is this email a legitimate message or a deceptive phishing attack?</span>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => handleAnswer('Safe')}
                      onMouseEnter={() => playSound('hover')}
                      className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-slate-800 hover:bg-emerald-950/60 text-slate-200 hover:text-emerald-300 font-mono font-bold text-xs border border-slate-700 hover:border-emerald-500/60 transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>MARK AS SAFE</span>
                    </button>

                    <button
                      onClick={() => handleAnswer('Suspicious')}
                      onMouseEnter={() => playSound('hover')}
                      className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-mono font-bold text-xs shadow-neon-rose transition-all flex items-center justify-center gap-2"
                    >
                      <AlertTriangle className="w-4 h-4 text-white" />
                      <span>MARK AS SUSPICIOUS</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Immediate Educational Feedback Panel */
                <div className={`p-6 border-t ${isCurrentCorrect ? 'bg-emerald-950/40 border-emerald-500/40' : 'bg-rose-950/40 border-rose-500/40'} space-y-4 animate-fadeIn`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {isCurrentCorrect ? (
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold">
                          ✓
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center font-bold">
                          ✕
                        </div>
                      )}
                      <div>
                        <h4 className="text-base font-display font-bold text-white">
                          {isCurrentCorrect ? 'EXCELLENT DETECTION! Correct Answer.' : 'INCORRECT EVALUATION! Threat Misidentified.'}
                        </h4>
                        <p className="text-xs text-slate-300">
                          {currentScenario.isPhishing ? 'This was a deceptive PHISHING email.' : 'This was a LEGITIMATE transactional notification.'}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleNext}
                      onMouseEnter={() => playSound('hover')}
                      className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-mono font-bold text-xs hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 self-end sm:self-center shadow-neon-cyan"
                    >
                      <span>NEXT SCENARIO</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                    {currentScenario.explanation}
                  </p>

                  {/* Red Flags or Safe Clues Breakdown */}
                  {currentScenario.redFlags.length > 0 && (
                    <div>
                      <div className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" /> Identified Threat Indicators (Red Flags):
                      </div>
                      <div className="space-y-1.5">
                        {currentScenario.redFlags.map((flag, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-rose-200/90">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                            <span>{flag}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentScenario.safeClues.length > 0 && (
                    <div>
                      <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Legitimate Authentication Indicators:
                      </div>
                      <div className="space-y-1.5">
                        {currentScenario.safeClues.map((clue, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-emerald-200/90">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            <span>{clue}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Completion Score Card */
          <div className="p-8 sm:p-10 rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 flex items-center justify-center shadow-neon-cyan">
              <Shield className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest">
                SIMULATION COMPLETE
              </span>
              <h3 className="text-3xl font-display font-extrabold text-white mt-1">
                Your Detection Accuracy: {score} / {phishingScenarios.length} ({Math.round((score / phishingScenarios.length) * 100)}%)
              </h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto mt-2">
                {score === phishingScenarios.length
                  ? 'Flawless Instincts! You demonstrated 100% precision in distinguishing sophisticated social engineering tactics.'
                  : score >= 3
                  ? 'Strong Threat Awareness! You recognized key deception techniques and avoided critical traps.'
                  : 'Good Practice! Review sender headers and urgent language cues to sharpen your human firewall.'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                onClick={handleReset}
                onMouseEnter={() => playSound('hover')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan hover:brightness-110 transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>RETAKE SIMULATION</span>
              </button>

              <a
                href="#checker"
                onClick={() => playSound('click')}
                className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-white font-semibold text-xs transition-all"
              >
                Take Security Score Checkup
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
