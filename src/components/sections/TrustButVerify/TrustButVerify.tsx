import React, { useState } from 'react';
import { CheckCircle2, ShieldAlert, ArrowDown, ExternalLink, PhoneCall, Globe, MessageSquare } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

interface VerifyProtocol {
  id: string;
  situation: string;
  source: string;
  dangerVector: string;
  howToVerify: string;
  goldenRule: string;
}

const VERIFY_PROTOCOLS: VerifyProtocol[] = [
  {
    id: 'bank-email',
    situation: 'Urgent Bank Alert Email',
    source: 'Bank Fraud Department',
    dangerVector: 'Cloned login page capturing account numbers and ATM PINs.',
    howToVerify: 'Do NOT click the email link. Open your bank mobile app directly or call the customer service phone number printed on the physical back of your debit card.',
    goldenRule: 'Banks will never send urgent emails demanding your full password or ATM PIN.'
  },
  {
    id: 'college-msg',
    situation: 'Campus IT Password Warning',
    source: 'University IT Helpdesk',
    dangerVector: 'Harvesting university SSO portal credentials to access student loans and LMS.',
    howToVerify: 'Check the sender domain—must end in `.edu`. Open your official university student portal bookmark directly or visit the campus IT help desk in person.',
    goldenRule: 'Campus IT never threatens sudden 2-hour portal deletion via external .net/.xyz links.'
  },
  {
    id: 'job-offer',
    situation: 'High-Paying Remote Job Offer',
    source: 'Unsolicited Recruiter DM',
    dangerVector: 'Advance-fee deposit scam or downloading a "test assessment" containing trojans.',
    howToVerify: 'Search the hiring company\'s official careers portal to verify if the job requisition ID actually exists. Never pay for software deposits or background checks.',
    goldenRule: 'Legitimate employers never charge candidates money for interviews or equipment deposits.'
  },
  {
    id: 'social-dm',
    situation: 'Friend Asking for Urgent Money',
    source: 'Compromised Instagram / WhatsApp Account',
    dangerVector: 'Hacker posing as your real friend asking for instant gift cards or wire transfer.',
    howToVerify: 'Call your friend directly on their cell phone or meet them in person to verbally confirm the request before sending any money.',
    goldenRule: 'Always verify unexpected financial requests via an out-of-band secondary voice channel.'
  },
  {
    id: 'payment-req',
    situation: 'CEO / Vendor Wire Transfer Request',
    source: 'Executive Email Display Spoof',
    dangerVector: 'Business Email Compromise (BEC) redirecting vendor invoice payments to mule accounts.',
    howToVerify: 'Perform a secondary voice verification using a known, pre-established phone number on file—not the phone number listed in the suspicious email signature.',
    goldenRule: 'Dual-custody verification is mandatory for altering vendor bank routing numbers.'
  }
];

export const TrustButVerify: React.FC = () => {
  const [selectedProtocolId, setSelectedProtocolId] = useState<string>('bank-email');
  const activeProtocol = VERIFY_PROTOCOLS.find(p => p.id === selectedProtocolId) || VERIFY_PROTOCOLS[0];

  const handleSelect = (id: string) => {
    playSound('pop');
    setSelectedProtocolId(id);
  };

  return (
    <section id="trust-verify" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="DEFENSIVE SOP PROTOCOL"
          title="TRUST BUT VERIFY"
          subtitle="The golden rule of digital defense: Never trust unexpected incoming communications at face value. Always verify through an independent, trusted secondary channel."
          glowColor="emerald"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Common Situations Stepper */}
          <div className="lg:col-span-5 space-y-3">
            {VERIFY_PROTOCOLS.map((p) => {
              const isSelected = p.id === selectedProtocolId;

              return (
                <button
                  key={p.id}
                  onClick={() => handleSelect(p.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-neon-emerald scale-[1.02]'
                      : 'bg-cyber-navy/80 border-slate-800 text-slate-300 hover:border-emerald-500/30'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">
                      {p.source}
                    </span>
                    <h4 className="text-sm font-display font-bold text-white">
                      {p.situation}
                    </h4>
                  </div>

                  <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-black/40 border border-current text-emerald-300">
                    VERIFY &rarr;
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: How to Verify Protocol Guide */}
          <div className="lg:col-span-7 rounded-2xl bg-cyber-navy/95 border border-emerald-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                  VERIFICATION RUNBOOK
                </span>
                <h3 className="text-2xl font-display font-extrabold text-white mt-0.5">
                  {activeProtocol.situation}
                </h3>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm font-sans">
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1">
                <span className="text-[11px] font-mono text-rose-400 font-bold uppercase block">
                  Associated Deception Risk:
                </span>
                <p className="text-slate-200 leading-relaxed font-sans">
                  {activeProtocol.dangerVector}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
                <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Exactly How to Verify It Safely:
                </span>
                <p className="text-emerald-100 font-sans leading-relaxed text-xs sm:text-sm">
                  {activeProtocol.howToVerify}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-sans text-blue-300">
                <strong className="font-mono text-white">Golden Defensive Rule: </strong>
                {activeProtocol.goldenRule}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
