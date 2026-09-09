import React, { useState } from 'react';
import { Skull, Send, ShieldAlert, AlertOctagon, ArrowRight, CheckCircle, Info } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const WhatIsAttack: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      id: 'attacker',
      title: '1. The Attacker',
      role: 'Threat Actor',
      icon: Skull,
      color: 'rose',
      summary: 'Cybercriminals, hacktivists, or automated botnet scripts seeking unauthorized advantage.',
      details: 'Threat actors range from opportunistic automated scripts scanning millions of IP addresses for unpatched flaws, to organized cybercrime syndicates engineering targeted spear-phishing campaigns.',
      keywords: ['Botnet Operators', 'Phishing Actors', 'Ransomware Cartels']
    },
    {
      id: 'vector',
      title: '2. Attack Vector',
      role: 'Transmission Path',
      icon: Send,
      color: 'amber',
      summary: 'The specific route or vulnerability exploited to infiltrate the target system.',
      details: 'Common attack vectors include spoofed phishing emails, unpatched zero-day vulnerabilities in web servers, compromised RDP ports, or malicious Trojan downloads disguised as normal files.',
      keywords: ['Phishing Links', 'Unpatched Flaws', 'Insecure Wi-Fi', 'Trojan Files']
    },
    {
      id: 'target',
      title: '3. The Target',
      role: 'Victim Asset',
      icon: ShieldAlert,
      color: 'cyan',
      summary: 'The device, database, cloud account, or human employee being attacked.',
      details: 'Targets include everyday smartphones, student university portals, corporate database servers, cloud email inboxes, or critical healthcare medical record systems.',
      keywords: ['Cloud SSO Portals', 'Laptops & Phones', 'Enterprise Databases']
    },
    {
      id: 'impact',
      title: '4. The Impact',
      role: 'Consequences',
      icon: AlertOctagon,
      color: 'purple',
      summary: 'Data extortion, financial theft, account takeover, or severe operational disruption.',
      details: 'The culmination of an attack results in locked file systems (ransomware), leaked confidential customer records, identity theft, financial fraud, or critical service blackout.',
      keywords: ['Data Leaks', 'Ransom Extortion', 'Identity Theft', 'Downtime']
    }
  ];

  return (
    <section id="what-is-attack" className="relative py-20 bg-cyber-dark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Cyber Defense 101"
          title="WHAT IS A CYBER ATTACK?"
          subtitle="A cyber attack is an intentional, malicious attempt to access, damage, manipulate, disrupt, or steal information from computers, networks, connected devices, or digital accounts."
          glowColor="cyan"
        />

        {/* 4-Step Interactive Pipeline Visualization */}
        <div className="mt-4">
          <div className="text-center mb-6">
            <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
              INTERACTIVE ATTACK TRANSMISSION PIPELINE (CLICK TO INSPECT)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => {
                    playSound('click');
                    setActiveStep(idx);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`text-left p-5 rounded-2xl transition-all duration-300 relative border flex flex-col justify-between ${
                    isSelected
                      ? 'bg-cyber-navy border-blue-400 shadow-neon-blue scale-[1.02]'
                      : 'bg-cyber-slate/40 border-slate-700/60 hover:border-blue-500/40 hover:bg-cyber-navy/50'
                  }`}
                >
                  {/* Step Connector Arrow on Desktop */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-cyber-dark border border-blue-500/50 flex items-center justify-center text-blue-400 text-xs shadow-md">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          step.color === 'rose'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                            : step.color === 'amber'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            : step.color === 'cyan'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                            : 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {step.role}
                      </span>
                    </div>

                    <h3 className="text-base font-display font-bold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono">
                    <span className={isSelected ? 'text-blue-400 font-bold' : 'text-slate-500'}>
                      {isSelected ? 'ACTIVE STAGE' : 'CLICK TO VIEW'}
                    </span>
                    <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-blue-400 animate-ping' : 'bg-slate-600'}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Selected Stage Inspection Box */}
          <div className="mt-8 p-6 rounded-2xl bg-cyber-navy/90 border border-blue-500/40 glass-panel shadow-2xl animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-500/20 pb-4 mb-4">
              <div>
                <div className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                  STAGE DEEP-DIVE ANALYSIS
                </div>
                <h4 className="text-xl font-display font-extrabold text-white mt-0.5">
                  {steps[activeStep].title} — <span className="text-slate-300">{steps[activeStep].role}</span>
                </h4>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {steps[activeStep].keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-blue-950/60 text-blue-300 border border-blue-500/30"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              {steps[activeStep].details}
            </p>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
              <Info className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                CyberShield Defense Insight: Breaking the chain at any stage (e.g. stopping the vector via email filters or protecting the target with MFA) neutralizes the entire attack.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
