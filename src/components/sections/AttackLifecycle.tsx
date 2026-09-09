import React, { useState } from 'react';
import { Search, Key, Wrench, Shield, Database, AlertOctagon, ShieldCheck, ArrowRight, ArrowDown } from 'lucide-react';
import { playSound } from '../../utils/audio';
import { KillChain3DTimeline } from '../3d/KillChain3DTimeline';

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
      name: 'LATERAL MOVEMENT',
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
    <section id="lifecycle" className="editorial-light-section relative py-24 sm:py-32 border-b border-black/10">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 mb-12">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>04 // ANATOMY OF AN ATTACK</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#0C0C0C]">
              HOW ATTACKS WORK
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#555550] max-w-lg leading-relaxed">
            Attacks are not single spontaneous events. They adhere to the sequential Cyber Kill Chain. Disrupting any single link collapses the entire offensive operation.
          </p>
        </div>

        {/* 3D Kill Chain Interactive Node Graph (WOW Moment 03) */}
        <KillChain3DTimeline
          activeStageIndex={selectedStageIndex}
          onSelectStage={(idx) => {
            playSound('click');
            setSelectedStageIndex(idx);
          }}
        />

        {/* 6-Stage Horizontal Navigation Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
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
                className={`p-4 rounded-xl text-left transition-all duration-200 relative border flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#0C0C0C] text-white border-[#FF5500] shadow-depth-2'
                    : 'bg-[#E8E6DF] border-black/10 hover:border-black/25 text-[#0C0C0C] hover:bg-[#DDD9D0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-[#FF5500] text-white'
                          : 'bg-black/10 text-[#555550]'
                      }`}
                    >
                      0{stage.stageNumber}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#FF5500]' : 'text-[#555550]'}`} />
                  </div>
                  <h4 className={`text-xs sm:text-sm font-display font-extrabold leading-tight ${isSelected ? 'text-[#F2F0EA]' : 'text-[#0C0C0C]'}`}>
                    {stage.name}
                  </h4>
                </div>

                <div className={`mt-4 pt-2 border-t flex items-center justify-between text-[10px] font-mono ${isSelected ? 'border-white/10 text-[#FF5500]' : 'border-black/10 text-[#555550]'}`}>
                  <span>{isSelected ? 'ACTIVE DRILL' : 'INSPECT'}</span>
                  <ArrowRight className={`w-3 h-3 ${isSelected ? 'text-[#FF5500]' : 'text-[#555550]'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Stage Anatomy Breakdown Card */}
        <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Header & Sequence Context */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-4xl sm:text-5xl font-black text-[#FF5500]">
                  0{currentStage.stageNumber}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#555550] block">
                    KILL CHAIN STAGE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-[#0C0C0C] tracking-tight">
                    {currentStage.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#555550] font-sans leading-relaxed">
                {currentStage.shortDesc}
              </p>

              {/* Tools & Artifacts Tags */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#555550] block font-bold">
                  ADVERSARY ARTIFACTS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStage.keyTools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-black/10 text-xs font-mono text-[#0C0C0C] font-semibold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Attacker Goal, Attack Flow & Defense Protocol */}
            <div className="lg:col-span-8 space-y-6 border-t lg:border-t-0 lg:border-l border-black/10 pt-6 lg:pt-0 lg:pl-8">
              
              {/* Attacker Goal */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-red-500/20 shadow-xs">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#DC2626] font-bold mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                  <span>ATTACKER OBJECTIVE</span>
                </div>
                <p className="text-sm font-sans text-[#0C0C0C] leading-relaxed">
                  {currentStage.attackerGoal}
                </p>
              </div>

              {/* Technical Execution Breakdown */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-black/10 shadow-xs">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#555550] font-bold mb-1.5">
                  TECHNICAL MECHANICS
                </div>
                <p className="text-sm font-sans text-[#555550] leading-relaxed">
                  {currentStage.howItWorks}
                </p>
              </div>

              {/* Defensive Mitigation Protocol */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-emerald-600/30 bg-emerald-50/50 shadow-xs">
                <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 font-bold mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>CYBERSHIELD MITIGATION PROTOCOL</span>
                </div>
                <p className="text-sm font-sans text-[#0C0C0C] leading-relaxed font-medium">
                  {currentStage.defenseMitigation}
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
