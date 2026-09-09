import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, RefreshCw, Sparkles, Key, Lock, Smartphone, EyeOff, Fish, HardDrive } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

interface AuditQuestion {
  id: string;
  category: 'PASSWORDS' | 'MFA' | 'DEVICE' | 'PRIVACY' | 'PHISHING' | 'BACKUPS';
  icon: string;
  question: string;
  options: {
    text: string;
    points: number; // 0 to 20
  }[];
}

const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'q1',
    category: 'PASSWORDS',
    icon: 'Key',
    question: 'How do you generate and manage your online account passwords?',
    options: [
      { text: 'I use unique, generated 16+ char passphrases stored in a password manager.', points: 20 },
      { text: 'I use a few variations of 2-3 passwords memorized in my head.', points: 8 },
      { text: 'I reuse the same master password across almost all my accounts.', points: 0 }
    ]
  },
  {
    id: 'q2',
    category: 'MFA',
    icon: 'Lock',
    question: 'Where do you have Multi-Factor Authentication (MFA / 2FA) enabled?',
    options: [
      { text: 'On all my primary email, banking, social, and cloud accounts using Authenticator Apps / Security Keys.', points: 20 },
      { text: 'Only on my banking app via SMS text messages.', points: 10 },
      { text: 'I don’t use 2FA anywhere because it feels inconvenient.', points: 0 }
    ]
  },
  {
    id: 'q3',
    category: 'DEVICE',
    icon: 'Smartphone',
    question: 'How do you handle software updates on your laptop and smartphone?',
    options: [
      { text: 'Automatic updates are turned ON and I restart immediately when patches arrive.', points: 20 },
      { text: 'I delay updates for weeks or months until forced.', points: 8 },
      { text: 'I disable updates entirely and ignore security notices.', points: 0 }
    ]
  },
  {
    id: 'q4',
    category: 'PRIVACY',
    icon: 'EyeOff',
    question: 'What is your habit regarding public Wi-Fi networks (cafes, airports)?',
    options: [
      { text: 'I always enable a trusted VPN or use my cellular hotspot for sensitive work.', points: 20 },
      { text: 'I use public Wi-Fi but try to only visit HTTPS websites.', points: 10 },
      { text: 'I connect to any open unencrypted Wi-Fi and log into my accounts freely.', points: 0 }
    ]
  },
  {
    id: 'q5',
    category: 'PHISHING',
    icon: 'Fish',
    question: 'When receiving an urgent email with a link claiming your account is locked:',
    options: [
      { text: 'I never click the link. I open a new tab and navigate to the official domain directly.', points: 20 },
      { text: 'I click the link to see if the website looks authentic before typing anything.', points: 6 },
      { text: 'I immediately enter my credentials to avoid account closure.', points: 0 }
    ]
  },
  {
    id: 'q6',
    category: 'BACKUPS',
    icon: 'HardDrive',
    question: 'How do you back up your important photos, documents, and files?',
    options: [
      { text: 'I follow the 3-2-1 rule: cloud backup plus an offline external hard drive snapshot.', points: 20 },
      { text: 'I rely solely on default cloud sync (Google Drive / iCloud / OneDrive).', points: 12 },
      { text: 'I have no backups. All my files exist only on my current device.', points: 0 }
    ]
  }
];

