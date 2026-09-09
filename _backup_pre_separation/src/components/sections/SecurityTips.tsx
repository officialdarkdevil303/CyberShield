import React, { useState } from 'react';
import { KeyRound, ShieldCheck, RefreshCw, AlertOctagon, FileQuestion, HardDrive, Wifi, Lock, Activity, GraduationCap, ChevronDown, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

interface RuleItem {
  id: number;
  title: string;
  ruleTag: string;
  summary: string;
  actionGuide: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SecurityTips: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const rules: RuleItem[] = [
    {
      id: 1,
      title: 'Use Strong, Unique Passwords',
      ruleTag: 'Identity',
      summary: 'Never reuse passwords across personal, banking, or academic accounts. Use 16+ character passphrases.',
      actionGuide: 'Deploy a password manager (e.g. Bitwarden) to generate and auto-fill cryptographic passwords for every account.',
      icon: KeyRound,
    },
    {
      id: 2,
      title: 'Enable Multi-Factor Authentication (MFA)',
      ruleTag: 'Access Control',
      summary: 'MFA blocks 99% of automated account takeover attempts even if your password is leaked.',
      actionGuide: 'Prioritize Authenticator Apps (TOTP) or Hardware Security Keys (FIDO2) over SMS text codes.',
      icon: ShieldCheck,
    },
    {
      id: 3,
      title: 'Keep All Software & OS Updated',
      ruleTag: 'Vulnerability',
      summary: 'Software patches seal known zero-day vulnerabilities exploited by automated malware toolkits.',
      actionGuide: 'Enable Automatic Updates in Windows, macOS, iOS, Android, and all installed web browsers.',
      icon: RefreshCw,
    },
    {
      id: 4,
      title: 'Never Trust Unexpected Links',
      ruleTag: 'Phishing',
      summary: 'Hover over hyperlinks to inspect destination URLs before clicking. Beware of lookalike domains.',
      actionGuide: 'When receiving urgent emails from banks or services, navigate to the official website manually via your browser bookmark.',
      icon: AlertOctagon,
    },
    {
      id: 5,
      title: 'Avoid Unknown Email Attachments',
      ruleTag: 'Malware',
      summary: 'Malicious scripts hide inside disguised PDFs, Word macros, ISO disk images, and ZIP files.',
      actionGuide: 'Scan unsolicited files on VirusTotal before opening and disable macro execution in Office documents.',
      icon: FileQuestion,
    },
    {
      id: 6,
      title: 'Maintain 3-2-1 Automated Backups',
      ruleTag: 'Resilience',
      summary: 'Backups provide complete immunity against ransomware extortion and catastrophic hardware loss.',
      actionGuide: 'Keep 3 copies of important data on 2 different storage media types, with 1 offline or immutable cloud copy.',
      icon: HardDrive,
    },
    {
      id: 7,
      title: 'Secure Your Wi-Fi & Home Network',
      ruleTag: 'Network',
      summary: 'Change default router credentials and activate WPA3/WPA2-AES encryption on all wireless networks.',
      actionGuide: 'Always connect through an encrypted VPN when using open airport, cafe, or hotel public Wi-Fi.',
      icon: Wifi,
    },
    {
      id: 8,
      title: 'Lock Your Devices When Stepping Away',
      ruleTag: 'Physical',
      summary: 'Unattended unlocked laptops in libraries, offices, or dorms allow instant physical compromise.',
      actionGuide: 'Get in the habit of pressing Win+L (Windows) or Cmd+Ctrl+Q (macOS) whenever leaving your desk.',
      icon: Lock,
    },
    {
      id: 9,
      title: 'Regularly Review Account Activity',
      ruleTag: 'Audit',
      summary: 'Check active login sessions and authorized apps across Google, Microsoft, Apple, and social media.',
      actionGuide: 'Revoke old OAuth app tokens and terminate unfamiliar remote sessions from your account security dashboard.',
      icon: Activity,
    },
    {
      id: 10,
      title: 'Stay Informed About Emerging Threats',
      ruleTag: 'Education',
      summary: 'Attackers evolve techniques with generative AI. Continuous awareness empowers defensive instinct.',
      actionGuide: 'Follow authoritative cybersecurity portals (CISA alerts, BleepingComputer) and share tips with family.',
      icon: GraduationCap,
    },
  ];

  const handleToggle = (id: number) => {
    playSound('pop');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="tips" className="relative py-24 bg-cyber-void border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Essential Cyber Hygiene"
          title="10 RULES OF DIGITAL SAFETY"
          subtitle="Foundational security rules that form an impenetrable personal perimeter against modern cyber threats. Click any rule for actionable guidelines."
          glowColor="cyan"
        />

        {/* 10 Rules Numbered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map((rule) => {
            const Icon = rule.icon;
            const isExpanded = expandedId === rule.id;
            return (
              <div
                key={rule.id}
                onClick={() => handleToggle(rule.id)}
                className={`rounded-2xl border transition-all duration-300 p-5 cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-cyber-navy/95 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                    : 'bg-cyber-slate/30 border-slate-700/60 hover:border-cyan-500/40 hover:bg-cyber-navy/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono font-bold text-xs flex items-center justify-center">
                        {rule.id < 10 ? `0${rule.id}` : rule.id}
                      </span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {rule.ruleTag}
                      </span>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-cyan-400 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-white mb-1.5">
                    {rule.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {rule.summary}
                  </p>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-3 border-t border-slate-800 space-y-2 animate-fadeIn">
                    <div className="flex items-start gap-2 text-xs text-cyan-300 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Action Step: </strong>{rule.actionGuide}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
