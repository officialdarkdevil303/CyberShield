import React, { useState } from 'react';
import { Search, Key, Wrench, Shield, Database, AlertOctagon, ShieldCheck, ArrowRight, ChevronRight, Activity } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

interface KillChainStage {
  id: string;
  stageNumber: number;
  name: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  attackerGoal: string;
  howItWorks: string;
  defenseMitigation: string;
  keyTools: string[];
}

export const AttackLifecycle: React.FC = () => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);

  const stages: KillChainStage[] = [
    {
      id: 'recon',
      stageNumber: 1,
      name: 'RECONNAISSANCE',
      shortDesc: 'Harvesting target intelligence and probing perimeter defenses.',
      icon: Search,
      attackerGoal: 'Map out the target\'s external attack surface, employees, technologies, and unpatched server ports.',
      howItWorks: 'Attackers conduct passive OSINT (scraping employee roles on LinkedIn, searching exposed DNS records, finding GitHub secrets) and active port scanning (Nmap scans, Shodan queries).',
      defenseMitigation: 'Reduce external attack surface, disable unneeded open public ports, audit repository leaks, and train employees to avoid oversharing infrastructure details.',
      keyTools: ['OSINT Research', 'Port Scanners', 'DNS Enumeration']
    },
    {
      id: 'initial-access',
      stageNumber: 2,
      name: 'INITIAL ACCESS',
      shortDesc: 'Establishing a foothold inside the target environment.',
      icon: Key,
      attackerGoal: 'Infiltrate the network perimeter or compromise a single user account/device.',
      howItWorks: 'Achieved through deceptive spear-phishing emails with malicious payloads, exploiting an unpatched web VPN vulnerability, or brute-forcing weak RDP remote login credentials.',
      defenseMitigation: 'Enforce Multi-Factor Authentication (MFA), deploy email security filters (DMARC/SPF), keep perimeter firewalls updated, and disable public-facing remote desktop ports.',
      keyTools: ['Spear-Phishing', 'Compromised VPNs', 'Credential Stuffing']
    },
    {
      id: 'exploitation',
      stageNumber: 3,
      name: 'EXPLOITATION',
      shortDesc: 'Executing unauthorized code on the victim system.',
      icon: Wrench,
      attackerGoal: 'Trigger software flaws to execute payloads in system memory or bypass sandbox restrictions.',
      howItWorks: 'Attackers run exploits targeting buffer overflows, unpatched browser bugs, or execute trojanized scripts disguised as PDFs or spreadsheets to gain local code execution.',
      defenseMitigation: 'Deploy Endpoint Detection & Response (EDR) agents, enable automatic software patching, restrict PowerShell execution policies, and use application whitelisting.',
      keyTools: ['Memory Exploits', 'Office Macros', 'Command Injection']
    },
    {
      id: 'priv-esc',
      stageNumber: 4,
      name: 'PRIVILEGE ESCALATION',
      shortDesc: 'Elevating permissions to administrative/root control.',
      icon: Shield,
      attackerGoal: 'Escape restricted user accounts to obtain Domain Administrator or Root credentials.',
      howItWorks: 'Attackers exploit local OS vulnerabilities, dump password hashes from LSASS memory (e.g. Mimikatz), or abuse misconfigured Windows service permissions.',
      defenseMitigation: 'Enforce the Principle of Least Privilege, prevent standard users from running as local admins, enable Credential Guard, and audit privilege delegations.',
      keyTools: ['Credential Dumping', 'Token Impersonation', 'Kernel Exploits']
    },
    {
      id: 'data-access',
      stageNumber: 5,
      name: 'DATA ACCESS & LATERAL MOVEMENT',
      shortDesc: 'Pivoting across internal servers to reach databases.',
      icon: Database,
      attackerGoal: 'Move quietly across internal subnets to discover confidential files, databases, and backup repositories.',
      howItWorks: 'Attackers use stolen admin credentials to connect to file servers, map internal networks, disable security event logging, and stage sensitive data for exfiltration.',
      defenseMitigation: 'Implement zero-trust micro-segmentation, restrict server-to-server traffic, monitor internal lateral movement with SIEM/SOC alerts, and encrypt database archives.',
      keyTools: ['Network Pivoting', 'Internal Port Scans', 'Data Staging']
    },
    {
      id: 'impact',
      stageNumber: 6,
      name: 'IMPACT & EXFILTRATION',
      shortDesc: 'Executing the ultimate malicious objective.',
      icon: AlertOctagon,
      attackerGoal: 'Exfiltrate confidential customer data, deploy ransomware encryption, or disrupt critical industrial operations.',
      howItWorks: 'Adversaries compress and upload gigabytes of sensitive files to external cloud buckets (data extortion) and simultaneously trigger ransomware to encrypt all connected drives.',
      defenseMitigation: 'Maintain immutable air-gapped 3-2-1 offline backups, enforce Data Loss Prevention (DLP) egress monitoring, and rehearse an active Incident Response playbook.',
      keyTools: ['Ransomware Deployment', 'Data Exfiltration', 'System Sabotage']
    }
  ];

  const currentStage = stages[selectedStageIndex];
  const CurrentIcon = currentStage.icon;

  return (
    <section id="lifecycle" className="relative py-24 bg-cyber-dark/80 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Kill Chain Architecture"
          title="HOW CYBER ATTACKS WORK"
          subtitle="Cyber attacks are not instantaneous single events—they follow a multi-stage lifecycle known as the Cyber Kill Chain. Disrupting any single stage neutralizes the entire operation."
          glowColor="purple"
        />

        {/* Stage Timeline Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = selectedStageIndex === idx;
            return (
              <button
                key={stage.id}
                onClick={() => {
                  playSound('click');
                  setSelectedStageIndex(idx);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`p-4 rounded-xl text-left transition-all duration-300 relative border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyber-navy border-purple-500/80 shadow-neon-purple scale-105'
                    : 'bg-cyber-slate/40 border-slate-700/60 hover:border-purple-500/40 hover:bg-cyber-navy/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        isSelected
                          ? 'bg-purple-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      STAGE 0{stage.stageNumber}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-purple-300' : 'text-slate-500'}`} />
                  </div>
                  <h4 className="text-xs sm:text-sm font-display font-bold text-white leading-tight">
                    {stage.name}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono">
                  <span className={isSelected ? 'text-purple-300 font-bold' : 'text-slate-500'}>
                    {isSelected ? 'INSPECTING' : 'VIEW'}
                  </span>
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-purple-400 animate-ping' : 'bg-slate-600'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Stage Deep-Dive Card */}
        <div className="relative rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl overflow-hidden">
          {/* Top glow accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Col: Stage details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-300 shadow-neon-purple">
                  <CurrentIcon className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
                    LIFECYCLE STAGE 0{currentStage.stageNumber} OF 06
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                    {currentStage.name}
                  </h3>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Adversary Objective
                </h5>
                <p className="text-base text-slate-200 font-semibold leading-snug">
                  {currentStage.attackerGoal}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-1">
                  How Attackers Execute This Stage
                </h5>
                <p className="text-sm text-slate-300 leading-relaxed font-sans bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  {currentStage.howItWorks}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 font-bold">Associated Techniques:</span>
                {currentStage.keyTools.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-purple-950/40 text-purple-300 border border-purple-500/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Col: Defensive Shield / Countermeasure */}
            <div className="lg:col-span-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 p-6 glass-panel space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Primary Defensive Mitigation</span>
              </div>

              <h4 className="text-lg font-display font-bold text-white">
                How Defenders Break the Chain Here
              </h4>

              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {currentStage.defenseMitigation}
              </p>

              <div className="pt-4 border-t border-emerald-500/20 flex items-center justify-between text-xs font-mono text-emerald-300">
                <span>INTERCEPTION STATUS:</span>
                <span className="font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40">
                  MITIGATABLE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
