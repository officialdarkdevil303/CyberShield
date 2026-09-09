import React, { useState } from 'react';
import { Search, Database, ShieldAlert, AlertTriangle, ShieldCheck, HelpCircle, Layers, ArrowRight, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { THREAT_DATABASE_ENTRIES, ThreatEntry } from '../../../data/threatDatabaseData';
import { playSound } from '../../../utils/audio';

export const ThreatDatabase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'WEB' | 'EMAIL' | 'NETWORK' | 'ACCOUNT' | 'SOCIAL'>('ALL');
  const [selectedThreatId, setSelectedThreatId] = useState<string | null>(null);

  const categories = ['ALL', 'WEB', 'EMAIL', 'NETWORK', 'ACCOUNT', 'SOCIAL'] as const;

  const filteredEntries = THREAT_DATABASE_ENTRIES.filter(entry => {
    const matchesCategory = activeCategory === 'ALL' || entry.category === activeCategory;
    const matchesSearch = 
      entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.shortDefinition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.howItOccurs.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedThreat = THREAT_DATABASE_ENTRIES.find(t => t.id === selectedThreatId) || filteredEntries[0];

  return (
    <section id="threat-database" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="KNOWLEDGE REPOSITORY"
          title="CYBER THREAT DATABASE"
          subtitle="Explore our comprehensive cybersecurity threat encyclopedia. Search vulnerabilities, attack vectors, warning signs, and verified remediation protocols."
          glowColor="purple"
        />

        {/* Search Bar & Category Filter Pills */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search threat encyclopedia (e.g., Phishing, SQL Injection, Ransomware, Zero-Day)..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-700 focus:border-cyan-400 text-sm text-white placeholder-slate-400 focus:outline-none font-mono shadow-inner"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playSound('click');
                  setActiveCategory(cat);
                }}
                className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                  activeCategory === cat
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-neon-cyan scale-105'
                    : 'bg-cyber-navy/80 text-slate-400 border-slate-800 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Split Master / Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Filtered List of Threat Cards */}
          <div className="lg:col-span-5 space-y-3 max-h-[700px] overflow-y-auto pr-1">
            {filteredEntries.map((threat) => {
              const isSelected = selectedThreat?.id === threat.id;

              return (
                <button
                  key={threat.id}
                  onClick={() => {
                    playSound('pop');
                    setSelectedThreatId(threat.id);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-400 text-white shadow-neon-cyan scale-[1.02]'
                      : 'bg-cyber-navy/80 border-slate-800 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-slate-700 text-cyan-300 uppercase">
                      {threat.category}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        threat.severity === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {threat.severity}
                    </span>
                  </div>

                  <div>
                    <h5 className="text-base font-display font-bold text-white">
                      {threat.name}
                    </h5>
                    <p className="text-xs text-slate-400 font-sans line-clamp-2 mt-1">
                      {threat.shortDefinition}
                    </p>
                  </div>
                </button>
              );
            })}

            {filteredEntries.length === 0 && (
              <div className="p-8 text-center rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono text-slate-400">
                No threat entries found matching "{searchQuery}".
              </div>
            )}
          </div>

          {/* Right Column: Full Threat Dossier Deep-Dive */}
          {selectedThreat && (
            <div className="lg:col-span-7 rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
              {/* Dossier Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyan-500/20 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
                      {selectedThreat.category} VECTOR
                    </span>
                    <span className="text-xs font-mono text-slate-400">&bull; Threat Dossier</span>
                  </div>
                  <h4 className="text-2xl font-display font-extrabold text-white mt-1">
                    {selectedThreat.name}
                  </h4>
                </div>

                <span
                  className={`text-xs font-mono font-bold px-3 py-1 rounded-xl border ${
                    selectedThreat.severity === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-neon-rose'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {selectedThreat.severity} THREAT
                </span>
              </div>

              {/* Definition & How It Occurs */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider block mb-1">
                    Threat Definition:
                  </span>
                  <p className="text-slate-200 font-sans leading-relaxed">
                    {selectedThreat.shortDefinition}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-mono text-purple-300 font-bold uppercase block">
                    How it Commonly Occurs:
                  </span>
                  <p className="text-slate-300 font-sans text-xs leading-relaxed">
                    {selectedThreat.howItOccurs}
                  </p>
                </div>
              </div>

              {/* Warning Signs & Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <span className="text-amber-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Warning Signs:
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {selectedThreat.warningSigns.map((sign, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-amber-400 font-mono">&bull;</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                  <span className="text-rose-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> Potential Impact:
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {selectedThreat.potentialImpact.map((impact, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-rose-400 font-mono">&bull;</span>
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prevention & Remediation */}
              <div className="space-y-3 pt-2 border-t border-slate-800 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/30 space-y-2">
                  <span className="text-emerald-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Core Prevention Protocol:
                  </span>
                  <ul className="space-y-1.5 text-xs text-emerald-200">
                    {selectedThreat.prevention.map((prev, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-mono">&bull;</span>
                        <span>{prev}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
                  <span className="text-cyan-300 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" /> What To Do If Affected:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {selectedThreat.whatToDoIfAffected.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-purple-400 font-mono">&bull;</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
