import React, { useState } from 'react';
import { Eye, Shield, AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, RefreshCw, Lock, Terminal, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { CYBER_MIRROR_QUESTIONS, CyberMirrorQuestion } from '../../../data/cyberMirrorData';
import { playSound } from '../../../utils/audio';

export const CyberMirror: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isAnalyzed, setIsAnalyzed] = useState<boolean>(false);

  const handleSelectOption = (questionId: string, points: number) => {
    playSound('click');
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const calculateExposure = () => {
    playSound('scan');
    setIsAnalyzed(true);
  };

  // Dimensions computation
  const accountScore = Math.round(((answers['cm-1'] ?? 5) + (answers['cm-2'] ?? 5)) * 5); // 0 to 100
  const phishingScore = Math.round((answers['cm-3'] ?? 5) * 10);
  const privacyScore = Math.round(((answers['cm-4'] ?? 5) + (answers['cm-6'] ?? 5)) * 5);
  const deviceScore = Math.round((answers['cm-5'] ?? 5) * 10);

  const scores = [
    { label: 'ACCOUNT SECURITY', score: accountScore, category: 'Account' },
    { label: 'PHISHING AWARENESS', score: phishingScore, category: 'Phishing' },
    { label: 'PRIVACY HABITS', score: privacyScore, category: 'Privacy' },
    { label: 'DEVICE SECURITY', score: deviceScore, category: 'Device' }
  ];

  const sortedScores = [...scores].sort((a, b) => b.score - a.score);
  const strongest = sortedScores[0];
  const weakest = sortedScores[sortedScores.length - 1];

  const answeredCount = Object.keys(answers).length;

  return (
    <section id="cyber-mirror" className="editorial-light-section relative py-24 border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="ATTACKER PERSPECTIVE DIAGNOSTIC"
          title="CYBER MIRROR"
          subtitle="See what an attacker might notice about your digital habits. An educational privacy assessment revealing your digital exposure from an adversary's viewpoint."
          glowColor="purple"
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Habit Questions */}
          <div className="lg:col-span-7 space-y-4">
            {CYBER_MIRROR_QUESTIONS.map((q, idx) => {
              const selectedPoints = answers[q.id];

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 glass-panel ${
                    selectedPoints !== undefined
                      ? 'bg-cyber-navy/95 border-purple-500/40'
                      : 'bg-cyber-navy/80 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 uppercase">
                      HABIT {idx + 1}: {q.label}
                    </span>
                    {selectedPoints !== undefined && (
                      <span className="text-[10px] font-mono text-purple-400 font-bold">
                        ✓ Selected
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-white font-display font-bold">
                    {q.question}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = selectedPoints === opt.points;

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(q.id, opt.points)}
                          className={`w-full p-3 rounded-xl border text-left text-xs font-sans transition-all flex flex-col gap-1 ${
                            isPicked
                              ? 'bg-purple-500/20 border-purple-400 text-purple-200 shadow-neon-purple font-semibold'
                              : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-purple-500/30 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isPicked ? 'border-purple-400 bg-purple-400' : 'border-slate-600'
                              }`}
                            >
                              {isPicked && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                            </span>
                            <span>{opt.text}</span>
                          </div>

                          {isPicked && (
                            <div className="text-[10px] font-mono text-slate-300 pl-5 pt-1 border-t border-white/10 mt-1 flex items-start gap-1">
                              <Terminal className="w-3 h-3 text-blue-400 shrink-0 mt-0.5" />
                              <span><strong>Adversary Recon Insight: </strong>{opt.attackerInsight}</span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {!isAnalyzed && (
              <button
                onClick={calculateExposure}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white font-display font-extrabold text-sm shadow-neon-purple transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Eye className="w-4 h-4" />
                <span>GENERATE DIGITAL EXPOSURE ANALYSIS ({answeredCount}/6 COMPLETED)</span>
              </button>
            )}
          </div>

          {/* Right Column: Fictional Digital Exposure Visualization Card */}
          <div className="lg:col-span-5 rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block">
                  ADVERSARIAL RECON VIEW
                </span>
                <h4 className="text-xl font-display font-extrabold text-white">
                  YOUR DIGITAL EXPOSURE
                </h4>
              </div>
              <Eye className="w-6 h-6 text-purple-400 animate-pulse" />
            </div>

            {/* Exposure Score Bars */}
            <div className="space-y-4 font-mono text-xs">
              {scores.map((s, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-300 font-bold">{s.label}</span>
                    <span className="text-purple-300 font-bold">{s.score}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-400 rounded-full transition-all duration-700 shadow-neon-purple"
                      style={{ width: `${s.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Strongest Defense & Biggest Weakness */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/30 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold text-xs uppercase">
                  <Shield className="w-4 h-4" /> Your Strongest Defense:
                </div>
                <div className="text-white font-bold font-display">{strongest.label} ({strongest.score}%)</div>
                <p className="text-emerald-200 font-sans text-[11px] leading-relaxed">
                  Adversaries find this vector significantly hardened against automated brute-force attacks.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/25 border border-rose-500/30 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-rose-400 font-mono font-bold text-xs uppercase">
                  <AlertTriangle className="w-4 h-4" /> Your Biggest Weakness:
                </div>
                <div className="text-white font-bold font-display">{weakest.label} ({weakest.score}%)</div>
                <p className="text-rose-200 font-sans text-[11px] leading-relaxed">
                  This habit creates the largest attack surface for social engineering and credential exploitation.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>* Educational self-assessment only</span>
              {isAnalyzed && (
                <button
                  onClick={() => {
                    playSound('click');
                    setAnswers({});
                    setIsAnalyzed(false);
                  }}
                  className="text-blue-400 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
