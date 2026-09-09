import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ArrowUpRight, 
  AlertTriangle, 
  Lock, 
  Server, 
  Key, 
  Skull, 
  Zap, 
  Activity, 
  ShieldCheck 
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ThreatTrackItem {
  number: string;
  id: string;
  name: string;
  category: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'ELEVATED';
  statLabel: string;
  statValue: string;
  vector: string;
  description: string;
  defenseKey: string;
}

export const ThreatsWeTrack: React.FC = () => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08 });
  const [activeThreatId, setActiveThreatId] = useState<string>('phishing');

  const threats: ThreatTrackItem[] = [
    {
      number: '01',
      id: 'phishing',
      name: 'PHISHING & SOCIAL ENGINEERING',
      category: 'HUMAN & EMAIL VECTOR',
      riskLevel: 'CRITICAL',
      statLabel: 'OF ALL BREACHES INITIATED',
      statValue: '91%',
      vector: 'Spoofed URLs, spear-phishing messages, MFA fatigue traps',
      description: 'Deceptive messages engineered with high psychological urgency designed to trick victims into revealing credentials or approving fraudulent sessions.',
      defenseKey: 'Zero-Trust link scanning, FIDO2 hardware MFA, sender SPF/DKIM verification',
    },
    {
      number: '02',
      id: 'malware',
      name: 'MALWARE & TROJANS',
      category: 'ENDPOINT & CODE VECTOR',
      riskLevel: 'HIGH',
      statLabel: 'NEW MALWARE STRAINS / DAY',
      statValue: '450,000+',
      vector: 'Trojanized installers, macro scripts, malicious attachments',
      description: 'Malicious software disguised as legitimate utilities that silently establishes command-and-control backdoors and keyloggers.',
      defenseKey: 'EDR behavioral telemetry, strict application whitelisting, macro execution blocking',
    },
    {
      number: '03',
      id: 'ransomware',
      name: 'RANSOMWARE & EXTORTION',
      category: 'CRYPTO & ASSET THEFT',
      riskLevel: 'CRITICAL',
      statLabel: 'AVG RECOVERY DOWNTIME',
      statValue: '21 DAYS',
      vector: 'Unpatched RDP, supply-chain infiltration, credential replay',
      description: 'High-speed symmetric encryption engines that lock enterprise assets and exfiltrate proprietary databases for double extortion.',
      defenseKey: '3-2-1 immutable offline backups, strict network segmentation, rapid isolation protocol',
    },
    {
      number: '04',
      id: 'identity',
      name: 'IDENTITY & ACCOUNT TAKEOVER',
      category: 'AUTH & SESSION VECTOR',
      riskLevel: 'HIGH',
      statLabel: 'REUSED CREDENTIAL RISK',
      statValue: '65%',
      vector: 'Credential stuffing, session token hijacking, brute-force attacks',
      description: 'Automated replay of breached username/password databases against thousands of portals simultaneously to hijack accounts.',
      defenseKey: 'Password manager generation, biometric passkeys, adaptive anomaly detection',
    },
    {
      number: '05',
      id: 'network',
      name: 'NETWORK & CLOUD INTRUSIONS',
      category: 'INFRASTRUCTURE VECTOR',
      riskLevel: 'HIGH',
      statLabel: 'AVG DWELL TIME BEFORE DETECTION',
      statValue: '16 DAYS',
      vector: 'Port scanning, unauthenticated APIs, misconfigured S3 buckets',
      description: 'Lateral movement across internal subnets exploiting misconfigured firewall rules and overly permissive service account tokens.',
      defenseKey: 'Micro-segmentation, continuous posture management (CSPM), TLS 1.3 encryption',
    },
    {
      number: '06',
      id: 'zero-day',
      name: 'ZERO-DAY VULNERABILITIES',
      category: 'FIRMWARE & APPLICATION VECTOR',
      riskLevel: 'CRITICAL',
      statLabel: 'ZERO-DAY CVEs TRACKED IN 2025/2026',
      statValue: '114 ACTIVE',
      vector: 'Undisclosed memory corruption, heap overflows, kernel bypasses',
      description: 'Flaws unknown to software vendors being actively weaponized in the wild before vendor patches are distributed.',
      defenseKey: 'Virtual patching WAF rules, sandboxed memory protection, defense-in-depth',
    },
  ];

  const activeThreat = threats.find(t => t.id === activeThreatId) || threats[0];

  const handleSelectThreat = (id: string) => {
    playSound('pop');
    setActiveThreatId(id);
  };

  const scrollToDatabase = () => {
    playSound('click');
    const el = document.getElementById('threat-database');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="threats-we-track" className="relative py-20 bg-cyber-void border-b border-cyber-border cyber-grid-bg">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        
        {/* Section Header */}
        <SectionHeader
          badge="THREAT INTELLIGENCE INDEX"
          title="THREATS WE TRACK"
          subtitle="Continuous tracking across the full spectrum of cyber warfare. Select any vector below to inspect risk profiles, dwell times, and verified defensive countermeasures."
          badgeVariant="red"
        />

        {/* Master / Detail Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Editorial Threat Index */}
          <div className="lg:col-span-6 divide-y divide-cyber-border">
            {threats.map((threat) => {
              const isSelected = activeThreatId === threat.id;

              return (
                <div
                  key={threat.id}
                  onMouseEnter={() => handleSelectThreat(threat.id)}
                  onClick={() => handleSelectThreat(threat.id)}
                  className={`group py-4 px-4 rounded-lg cursor-pointer transition-all duration-200 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-cyber-card border border-cyber-border shadow-sec-card'
                      : 'hover:bg-cyber-surface/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className={`font-mono text-sm sm:text-base font-bold ${
                      isSelected ? 'text-sec-blue' : 'text-cyber-dim group-hover:text-cyber-muted'
                    }`}>
                      {threat.number}
                    </span>
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyber-dim mb-0.5">
                        {threat.category}
                      </div>
                      <h3 className={`font-display text-base sm:text-lg font-bold tracking-tight transition-colors ${
                        isSelected ? 'text-cyber-light' : 'text-cyber-muted group-hover:text-cyber-light'
                      }`}>
                        {threat.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                        threat.riskLevel === 'CRITICAL'
                          ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                          : 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                      }`}
                    >
                      {threat.riskLevel}
                    </span>
                    <ArrowUpRight className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-sec-blue rotate-45' : 'text-cyber-dim group-hover:text-cyber-muted'
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Threat Deep Dossier Panel */}
          <div className="lg:col-span-6 rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card sticky top-24">
            
            {/* Dossier Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyber-muted">
                  <span className="text-sec-blue font-bold">{activeThreat.number}</span>
                  <span>&bull;</span>
                  <span>{activeThreat.category}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light mt-1">
                  {activeThreat.name}
                </h3>
              </div>

              <div className="text-left sm:text-right p-3 rounded-lg bg-cyber-surface border border-cyber-border shrink-0">
                <div className="text-[10px] font-mono text-cyber-dim uppercase">{activeThreat.statLabel}</div>
                <div className="text-lg font-display font-extrabold text-sec-blue">{activeThreat.statValue}</div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-cyber-muted font-sans leading-relaxed">
              {activeThreat.description}
            </p>

            {/* Attack Vectors */}
            <div className="p-4 rounded-lg bg-cyber-surface border border-cyber-border space-y-1 text-xs">
              <div className="text-[10px] font-mono font-bold uppercase text-cyber-dim">
                COMMON ATTACK VECTORS:
              </div>
              <p className="text-cyber-muted font-mono">
                {activeThreat.vector}
              </p>
            </div>

            {/* Defensive Countermeasure */}
            <div className="p-4 rounded-lg bg-sec-green/5 border border-sec-green/20 space-y-1 text-xs">
              <div className="text-[10px] font-mono font-bold uppercase text-sec-green flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                VERIFIED DEFENSE PROTOCOL:
              </div>
              <p className="text-cyber-light/90 font-sans leading-relaxed">
                {activeThreat.defenseKey}
              </p>
            </div>

            {/* Action link */}
            <div className="pt-2 flex items-center justify-between border-t border-cyber-border text-xs font-mono">
              <span className="text-cyber-dim">ENCYCLOPEDIA REFERENCE: CS-THREAT-{activeThreat.number}</span>
              <button
                onClick={scrollToDatabase}
                className="text-sec-blue hover:text-blue-400 font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Search Full Database</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

