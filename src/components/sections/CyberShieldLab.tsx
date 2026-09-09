import React from 'react';
import { 
  Zap, 
  Target, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  Box,
  Layers,
  Terminal,
  Activity
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

interface CyberShieldLabProps {
  onOpenLab?: () => void;
}

export const CyberShieldLab: React.FC<CyberShieldLabProps> = ({ onOpenLab }) => {
  const labTools = [
    {
      id: 'attack-simulator',
      name: 'ATTACK SIMULATOR',
      subtitle: 'Understand how attacks work.',
      badge: 'INTERACTIVE DRILL',
      badgeColor: 'rose',
      description: 'Step into real-world attack progressions across 5 safe stages — from target reconnaissance to payload execution and defensive barriers.',
      actionText: 'Launch Simulator',
      href: '#attack-simulator',
      tag: '5-STAGE KILL CHAIN',
      metric: '6 Attack Vectors',
    },
    {
      id: 'spot-the-attack',
      name: 'THREAT CHALLENGES',
      subtitle: 'Find the vulnerability.',
      badge: 'DEFENSE GAME',
      badgeColor: 'amber',
      description: 'Test your threat triage instincts. Review realistic phishing emails, deceptive SMS messages, and spoofed login requests to identify red flags.',
      actionText: 'Start Challenges',
      href: '#spot-the-attack',
      tag: 'TRIAGE DRILLS',
      metric: 'Instant Feedback',
    },
    {
      id: 'threat-analyzer',
      name: 'URL ANALYZER',
      subtitle: 'Investigate suspicious links.',
      badge: 'LIVE TRIAGE',
      badgeColor: 'blue',
      description: 'Analyze any URL or message string with client-side zero-trust heuristics. Evaluates domain typosquatting, SSL protocols, and social engineering intent.',
      actionText: 'Scan a Link',
      href: '#threat-analyzer',
      tag: 'HEURISTIC ENGINE',
      metric: 'Zero-Data Stored',
    },
    {
      id: 'prevention',
      name: 'DEFENSE TEST',
      subtitle: 'Test your security knowledge.',
      badge: 'HYGIENE AUDIT',
      badgeColor: 'emerald',
      description: 'Master the 9 foundational defense pillars and evaluate your organization or personal security posture against verified best practices.',
      actionText: 'Explore Defense',
      href: '#prevention',
      tag: '9 CORE PILLARS',
      metric: 'Actionable Steps',
    },
  ];

  const handleToolClick = (href: string) => {
    playSound('click');
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="cyber-lab" className="relative py-20 bg-cyber-void border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            badge="INTERACTIVE RESEARCH ENVIRONMENT"
            title="CYBERSHIELD LAB"
            subtitle="Learn by testing the attack. Our interactive laboratory equips you with hands-on tools to dissect threats, inspect code vectors, and master personal digital defense."
            align="left"
            className="mb-0"
            badgeVariant="blue"
          />

          {onOpenLab && (
            <button
              onClick={() => {
                playSound('click');
                onOpenLab();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white font-mono text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer"
            >
              <Box className="w-4 h-4 text-white" />
              <span>Launch 3D WebGL Lab</span>
            </button>
          )}
        </div>

        {/* 4 Tool Cards with Unique Visual Personalities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {labTools.map((tool) => {
            const badgeClasses = {
              rose: 'bg-sec-red/10 text-sec-red border-sec-red/20',
              amber: 'bg-sec-amber/10 text-sec-amber border-sec-amber/20',
              blue: 'bg-sec-blue/10 text-sec-blue border-sec-blue/20',
              emerald: 'bg-sec-green/10 text-sec-green border-sec-green/20',
            }[tool.badgeColor] || 'bg-cyber-surface text-cyber-muted border-cyber-border';

            return (
              <div
                key={tool.id}
                className="rounded-xl bg-cyber-card border border-cyber-border p-6 flex flex-col justify-between space-y-6 transition-all duration-200 hover:border-sec-blue/40 shadow-sec-card"
              >
                <div className="space-y-4">
                  
                  {/* Top Badge & Metric */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${badgeClasses}`}>
                      {tool.badge}
                    </span>
                    <span className="text-[10px] font-mono text-cyber-dim">
                      {tool.metric}
                    </span>
                  </div>

                  {/* Title & Headline */}
                  <div>
                    <h3 className="text-base sm:text-lg font-display font-extrabold text-cyber-light tracking-tight">
                      {tool.name}
                    </h3>
                    <p className="text-xs font-mono text-cyber-dim mt-0.5">
                      {tool.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-cyber-muted font-sans leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-4 border-t border-cyber-border">
                  <a
                    href={tool.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleToolClick(tool.href);
                    }}
                    className="w-full py-2.5 px-3 rounded-lg bg-cyber-surface hover:bg-cyber-card border border-cyber-border text-xs font-mono font-bold text-cyber-light flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span>{tool.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-sec-blue" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

