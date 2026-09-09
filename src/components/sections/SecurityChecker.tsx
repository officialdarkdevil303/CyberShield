import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ShieldCheck, ShieldAlert, CheckCircle2, RotateCcw, AlertTriangle, ArrowRight, Check, Award, Lock, Key } from 'lucide-react';
import { securityQuestions, SecurityQuestion } from '../../data/securityQuestions';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const SecurityChecker: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const totalQuestions = securityQuestions.length;
  const currentQ = securityQuestions[currentStep];

  const handleSelectOption = (points: number) => {
    playSound('click');
    const updated = { ...selectedAnswers, [currentQ.id]: points };
    setSelectedAnswers(updated);

    if (currentStep + 1 < totalQuestions) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
      playSound('success');
      // Trigger confetti if high score
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#3b82f6', '#10b981', '#818cf8']
      });
    }
  };

  const calculateScore = () => {
    const rawTotal = Object.values(selectedAnswers).reduce((sum, val) => sum + val, 0);
    // Max possible points: 25+25+15+15+10+10 = 100
    return Math.min(100, Math.max(0, rawTotal));
  };

  const getScoreRating = (score: number) => {
    if (score >= 85) {
      return {
        label: 'FORTRESS POSTURE',
        color: 'emerald',
        badge: 'HARDENED & RESILIENT',
        desc: 'Outstanding digital hygiene! Your layered defenses make you an exceptionally tough target for cybercriminals.'
      };
    } else if (score >= 65) {
      return {
        label: 'MODERATE POSTURE',
        color: 'cyan',
        badge: 'DEFENSIVE BUT VULNERABLE',
        desc: 'Good foundational security, but critical blindspots remain that attackers could exploit.'
      };
    } else if (score >= 40) {
      return {
        label: 'ELEVATED RISK',
        color: 'amber',
        badge: 'ACTION REQUIRED',
        desc: 'Your posture contains vulnerabilities that expose your accounts and identity to standard automated attacks.'
      };
    } else {
      return {
        label: 'CRITICAL VULNERABILITY',
        color: 'rose',
        badge: 'IMMEDIATE AUDIT NEEDED',
        desc: 'Severe exposure to credential compromise and ransomware. Implement the urgent defense steps below.'
      };
    }
  };

  const handleReset = () => {
    playSound('pop');
    setSelectedAnswers({});
    setCurrentStep(0);
    setShowResults(false);
  };

  const score = showResults ? calculateScore() : 0;
  const rating = showResults ? getScoreRating(score) : null;

  // Gather personalized recommendations for questions where user didn't get top marks
  const recommendations = securityQuestions
    .filter((q) => {
      const maxPts = Math.max(...q.options.map((o) => o.points));
      const userPts = selectedAnswers[q.id] ?? 0;
      return userPts < maxPts;
    })
    .map((q) => ({
      category: q.category,
      priority: q.priority,
      text: q.recommendationIfLow
    }));

  return (
    <section id="checker" className="relative py-24 bg-cyber-dark/80 border-t border-blue-500/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Self-Audit Tool"
          title="SECURITY SCORE CHECKER"
          subtitle="Run an instant, client-side digital hygiene checkup. Answer 6 practical questions to calculate your Cyber Posture Score and receive tailored defense recommendations."
          glowColor="emerald"
        />

        {!showResults ? (
          /* Question Form Card */
          <div className="rounded-2xl bg-cyber-navy/95 border border-blue-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
            {/* Progress Header */}
            <div className="flex items-center justify-between border-b border-blue-500/20 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40">
                  {currentQ.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  QUESTION {currentStep + 1} OF {totalQuestions}
                </span>
              </div>

              {/* Step indicator pills */}
              <div className="flex items-center gap-1.5">
                {securityQuestions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === currentStep
                        ? 'bg-blue-400 w-6'
                        : idx < currentStep
                        ? 'bg-emerald-400'
                        : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Title & Context */}
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-snug">
                {currentQ.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                {currentQ.description}
              </p>
            </div>

            {/* Options List */}
            <div className="space-y-3 pt-2">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.points)}
                  onMouseEnter={() => playSound('hover')}
                  className="w-full text-left p-4 rounded-xl bg-cyber-slate/40 border border-slate-700 hover:border-blue-400 hover:bg-cyber-navy/90 text-slate-200 hover:text-white transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1 pr-4">
                    <div className="text-sm font-bold text-white group-hover:text-blue-300 font-display">
                      {opt.label}
                    </div>
                    <div className="text-xs text-slate-400 font-sans">
                      {opt.description}
                    </div>
                  </div>

                  <div className="w-6 h-6 rounded-full border border-slate-600 group-hover:border-blue-400 group-hover:bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-blue-400 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>

            {/* Privacy notice footer */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>🔒 100% Client-side evaluation. Zero personal data collected.</span>
              <span>CyberShield Audit Protocol</span>
            </div>
          </div>
        ) : (
          /* Results Card with Dynamic Score Radial */
          <div className="rounded-2xl bg-cyber-navy/95 border border-blue-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-blue-500/20 pb-8">
              {/* Left: Score Gauge */}
              <div className="md:col-span-5 flex flex-col items-center justify-center text-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#1e293b"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke={score >= 75 ? '#10b981' : score >= 50 ? '#38bdf8' : '#ef4444'}
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * score) / 100}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-display font-extrabold text-white">
                      {score}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">OUT OF 100</span>
                  </div>
                </div>

                <div className="mt-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      rating?.color === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : rating?.color === 'cyan'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                        : rating?.color === 'amber'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {rating?.badge}
                  </span>
                </div>
              </div>

              {/* Right: Evaluation Context */}
              <div className="md:col-span-7 space-y-3">
                <div className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                  SECURITY ASSESSMENT SUMMARY
                </div>
                <h3 className="text-2xl font-display font-extrabold text-white">
                  {rating?.label}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {rating?.desc}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleReset}
                    onMouseEnter={() => playSound('hover')}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-slate-200 text-xs font-mono font-bold flex items-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RE-AUDIT POSTURE</span>
                  </button>

                  <a
                    href="#prevention"
                    onClick={() => playSound('click')}
                    className="px-4 py-2 rounded-xl bg-blue-500 text-slate-950 font-bold text-xs font-mono hover:bg-blue-400 transition-colors flex items-center gap-2"
                  >
                    <span>EXPLORE 9 DEFENSE PILLARS</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Tailored Recommendations List */}
            {recommendations.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Personalized Defense Action Plan ({recommendations.length})
                  </h4>
                  <span className="text-xs font-mono text-slate-500">PRIORITIZED REMEDIATION</span>
                </div>

                <div className="space-y-2.5">
                  {recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                    >
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                          rec.priority === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        }`}
                      >
                        {rec.priority}
                      </span>
                      <span>{rec.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center text-xs text-emerald-300 font-mono">
                🎉 No critical vulnerabilities detected! Maintain your current automated updates and MFA protocols.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
