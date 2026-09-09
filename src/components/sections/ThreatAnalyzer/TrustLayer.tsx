import React from 'react';
import { Layers, Cpu, ShieldCheck, ArrowRight, Activity, Eye, Terminal } from 'lucide-react';

export const TrustLayer: React.FC = () => {
  const layers = [
    {
      number: '01',
      title: 'URL & MESSAGE SIGNALS',
      subtitle: 'Lexical & Syntax Telemetry',
      desc: 'Parses protocol encryption (TLS/HTTP), domain entropy, subdomain nesting, typosquatting lookalike strings, @-redirection traps, and psychological urgency triggers.',
      icon: Terminal,
      badge: 'LAYER 1: HEURISTICS'
    },
    {
      number: '02',
      title: 'THREAT INTELLIGENCE',
      subtitle: 'Authoritative Benchmarks',
      desc: 'Cross-checks known authoritative registries, high-risk disposable TLD databases, RFC compliance standards, and synthetic deception signatures.',
      icon: Cpu,
      badge: 'LAYER 2: BENCHMARKS'
    },
    {
      number: '03',
      title: 'RISK ASSESSMENT',
      subtitle: 'Multi-Factor Weight Synthesis',
      desc: 'Calculates weighted threat scores and confidence ratings. Translates technical anomalies into plain-English educational explanations and clear action steps.',
      icon: Activity,
      badge: 'LAYER 3: SYNTHESIS'
    }
  ];

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 shadow-sec-card space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-sec-blue" />
          <h4 className="text-sm sm:text-base font-display font-extrabold text-cyber-light">
            HOW CYBERSHIELD MAKES A DECISION
          </h4>
        </div>
        <span className="text-xs font-mono text-cyber-muted">
          Transparent 3-Layer Zero-Trust Evaluation Matrix
        </span>
      </div>

      {/* 3 Interactive Horizontal Layers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
        {layers.map((layer) => {
          const Icon = layer.icon;

          return (
            <div
              key={layer.number}
              className="p-5 rounded-lg bg-cyber-surface border border-cyber-border flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-display font-extrabold text-sec-blue">
                  {layer.number}
                </span>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-cyber-card border border-cyber-border text-cyber-muted uppercase">
                  {layer.badge}
                </span>
              </div>

              <div>
                <h5 className="text-xs font-display font-bold text-cyber-light tracking-wide">
                  {layer.title}
                </h5>
                <div className="text-[11px] font-mono text-sec-blue mt-0.5">
                  {layer.subtitle}
                </div>
                <p className="text-xs text-cyber-muted font-sans mt-2 leading-relaxed">
                  {layer.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-cyber-border flex items-center justify-between text-[10px] font-mono text-cyber-dim">
                <span>Deterministic Rules</span>
                <Icon className="w-3.5 h-3.5 text-cyber-dim" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Connector to Final Security Verdict */}
      <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-sec-blue animate-pulse" />
          <span className="text-cyber-muted">
            Synthesized Output Pipeline &rarr;
          </span>
          <span className="px-2.5 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20 font-bold text-[11px]">
            FINAL SECURITY VERDICT & ADVISORY
          </span>
        </div>

        <span className="text-[11px] text-cyber-dim">
          No black-box obscurity. Every signal is explained.
        </span>
      </div>
    </div>
  );
};

