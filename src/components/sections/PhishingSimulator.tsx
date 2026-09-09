import React, { useState } from 'react';
import { Mail, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { phishingScenarios, PhishingScenario } from '../../data/phishingScenarios';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const PhishingSimulator: React.FC = () => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08 });
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userChoice, setUserChoice] = useState<'Safe' | 'Suspicious' | null>(null);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [answersHistory, setAnswersHistory] = useState<boolean[]>([]);

  const currentScenario = phishingScenarios[currentIndex];
  const scorePercentage = Math.round((score / phishingScenarios.length) * 100);

  const handleAnswer = (choice: 'Safe' | 'Suspicious') => {
    if (userChoice !== null) return;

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
    <section id="simulator" className="editorial-light-section relative py-20 border-b border-black/10">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >

        {/* Section Header */}
        <SectionHeader
          badge="INTERACTIVE DEFENSE DRILL"
          title="PHISHING SIMULATOR & AWARENESS QUIZ"
          subtitle="Test your threat-detection instincts against realistic simulated emails. Inspect headers, evaluate sender domains, and make the call."
          badgeVariant="blue"
          theme="light"
        />

        {!completed ? (
          <div className="space-y-5">
            {/* Scenario Progress Bar */}
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#E8E6DF] border border-black/10 text-xs font-mono text-[#555550] shadow-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF5500]" />
                <span className="text-[#0C0C0C] font-bold">SCENARIO 0{currentIndex + 1} OF 0{phishingScenarios.length}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#0C0C0C] font-bold">SCORE: {score}/{currentIndex + (userChoice !== null ? 1 : 0)}</span>
                <span className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#555550] border border-black/10">
                  DIFFICULTY: {currentScenario.difficulty}
                </span>
              </div>
            </div>

            {/* Email Client Simulation Container */}
            <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 shadow-sm overflow-hidden">
              
              {/* Fake Email Window Header */}
              <div className="px-5 py-3 bg-[#FFFFFF] border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-[#555550] ml-2 font-bold">MAIL CLIENT // INBOX PREVIEW</span>
                </div>
                <span className="text-xs font-mono text-[#555550]">{currentScenario.timestamp}</span>
              </div>

              {/* Email Metadata Headers */}
              <div className="p-5 border-b border-black/10 space-y-1.5 text-xs sm:text-sm bg-[#FFFFFF]">
                <div className="flex items-start gap-2">
                  <span className="font-mono text-[#555550] w-16 shrink-0 font-semibold">From:</span>
                  <div className="text-[#0C0C0C]">
                    <strong className="text-[#0C0C0C]">{currentScenario.senderName}</strong>{' '}
                    <span className="font-mono text-xs text-[#555550]">&lt;{currentScenario.senderEmail}&gt;</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-mono text-[#555550] w-16 shrink-0 font-semibold">Subject:</span>
                  <span className="font-semibold text-[#0C0C0C]">{currentScenario.subject}</span>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-5 sm:p-7 space-y-4 bg-[#FFFFFF] text-sm text-[#0C0C0C] font-sans leading-relaxed">
                <div 
                  className="max-w-none text-[#0C0C0C] text-sm"
                  dangerouslySetInnerHTML={{ __html: currentScenario.bodyHtml }} 
                />
              </div>

              {/* Decision Section */}
              <div className="p-5 bg-[#E8E6DF] border-t border-black/10">
                {userChoice === null ? (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs font-mono text-[#555550] font-bold uppercase">
                      Is this email legitimate or a phishing attack?
                    </span>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => handleAnswer('Safe')}
                        className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-[#FFFFFF] hover:bg-emerald-50 border border-black/10 hover:border-emerald-500/40 text-[#0C0C0C] hover:text-emerald-700 font-bold font-mono text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>LEGITIMATE / SAFE</span>
                      </button>

                      <button
                        onClick={() => handleAnswer('Suspicious')}
                        className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-rose-700 text-white font-bold font-mono text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>SUSPICIOUS / PHISHING</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Feedback Card */
                  <div className={`p-4 rounded-xl border space-y-2.5 animate-fadeIn ${
                    isCurrentCorrect
                      ? 'bg-emerald-50/90 border-emerald-500/30 text-[#0C0C0C]'
                      : 'bg-rose-50/90 border-rose-500/30 text-[#0C0C0C]'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-display font-bold text-sm">
                        {isCurrentCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                        )}
                        <span className={isCurrentCorrect ? 'text-emerald-700 font-bold' : 'text-[#DC2626] font-bold'}>
                          {isCurrentCorrect ? 'CORRECT CALL!' : 'INCORRECT CALL.'}
                        </span>
                      </div>

                      <button
                        onClick={handleNext}
                        className="px-3.5 py-1.5 rounded-md bg-[#FF5500] hover:bg-[#FF661A] text-white font-bold font-mono text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <span>{currentIndex + 1 < phishingScenarios.length ? 'Next Email' : 'View Results'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-[#0C0C0C] font-sans leading-relaxed">
                      {currentScenario.explanation}
                    </p>

                    {currentScenario.redFlags.length > 0 && (
                      <div className="pt-2 border-t border-black/10 text-xs font-mono text-[#555550]">
                        <strong className="text-[#0C0C0C]">Key Indicators: </strong>
                        {currentScenario.redFlags.join(', ')}
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        ) : (
          /* Quiz Completed Screen */
          <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-black/10 flex items-center justify-center mx-auto shadow-xs">
              <Award className="w-8 h-8 text-[#FF5500]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-[#FF5500] font-bold uppercase tracking-wider">
                SIMULATION DRILL COMPLETED
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-[#0C0C0C]">
                Your Accuracy Score: {score} of {phishingScenarios.length} ({scorePercentage}%)
              </h3>
              <p className="text-sm text-[#555550] max-w-md mx-auto font-sans">
                {scorePercentage >= 80 
                  ? 'Outstanding vigilance! You spotted high-urgency decoys, mismatched domains, and credential harvesters.'
                  : 'Good effort! Review the red flags above to refine your instincts against subtle spear-phishing.'}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={handleReset}
                className="btn-tactile btn-accent px-6 py-2.5 text-xs font-mono font-bold inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Phishing Quiz</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

