import React from 'react';
import { Radio, AlertTriangle, ShieldCheck, Cpu, ArrowRight, ExternalLink, Activity } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { THREAT_WATCH_DATA, ThreatWatchArticle } from '../../../data/threatWatchData';

export const ThreatWatch: React.FC = () => {
  const getBadgeClasses = (color: ThreatWatchArticle['badgeColor']) => {
    switch (color) {
      case 'rose':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'amber':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'purple':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'cyan':
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
    }
  };

  return (
    <section id="threat-watch" className="relative py-20 bg-cyber-dark/80 cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="THREAT INTELLIGENCE FEED"
          title="THREAT WATCH"
          subtitle="Cyber news without the noise. Concise, actionable security advisories, emerging phishing vectors, and vulnerability telemetry."
          glowColor="cyan"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {THREAT_WATCH_DATA.map((article) => (
            <div
              key={article.id}
              className="p-5 sm:p-6 rounded-2xl bg-cyber-navy/90 border border-slate-700/80 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4 glass-panel group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getBadgeClasses(article.badgeColor)}`}>
                    {article.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {article.timestamp}
                  </span>
                </div>

                <h4 className="text-base font-display font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {article.title}
                </h4>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs font-sans">
                <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                  <strong className="text-cyan-300 font-mono text-[11px] block">Key Takeaway:</strong>
                  <span className="text-[11px] leading-tight text-slate-400">{article.keyTakeaway}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-200">
                  <strong className="font-mono text-[11px] text-white block">Defense Action:</strong>
                  <span className="text-[11px] leading-tight">{article.defenseAction}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Curated Educational Threat Feed &bull; Architecture ready for CISA / NVD RSS Ingestion</span>
          </div>
          <span className="text-[11px] text-slate-500">Live API Ready</span>
        </div>
      </div>
    </section>
  );
};
