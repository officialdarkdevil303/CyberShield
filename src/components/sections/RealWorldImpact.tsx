import React, { useState } from 'react';
import { DollarSign, UserX, Database, Building2, EyeOff, Award, Activity, AlertTriangle, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ImpactCard {
  id: string;
  title: string;
  severity: 'CATASTROPHIC' | 'HIGH' | 'SEVERE';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  metric: string;
  metricLabel: string;
  description: string;
  realWorldExample: string;
}

export const RealWorldImpact: React.FC = () => {
  const [activeImpact, setActiveImpact] = useState<string>('financial');
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08 });

  const impacts: ImpactCard[] = [
    {
      id: 'financial',
      title: 'Financial Loss & Extortion',
      severity: 'CATASTROPHIC',
      icon: DollarSign,
      color: 'rose',
      metric: '$4.45M',
      metricLabel: 'Average global cost per enterprise data breach',
      description: 'Direct capital theft, exorbitant ransomware extortion payments, legal penalties, forensic audit fees, and regulatory fines under GDPR or HIPAA.',
      realWorldExample: 'Business Email Compromise (BEC) scams regularly siphon millions from organizations via fraudulent wire instructions.'
    },
    {
      id: 'identity',
      title: 'Identity Theft & Account Takeover',
      severity: 'SEVERE',
      icon: UserX,
      color: 'amber',
      metric: '1 in 3',
      metricLabel: 'Breach victims experiencing follow-up identity fraud attempts',
      description: 'Criminals exploit stolen Social Security numbers, dates of birth, and credentials to open fraudulent loans, hijack banking apps, and file fake tax returns.',
      realWorldExample: 'Breached credentials sold on dark-web marketplaces enable automated credential-stuffing across personal services.'
    },
    {
      id: 'breach',
      title: 'Confidential Data Exfiltration',
      severity: 'CATASTROPHIC',
      icon: Database,
      color: 'purple',
      metric: '4.2 Billion+',
      metricLabel: 'Confidential user records leaked globally in a single year',
      description: 'Mass exfiltration of intellectual property, medical histories, trade secrets, student records, and cryptographic access keys.',
      realWorldExample: 'Attackers threaten public release of sensitive internal emails and source code unless high ransoms are paid (Double Extortion).'
    },
    {
      id: 'business',
      title: 'Operational Downtime & Disruption',
      severity: 'HIGH',
      icon: Building2,
      color: 'cyan',
      metric: '21 Days',
      metricLabel: 'Average downtime duration following a ransomware incident',
      description: 'Factories, online portals, logistics warehouses, and municipal offices are halted completely while systems are wiped and restored.',
      realWorldExample: 'Port closures, grounded flights, and canceled university semesters during ransomware attacks.'
    },
    {
      id: 'privacy',
      title: 'Loss of Personal Privacy',
      severity: 'SEVERE',
      icon: EyeOff,
      color: 'rose',
      metric: '100% Irreversible',
      metricLabel: 'Once leaked online, private photos and chats cannot be deleted',
      description: 'Unauthorized access to webcam feeds, microphone recordings, personal photo libraries, location history, and private messages by spyware.',
      realWorldExample: 'Stalking and blackmail campaigns powered by silently installed mobile stalkerware.'
    },
    {
      id: 'infrastructure',
      title: 'Critical Infrastructure Disruption',
      severity: 'CATASTROPHIC',
      icon: Activity,
      color: 'rose',
      metric: 'Life Critical',
      metricLabel: 'Affecting power grids, clean water systems, and hospitals',
      description: 'Attacks targeting SCADA systems, hospital patient telemetry, energy pipelines, and electrical grids putting physical human lives in jeopardy.',
      realWorldExample: 'Hospital emergency rooms diverted to manual paper operations following emergency ransomware lockdowns.'
    }
  ];

  return (
    <section id="impact" className="relative py-24 bg-cyber-void cyber-grid-dots border-b border-cyber-border">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <SectionHeader
          badge="Consequence Analysis"
          title="REAL-WORLD IMPACT OF ATTACKS"
          subtitle="Cyber attacks are not purely abstract digital events. They inflict massive financial ruin, compromise personal privacy, disrupt critical public infrastructure, and shatter trust."
          glowColor="rose"
        />

        {/* Impact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((item) => {
            const Icon = item.icon;
            const isSelected = activeImpact === item.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  playSound('pop');
                  setActiveImpact(item.id);
                }}
                className={`relative rounded-2xl bg-cyber-navy/60 border p-6 glass-panel transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-rose-400/80 shadow-[0_0_25px_rgba(239,68,68,0.25)] scale-[1.02] bg-cyber-navy/90'
                    : 'border-slate-700/60 hover:border-rose-500/40 hover:bg-cyber-navy/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        item.color === 'rose'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          : item.color === 'purple'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                          : item.color === 'amber'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                        item.severity === 'CATASTROPHIC'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  <div className="my-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="text-2xl font-display font-extrabold text-white">
                      {item.metric}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                      {item.metricLabel}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800">
                  <div className="text-[11px] text-slate-400 italic">
                    <strong className="text-slate-300 not-italic">Example: </strong>
                    {item.realWorldExample}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
