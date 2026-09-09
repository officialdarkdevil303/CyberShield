import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, RefreshCw, Key, Lock, Smartphone, EyeOff, Fish, HardDrive, ArrowRight } from 'lucide-react';
import { playSound } from '../../../utils/audio';
import { ReadinessShieldAssembly3D } from '../../3d/ReadinessShieldAssembly3D';

interface AuditQuestion {
  id: string;
  category: 'PASSWORDS' | 'MFA' | 'DEVICE' | 'PRIVACY' | 'PHISHING' | 'BACKUPS';
  question: string;
  options: {
    text: string;
    points: number;
  }[];
}

const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'q1',
    category: 'PASSWORDS',
    question: 'How do you generate and manage your online account passwords?',
    options: [
      { text: 'Unique 16+ char passphrases generated and stored in a password manager.', points: 20 },
      { text: 'A few variations of 2-3 passwords memorized in my head.', points: 8 },
      { text: 'Reusing the same master password across almost all my accounts.', points: 0 }
    ]
  },
  {
    id: 'q2',
    category: 'MFA',
    question: 'Where do you have Multi-Factor Authentication (MFA / 2FA) enabled?',
    options: [
      { text: 'All primary email, banking, and cloud accounts with Authenticator / FIDO2 keys.', points: 20 },
      { text: 'Only on my banking app via SMS text messages.', points: 10 },
      { text: 'I don’t use 2FA anywhere because it feels inconvenient.', points: 0 }
    ]
  },
  {
    id: 'q3',
    category: 'DEVICE',
    question: 'How do you handle software updates on your laptop and smartphone?',
    options: [
      { text: 'Automatic updates are active and I restart immediately when patches arrive.', points: 20 },
      { text: 'I delay updates for weeks or months until forced.', points: 8 },
      { text: 'I disable updates entirely and ignore security notices.', points: 0 }
    ]
  },
  {
    id: 'q4',
    category: 'PRIVACY',
    question: 'What is your habit regarding public Wi-Fi networks (cafes, airports)?',
    options: [
      { text: 'I always enable a trusted VPN or cellular hotspot for sensitive work.', points: 20 },
      { text: 'I use public Wi-Fi but try to only visit HTTPS websites.', points: 10 },
      { text: 'I connect to open unencrypted Wi-Fi and log into my accounts freely.', points: 0 }
    ]
  },
  {
    id: 'q5',
    category: 'PHISHING',
    question: 'When receiving an urgent email with a link claiming your account is locked:',
    options: [
      { text: 'I never click the link. I navigate to the official domain directly in a new tab.', points: 20 },
      { text: 'I click the link to see if the website looks authentic before typing anything.', points: 6 },
      { text: 'I immediately enter my credentials to avoid account closure.', points: 0 }
    ]
  },
  {
    id: 'q6',
    category: 'BACKUPS',
    question: 'How do you back up your important photos, documents, and files?',
    options: [
      { text: '3-2-1 rule: cloud backup plus an immutable offline external hard drive snapshot.', points: 20 },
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
  const maxPoints = AUDIT_QUESTIONS.length * 20;
  const overallPercentage = Math.round((totalPoints / maxPoints) * 100);

  return (
    <section id="cyber-readiness" className="editorial-light-section relative py-24 sm:py-32 border-b border-black/10">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>09 // DEFENSE READINESS AUDIT</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#0C0C0C]">
              CYBER READINESS ASSESSMENT
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#555550] max-w-lg leading-relaxed">
            Evaluate your sovereign defense posture. Audit your password practices, MFA enforcement, device hygiene, and disaster backup protocols.
          </p>
        </div>

        {/* Audit Form & Live Assessment Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 6 Audit Questions */}
          <div className="lg:col-span-8 space-y-6">
            {AUDIT_QUESTIONS.map((q, idx) => {
              const selectedPoints = answers[q.id];

              return (
                <div
                  key={q.id}
                  className="p-6 sm:p-7 rounded-2xl bg-[#E8E6DF] border border-black/10 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#555550] font-bold">
                      QUESTION 0{idx + 1} &bull; {q.category}
                    </span>
                    {selectedPoints !== undefined && (
                      <span className="text-xs font-mono text-emerald-700 font-bold">
                        +{selectedPoints} PTS
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-[#0C0C0C]">
                    {q.question}
                  </h3>

                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedPoints === opt.points;

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, opt.points)}
                          className={`w-full text-left p-4 rounded-xl border text-xs font-sans transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-[#0C0C0C] border-[#FF5500] text-white font-semibold shadow-xs'
                              : 'bg-[#FFFFFF] border-black/10 text-[#555550] hover:border-black/25 hover:text-[#0C0C0C]'
                          }`}
                        >
                          <span>{opt.text}</span>
                          <span className={`w-2 h-2 rounded-full ml-3 shrink-0 ${isSelected ? 'bg-[#FF5500]' : 'bg-black/20'}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Score Engine & Progressive 3D Assembling Shield */}
          <div className="lg:col-span-4 space-y-6 sticky top-28">
            
            {/* Progressive 3D Assembling Defense Shield (WOW Moment 05) */}
            <ReadinessShieldAssembly3D
              score={overallPercentage}
              answeredCount={answeredCount}
            />

            <div className="p-6 sm:p-8 rounded-2xl bg-[#E8E6DF] border border-black/10 space-y-6 shadow-sm">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF5500] font-bold">
                AUDIT SCORE ENGINE
              </div>

              {/* Score Display */}
              <div className="p-6 rounded-xl bg-[#FFFFFF] border border-black/10 text-center space-y-2 shadow-xs">
                <div className="text-4xl sm:text-5xl font-display font-black text-[#0C0C0C] tracking-tight">
                  {overallPercentage}%
                </div>
                <div className="text-xs font-mono text-[#555550]">
                  {answeredCount} of {AUDIT_QUESTIONS.length} Questions Answered
                </div>
              </div>

              {/* Posture Classification */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase text-[#555550] font-semibold">READINESS POSTURE:</div>
                <div className="font-display font-bold text-lg text-[#0C0C0C]">
                  {overallPercentage >= 80 ? 'Fortified Zero-Trust' : overallPercentage >= 50 ? 'Moderate Resilience' : 'Vulnerable Posture'}
                </div>
                <p className="text-xs font-sans text-[#555550] leading-relaxed">
                  {overallPercentage >= 80
                    ? 'Outstanding defensive discipline. Your habits significantly minimize your personal exposure surface.'
                    : overallPercentage >= 50
                    ? 'Good baseline hygiene, but high-impact gaps remain in MFA or backup immutability.'
                    : 'Critical exposures detected. You are at elevated risk for automated credential stuffing and phishing takeovers.'}
                </p>
              </div>

              {/* Submit CTA */}
              <button
                type="button"
                disabled={!isComplete}
                onClick={calculateScore}
                className="w-full btn-tactile btn-accent py-3 text-xs font-mono font-bold uppercase tracking-wider disabled:opacity-40 shadow-accent-glow"
              >
                <span>{isCalculated ? 'Recalculate Posture' : 'Lock in Defense Score'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
