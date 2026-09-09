import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Globe, 
  Mail, 
  Terminal, 
  Eye, 
  ShieldAlert, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const FeaturedThreatStory: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      id: 0,
      phase: 'ATTACK',
      label: '1. Inbound Lure',
      subtitle: 'The Malicious Delivery',
      detail: 'The attacker sends a high-urgency payroll alert appearing to come from your company HR portal, leveraging typosquatted lookalike domain `hrms-portal-secure.xyz` instead of `hrms.internal.com`.',
      metric: 'Lookalike Typosquatting',
      status: 'HIGH RISK',
      statusColor: 'red',
    },
    {
      id: 1,
      phase: 'ANALYSIS',
      label: '2. Heuristic Triage',
      subtitle: 'Multi-Vector Header Inspection',
      detail: 'CyberShield analyzes reverse DNS records, SPF/DKIM alignment, and lexical urgency triggers (such as "Immediate action required within 12 hours to avoid suspension").',
      metric: 'Urgency NLP: 96/100',
      status: 'SUSPICIOUS',
      statusColor: 'amber',
    },
    {
      id: 2,
      phase: 'DETECTION',
      label: '3. Token Mismatch',
      subtitle: 'Credential Trap Unmasked',
      detail: 'The embedded login link executes a hidden redirect chain: `bit.ly/hr-3829` → `proxy-auth-relay.xyz` → fake Microsoft SSO portal designed to harvest session MFA tokens.',
      metric: 'Redirect Hops: 3',
      status: 'CRITICAL',
      statusColor: 'red',
    },
    {
      id: 3,
      phase: 'BLOCK',
      label: '4. Zero-Trust Drop',
      subtitle: 'Automated Gateway Quarantine',
      detail: 'The gateway immediately severs the connection, drops DNS resolution for the malicious host, and invalidates any active session tokens matching the target endpoint.',
      metric: 'Drop Time: 4ms',
      status: 'NEUTRALIZED',
      statusColor: 'green',
    },
    {
      id: 4,
      phase: 'PROTECTION',
      label: '5. Immunity Sync',
      subtitle: 'Fleet-wide Threat Broadcast',
      detail: 'The IOC signature and hostname hash are instantly broadcast to all endpoints across the organization, inoculating all users against identical variants.',
      metric: 'Immunity Rate: 100%',
      status: 'SAFE',
      statusColor: 'green',
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="featured-threat" className="editorial-light-section relative py-20 border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <SectionHeader
          badge="CYBERSECURITY CASE STUDY"
          title="FEATURED THREAT STORY: PHISHING"
          subtitle="One convincing message can expose everything. Follow the real-world lifecycle of a spear-phishing attack from delivery to automated zero-trust mitigation."
          badgeVariant="amber"
          theme="light"
        />

        {/* Narrative Box */}
        <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 p-6 sm:p-9 space-y-7 shadow-sm">
          
          {/* Main Story Headline Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/10 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-[#FF5500] uppercase tracking-wider">
                ANATOMY OF AN INTRUSION
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#0C0C0C]">
                "One convincing message can expose everything."
              </h3>
            </div>

            <div className="p-3 rounded-xl bg-[#FFFFFF] border border-black/10 flex items-center gap-3 shrink-0 shadow-xs">
              <div className="text-right font-mono">
                <span className="text-[10px] text-[#555550] block uppercase font-semibold">THREAT SCORE</span>
                <span className="text-lg font-extrabold text-[#DC2626]">92 / 100</span>
              </div>
              <div className="h-7 w-px bg-black/10" />
              <div className="text-right font-mono">
                <span className="text-[10px] text-[#555550] block uppercase font-semibold">STATUS</span>
                <span className="text-xs font-bold text-emerald-700">MITIGATED</span>
              </div>
            </div>
          </div>

          {/* 5-Step Visual Flow Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {steps.map((step) => {
              const isActive = activeStep === step.id;
              const isPast = activeStep > step.id;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setActiveStep(step.id);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#0C0C0C] text-white border-[#FF5500] shadow-sm font-bold'
                      : isPast
                      ? 'bg-[#FFFFFF] border-black/10 text-[#0C0C0C]'
                      : 'bg-[#FFFFFF]/70 border-black/10 text-[#555550] hover:border-black/25 hover:text-[#0C0C0C]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className={isActive ? 'text-white' : 'text-[#FF5500] font-bold'}>PHASE 0{step.id + 1}</span>
                    <span className={`px-1.5 py-0.5 rounded font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : step.statusColor === 'red'
                        ? 'bg-rose-50 text-rose-700'
                        : step.statusColor === 'amber'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      {step.phase}
                    </span>
                  </div>
                  <div className="text-xs font-display font-bold truncate">
                    {step.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step Detail Interactive Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start pt-2">
            
            {/* Left: Phishing Visual Mockup */}
            <div className="lg:col-span-6 rounded-xl bg-[#FFFFFF] border border-black/10 p-5 space-y-3.5 font-mono text-xs shadow-xs">
              <div className="flex items-center justify-between border-b border-black/10 pb-2 text-[#555550]">
                <span className="flex items-center gap-1.5 font-semibold text-[#0C0C0C]">
                  <Mail className="w-3.5 h-3.5 text-[#FF5500]" />
                  RAW MESSAGE PAYLOAD
                </span>
                <span>ID: #PHISH-2026-881</span>
              </div>

              <div className="space-y-1 text-[#555550] text-xs">
                <div><strong className="text-[#0C0C0C]">From: </strong>HR Support &lt;admin@hrms-portal-secure.xyz&gt;</div>
                <div><strong className="text-[#0C0C0C]">To: </strong>employee@target-corp.com</div>
                <div><strong className="text-[#0C0C0C]">Subject: </strong>URGENT: Payroll Verification Required</div>
              </div>

              <div className="p-3.5 rounded-lg bg-rose-50/60 border border-rose-200 text-[#0C0C0C] font-sans text-xs space-y-2">
                <p>
                  "Your quarterly direct deposit account details require immediate verification due to system upgrades. Failure to verify within 12 hours will place salary disbursement on hold."
                </p>
                <div className="p-2 rounded bg-white border border-rose-200 text-rose-700 font-mono text-[11px] truncate font-semibold">
                  🔗 Link: https://hrms-portal-secure.xyz/sso/login?session_token=9382
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div className="p-2 rounded bg-[#E8E6DF] border border-black/10">
                  <span className="text-[#555550] block font-semibold">REAL DOMAIN:</span>
                  <span className="text-emerald-700 font-bold">hrms.internal.com</span>
                </div>
                <div className="p-2 rounded bg-[#E8E6DF] border border-black/10">
                  <span className="text-[#555550] block font-semibold">SPOOFED DOMAIN:</span>
                  <span className="text-rose-700 font-bold">hrms-portal-secure.xyz</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Breakdown & Defense Response */}
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF5500] font-bold">
                  <span>{current.phase} BREAKDOWN</span>
                  <span>&bull;</span>
                  <span>{current.metric}</span>
                </div>
                <h4 className="text-lg sm:text-xl font-display font-bold text-[#0C0C0C]">
                  {current.subtitle}
                </h4>
                <p className="text-sm text-[#555550] font-sans leading-relaxed">
                  {current.detail}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-black/10 space-y-1.5 text-xs font-mono shadow-xs">
                <div className="text-[#0C0C0C] font-bold uppercase flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#FF5500]" />
                  SECURITY OPERATIONS AUDIT LOG:
                </div>
                <div className="text-[#555550] text-[11px] leading-relaxed">
                  `[INSPECTION_ENGINE] Evaluated domain entropy 4.82 (High). Host registered 3 days ago via anonymous registrar. Zero internal DNS reputation history.`
                </div>
              </div>

              {/* Step Navigation */}
              <div className="flex items-center justify-between pt-2 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#EAE8E1] text-xs font-mono text-[#555550] hover:text-[#0C0C0C] border border-black/10 cursor-pointer transition-colors"
                >
                  &larr; Previous Phase
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setActiveStep((prev) => (prev + 1) % steps.length);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-[#FF5500] hover:bg-[#FF661A] text-xs font-mono font-bold text-white flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  <span>Next Phase</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

