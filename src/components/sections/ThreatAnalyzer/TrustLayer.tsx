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
      color: 'text-cyan-400 border-cyan-500/40 bg-cyan-950/20',
      badge: 'LAYER 1: HEURISTICS'
    },
    {
      number: '02',
      title: 'THREAT INTELLIGENCE',
      subtitle: 'Authoritative Benchmarks',
      desc: 'Cross-checks known authoritative registries, high-risk disposable TLD databases, RFC compliance standards, and synthetic deception signatures.',
      icon: Cpu,
      color: 'text-purple-400 border-purple-500/40 bg-purple-950/20',
      badge: 'LAYER 2: BENCHMARKS'
    },
    {
      number: '03',
      title: 'RISK ASSESSMENT',
      subtitle: 'Multi-Factor Weight Synthesis',
      desc: 'Calculates weighted threat scores and confidence ratings. Translates technical anomalies into plain-English educational explanations and clear action steps.',
      icon: Activity,
      color: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/20',
      badge: 'LAYER 3: SYNTHESIS'
    }
  ];

  return (
    <div className="rounded-2xl bg-cyber-navy/85 border border-cyan-500/30 p-6 sm:p-8 glass-panel space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-cyan-400" />
          <h4 className="text-base sm:text-lg font-display font-bold text-white">
            HOW CYBERSHIELD MAKES A DECISION
          </h4>
        </div>
        <span className="text-xs font-mono text-cyan-300">
          Transparent 3-Layer Zero-Trust Evaluation Matrix
        </span>
      </div>

      {/* 3 Interactive Horizontal Layers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
        {layers.map((layer, idx) => {
          const Icon = layer.icon;

          return (
            <div
              key={layer.number}
              className={`p-5 rounded-xl border flex flex-col justify-between space-y-3 transition-all hover:scale-[1.02] ${layer.color}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-display font-extrabold text-white/90">
                  {layer.number}
                </span>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-white/20 uppercase">
                  {layer.badge}
                </span>
              </div>

              <div>
                <h5 className="text-sm font-display font-bold text-white tracking-wide">
                  {layer.title}
                </h5>
                <div className="text-[11px] font-mono text-cyan-300">
                  {layer.subtitle}
                </div>
                <p className="text-xs text-slate-300 font-sans mt-2 leading-relaxed">
                  {layer.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Deterministic Rules</span>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Connector to Final Security Verdict */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-slate-300">
            Synthesized Output Pipeline &rarr;
          </span>
          <span className="px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
            FINAL SECURITY VERDICT & ADVISORY
          </span>
        </div>

        <span className="text-[11px] text-slate-500">
          No black-box obscurity. Every signal is explained.
        </span>
      </div>
    </div>
  );
};