export const CyberReadiness: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  const handleSelectAnswer = (questionId: string, points: number) => {
    playSound('click');
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const calculateScore = () => {
    playSound('success');
    setIsCalculated(true);
  };

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === AUDIT_QUESTIONS.length;

  const totalPoints = Object.values(answers).reduce((acc, p) => acc + p, 0);
  const maxPoints = AUDIT_QUESTIONS.length * 20; // 120
  const overallPercentage = Math.round((totalPoints / maxPoints) * 100);

  const getCategoryScore = (category: AuditQuestion['category']) => {
    const q = AUDIT_QUESTIONS.find(item => item.category === category);
    if (!q || answers[q.id] === undefined) return 0;
    return Math.round((answers[q.id] / 20) * 100);
  };

  return (
    <section id="cyber-readiness" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-emerald-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="PERSONAL DEFENSE AUDIT"
          title="HOW CYBER-READY ARE YOU?"
          subtitle="Answer 6 quick questions to generate your personalized Cyber Profile. Audit your password habits, MFA posture, device hygiene, and disaster backup readiness."
          glowColor="emerald"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 6 Audit Questions */}
          <div className="lg:col-span-7 space-y-4">
            {AUDIT_QUESTIONS.map((q, idx) => {
              const selectedPoints = answers[q.id];

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 glass-panel ${
                    selectedPoints !== undefined
                      ? 'bg-cyber-navy/95 border-emerald-500/40'
                      : 'bg-cyber-navy/80 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 uppercase">
                      PILLAR 0{idx + 1}: {q.category}
                    </span>
                    {selectedPoints !== undefined && (
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        ✓ Answered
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
                          onClick={() => handleSelectAnswer(q.id, opt.points)}
                          className={`w-full p-2.5 sm:p-3 rounded-xl border text-left text-xs font-sans transition-all flex items-center gap-2.5 ${
                            isPicked
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-neon-emerald font-semibold'
                              : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-emerald-500/30 hover:text-white'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isPicked ? 'border-emerald-400 bg-emerald-400' : 'border-slate-600'
                            }`}
                          >
                            {isPicked && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {!isCalculated && (
              <div className="pt-2">
                <button
                  onClick={calculateScore}
                  disabled={!isComplete}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 disabled:opacity-40 text-slate-950 font-display font-extrabold text-sm shadow-neon-emerald transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>GENERATE YOUR CYBER PROFILE ({answeredCount}/6 COMPLETED)</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Visual Cyber Profile Output Card */}
          <div className="lg:col-span-5 rounded-2xl bg-cyber-navy/95 border border-emerald-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                  SECURITY TELEMETRY
                </span>
                <h4 className="text-xl font-display font-extrabold text-white">
                  YOUR CYBER PROFILE
                </h4>
              </div>
              <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>

            {/* Overall Score Circle / Bar */}
            <div className="p-5 rounded-xl bg-slate-950/90 border border-slate-800 text-center space-y-2">
              <div className="text-[11px] font-mono text-slate-400 uppercase">
                OVERALL SECURITY READINESS
              </div>
              <div className="text-4xl font-display font-extrabold text-white">
                {isCalculated ? `${overallPercentage}%` : '-- %'}
              </div>
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {isCalculated
                  ? overallPercentage >= 80
                    ? '🛡 FORTIFIED DEFENDER'
                    : overallPercentage >= 50
                    ? '⚠ MODERATE POSTURE — GAPS DETECTED'
                    : '🚨 HIGH EXPOSURE — UPGRADE RECOMMENDED'
                  : 'Complete all 6 questions to calculate'}
              </div>
            </div>

            {/* 6 Dimension Breakdown Progress Bars */}
            <div className="space-y-3 pt-1">
              <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                Category Score Breakdown:
              </span>

              {[
                { label: 'PASSWORDS', score: getCategoryScore('PASSWORDS') },
                { label: 'MFA HARDENING', score: getCategoryScore('MFA') },
                { label: 'DEVICE HYGIENE', score: getCategoryScore('DEVICE') },
                { label: 'NETWORK PRIVACY', score: getCategoryScore('PRIVACY') },
                { label: 'PHISHING DEFENSE', score: getCategoryScore('PHISHING') },
                { label: 'BACKUP RESILIENCE', score: getCategoryScore('BACKUPS') }
              ].map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">{cat.label}</span>
                    <span className="text-emerald-400 font-bold">
                      {isCalculated ? `${cat.score}%` : '--'}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-700 shadow-neon-emerald"
                      style={{ width: isCalculated ? `${cat.score}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Personalized Recommendations */}
            {isCalculated && (
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs font-sans animate-fadeIn">
                <span className="font-mono text-[10px] text-cyan-300 font-bold uppercase block">
                  Personalized Defense Tip:
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {overallPercentage >= 80
                    ? 'Outstanding! You adhere to industry-standard defense habits. Consider upgrading to FIDO2 passkeys and running offline backup snapshots.'
                    : 'Priority recommendation: Install a password manager to eliminate password reuse and turn on Authenticator App 2FA on your primary email.'}
                </p>
              </div>
            )}

            <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800 flex items-center justify-between">
              <span>Zero-Storage Client Audit</span>
              {isCalculated && (
                <button
                  onClick={() => {
                    playSound('click');
                    setAnswers({});
                    setIsCalculated(false);
                  }}
                  className="text-slate-400 hover:text-white"
                >
                  Reset Audit
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
