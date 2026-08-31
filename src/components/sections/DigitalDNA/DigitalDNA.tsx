import React, { useState } from 'react';
import { Dna, Fingerprint, Shield, Sparkles, RefreshCw, Zap, Award } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

interface Archetype {
  id: string;
  name: string;
  badge: string;
  color: string;
  description: string;
  dnaSequence: string;
  strengths: string[];
}

const ARCHETYPES: Archetype[] = [
  {
    id: 'watchful-defender',
    name: 'THE WATCHFUL DEFENDER',
    badge: 'TOP TIER VIGILANCE',
    color: 'from-cyan-400 to-blue-600',
    description: 'You instinctively question unsolicited urgency, enforce hardware 2FA, and maintain long unique passphrases across all platforms.',
    dnaSequence: '0xCYBER_PASS_MFA_BACKUP_AIRGAP_VERIFIED',
    strengths: ['Phishing Triage', 'FIDO2 Hardware Auth', 'Zero-Trust Mindset']
  },
  {
    id: 'digital-guardian',
    name: 'THE DIGITAL GUARDIAN',
    badge: 'SYSTEM HARDENER',
    color: 'from-emerald-400 to-teal-600',
    description: 'A proactive defender focused on device patching, immutable offline backups, and network encryption on untrusted access points.',
    dnaSequence: '0xDEFENSE_PATCH_BACKUP_VPN_CONTAINED',
    strengths: ['Endpoint Resilience', '3-2-1 Backups', 'Encrypted DNS']
  },
  {
    id: 'threat-spotter',
    name: 'THE THREAT SPOTTER',
    badge: 'COGNITIVE RADAR',
    color: 'from-purple-400 to-pink-600',
    description: 'Expert at spotting typosquatted lookalike URLs, synthetic urgency coercion, and social engineering pretexting.',
    dnaSequence: '0xRECON_DECEPTION_RADAR_SPOTTER_OK',
    strengths: ['URL Domain Parsing', 'Pretext Detection', 'OSINT Defense']
  },
  {
    id: 'careful-explorer',
    name: 'THE CAREFUL EXPLORER',
    badge: 'SECURITY CONSCIOUS',
    color: 'from-amber-400 to-orange-600',
    description: 'Balanced internet navigator with strong password fundamentals and an eagerness to adopt modern passkey defenses.',
    dnaSequence: '0xEXPLORER_PASSWORD_MGR_HYGIENE_ACTIVE',
    strengths: ['Password Manager User', 'App Permission Auditing']
  }
];

export const DigitalDNA: React.FC = () => {
  const [activeArchetypeIdx, setActiveArchetypeIdx] = useState<number>(0);
  const currentArchetype = ARCHETYPES[activeArchetypeIdx];

  const handleNextArchetype = () => {
    playSound('pop');
    setActiveArchetypeIdx((prev) => (prev + 1) % ARCHETYPES.length);
  };

  return (
    <section id="digital-dna" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-purple-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="SECURITY FINGERPRINT"
          title="YOUR DIGITAL DNA"
          subtitle="Generate your unique cybersecurity DNA fingerprint. A futuristic visual archetype reflecting your defensive posture and threat resilience."
          glowColor="purple"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Visual Circular DNA Matrix Canvas */}
          <div className="lg:col-span-6 rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-8 glass-panel shadow-2xl flex flex-col items-center justify-center relative min-h-[420px]">
            {/* Concentric DNA Matrix Circles */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-purple-500/30 flex items-center justify-center animate-spin" style={{ animationDuration: '24s' }}>
              <div className="w-5/6 h-5/6 rounded-full border border-dashed border-cyan-500/30 flex items-center justify-center">
                <div className="w-4/6 h-4/6 rounded-full border border-purple-500/40 flex items-center justify-center">
                  <div className="w-3/6 h-3/6 rounded-full border border-dotted border-emerald-500/40" />
                </div>
              </div>
            </div>

            {/* Glowing Central Fingerprint Core */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none space-y-2">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 p-0.5 shadow-neon-purple flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-purple-300">
                  <Fingerprint className="w-10 h-10 animate-pulse" />
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold text-cyan-300 bg-black/60 px-2 py-0.5 rounded border border-cyan-500/30">
                DNA HASH SYNCHRONIZED
              </span>
            </div>
          </div>

          {/* Right Column: Archetype Profile Card */}
          <div className="lg:col-span-6 rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block">
                  SECURITY PROFILE ARCHETYPE
                </span>
                <h3 className="text-2xl font-display font-extrabold text-white mt-0.5">
                  {currentArchetype.name}
                </h3>
              </div>

              <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 shrink-0">
                {currentArchetype.badge}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {currentArchetype.description}
            </p>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-[11px] text-cyan-300 space-y-1">
              <span className="text-[10px] text-slate-500 block uppercase">Cryptographic DNA Sequence:</span>
              <div className="truncate">{currentArchetype.dnaSequence}</div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                Signature Defensive Superpowers:
              </span>
              <div className="flex flex-wrap gap-2">
                {currentArchetype.strengths.map((str, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-purple-950/40 text-purple-300 border border-purple-500/30 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>{str}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[10px] font-mono text-slate-500">* Educational archetype profile</span>
              <button
                onClick={handleNextArchetype}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 border border-slate-700 text-xs font-mono flex items-center gap-1.5 transition-all"
              >
                <span>Cycle Archetype</span>
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
