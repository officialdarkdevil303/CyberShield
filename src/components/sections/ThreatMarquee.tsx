import React from 'react';
import { Shield, AlertTriangle, Lock, Key, Radio, Terminal, Server, Cpu, Fingerprint, EyeOff } from 'lucide-react';
import { playSound } from '../../utils/audio';

const THREAT_ROW_1 = [
  { label: 'PHISHING', desc: 'Deceptive Social Vectors', icon: EyeOff, tag: '01' },
  { label: 'RANSOMWARE', desc: 'Cryptographic Lockers', icon: Lock, tag: '02' },
  { label: 'ZERO-DAY CVE', desc: 'Unpatched Exploits', icon: AlertTriangle, tag: '03' },
  { label: 'IDENTITY SPOOFING', desc: 'Session Hijacking', icon: Fingerprint, tag: '04' },
  { label: 'SUPPLY CHAIN', desc: 'Dependency Poisoning', icon: Server, tag: '05' },
];

const THREAT_ROW_2 = [
  { label: 'CREDENTIAL STUFFING', desc: 'Automated Auth Spams', icon: Key, tag: '06' },
  { label: 'DDoS REFLECTION', desc: 'Amplified Flood Waves', icon: Radio, tag: '07' },
  { label: 'MAN-IN-THE-MIDDLE', desc: 'Traffic Interception', icon: Terminal, tag: '08' },
  { label: 'PRIVILEGE ESCALATION', desc: 'Kernel Vulnerabilities', icon: Cpu, tag: '09' },
  { label: 'ZERO-TRUST DRILL', desc: 'Immutable Defense', icon: Shield, tag: '10' },
];

export const ThreatMarquee: React.FC = () => {
  return (
    <section
      id="threat-marquee"
      className="relative w-full py-12 sm:py-16 bg-[#0C0C0C] border-b border-[#262624] overflow-hidden select-none"
    >
      {/* Editorial Category Label */}
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
          <span>02 // LIVE DEFENSE CATALOG</span>
        </div>
        <span className="text-[11px] font-mono text-[#666662] tracking-wider uppercase">
          CONTINUOUS THREAT MONITORING
        </span>
      </div>

      {/* Row 1: Left to Right Marquee */}
      <div className="relative w-full flex overflow-hidden whitespace-nowrap mb-4">
        <div className="flex gap-4 animate-marquee hover:[animation-play-state:paused]">
          {[...THREAT_ROW_1, ...THREAT_ROW_1, ...THREAT_ROW_1].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`r1-${idx}`}
                onClick={() => playSound('pop')}
                className="inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-[#141414] border border-[#262624] hover:border-[#FF5500] transition-all cursor-pointer group"
              >
                <span className="font-mono text-xs text-[#666662] group-hover:text-[#FF5500] font-bold">
                  {item.tag}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#1C1C1A] flex items-center justify-center text-[#9A9A95] group-hover:text-[#FF5500] transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-extrabold text-base tracking-tight text-[#F2F0EA] group-hover:text-white">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-sans text-[#9A9A95]">
                    {item.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2: Right to Left Marquee */}
      <div className="relative w-full flex overflow-hidden whitespace-nowrap">
        <div className="flex gap-4 animate-marquee-reverse hover:[animation-play-state:paused]">
          {[...THREAT_ROW_2, ...THREAT_ROW_2, ...THREAT_ROW_2].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`r2-${idx}`}
                onClick={() => playSound('pop')}
                className="inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-[#141414] border border-[#262624] hover:border-[#CCFF00] transition-all cursor-pointer group"
              >
                <span className="font-mono text-xs text-[#666662] group-hover:text-[#CCFF00] font-bold">
                  {item.tag}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#1C1C1A] flex items-center justify-center text-[#9A9A95] group-hover:text-[#CCFF00] transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-extrabold text-base tracking-tight text-[#F2F0EA] group-hover:text-white">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-sans text-[#9A9A95]">
                    {item.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
