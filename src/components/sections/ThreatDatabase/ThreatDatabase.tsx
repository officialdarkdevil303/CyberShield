import React, { useState } from 'react';
import { Search, Database, ShieldAlert, AlertTriangle, ShieldCheck, HelpCircle, Layers, ArrowRight, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { THREAT_DATABASE_ENTRIES, ThreatEntry } from '../../../data/threatDatabaseData';
import { playSound } from '../../../utils/audio';

export const ThreatDatabase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'WEB' | 'EMAIL' | 'NETWORK' | 'ACCOUNT' | 'SOCIAL'>('ALL');
  const [selectedThreatId, setSelectedThreatId] = useState<string | null>(null);

  React.useEffect(() => {
    const handleSelectThreat = (e: CustomEvent<string>) => {
      const threatId = e.detail;
      const found = THREAT_DATABASE_ENTRIES.find(t => t.id === threatId);
      if (found) {
        setSelectedThreatId(found.id);
        setActiveCategory('ALL');
      }
    };
    window.addEventListener('select-threat' as any, handleSelectThreat);
    return () => window.removeEventListener('select-threat' as any, handleSelectThreat);
  }, []);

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
    <section id="threat-database" className="relative py-20 bg-cyber-void border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <SectionHeader
          badge="KNOWLEDGE REPOSITORY"
          title="CYBER THREAT ENCYCLOPEDIA"
          subtitle="Explore our comprehensive cybersecurity threat encyclopedia. Search vulnerabilities, attack vectors, warning signs, and verified remediation protocols."
          badgeVariant="blue"
        />

        {/* Search Bar & Category Filter Pills */}
        <div className="space-y-3.5 max-w-3xl mx-auto">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-cyber-dim absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search threat encyclopedia (e.g., Phishing, SQL Injection, Ransomware)..."
              className="w-full pl-11 pr-4 py-3 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-sm text-cyber-light placeholder-cyber-dim focus:outline-none font-mono transition-all"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playSound('click');
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-sec-blue text-white border-sec-blue font-bold shadow-xs'
                    : 'bg-cyber-surface text-cyber-muted border-cyber-border hover:border-sec-blue/40 hover:text-cyber-light'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Split Master / Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Filtered List of Threat Cards */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[700px] overflow-y-auto pr-1">
            {filteredEntries.map((threat) => {
              const isSelected = selectedThreat?.id === threat.id;

              return (
                <button
                  key={threat.id}
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setSelectedThreatId(threat.id);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-cyber-card border-sec-blue text-cyber-light shadow-sec-card'
                      : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:border-cyber-border/80'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyber-surface border border-cyber-border text-cyber-muted uppercase">
                      {threat.category}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        threat.severity === 'CRITICAL'
                          ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                          : 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                      }`}
                    >
                      {threat.severity}
                    </span>
                  </div>

                  <div>
                    <h5 className="text-sm sm:text-base font-display font-bold text-cyber-light">
                      {threat.name}
                    </h5>
                    <p className="text-xs text-cyber-muted font-sans line-clamp-2 mt-1">
                      {threat.shortDefinition}
                    </p>
                  </div>
                </button>
              );
            })}

            {filteredEntries.length === 0 && (
              <div className="p-8 text-center rounded-xl bg-cyber-surface border border-cyber-border text-xs font-mono text-cyber-dim">
                No threat entries found matching "{searchQuery}".
              </div>
            )}
          </div>

          {/* Right Column: Full Threat Dossier Deep-Dive */}
          {selectedThreat && (
            <div className="lg:col-span-7 rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card animate-fadeIn">
              
              {/* Dossier Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20 uppercase">
                      {selectedThreat.category} VECTOR
                    </span>
                    <span className="text-xs font-mono text-cyber-dim">&bull; Threat Dossier</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light mt-1">
                    {selectedThreat.name}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono font-bold px-3 py-1 rounded border ${
                      selectedThreat.severity === 'CRITICAL'
                        ? 'bg-sec-red/10 text-sec-red border-sec-red/20'
                        : 'bg-sec-amber/10 text-sec-amber border-sec-amber/20'
                    }`}
                  >
                    {selectedThreat.severity} THREAT
                  </span>

                  <button
                    onClick={() => {
                      playSound('pop');
                      window.dispatchEvent(new CustomEvent('open-attack-modal', { detail: selectedThreat.id }));
                    }}
                    className="px-2.5 py-1 rounded-md bg-sec-blue/10 hover:bg-sec-blue/20 text-sec-blue border border-sec-blue/30 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Open Full Attack Dossier Modal"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Dossier Modal</span>
                  </button>
                </div>
              </div>

              {/* Definition & How It Occurs */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <span className="text-[11px] font-mono text-cyber-dim font-bold uppercase tracking-wider block mb-1">
                    Threat Definition:
                  </span>
                  <p className="text-cyber-light font-sans leading-relaxed">
                    {selectedThreat.shortDefinition}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-cyber-surface border border-cyber-border space-y-1">
                  <span className="text-[11px] font-mono text-cyber-dim font-bold uppercase block">
                    How it Commonly Occurs:
                  </span>
                  <p className="text-cyber-muted font-sans text-xs leading-relaxed">
                    {selectedThreat.howItOccurs}
                  </p>
                </div>
              </div>

              {/* Warning Signs & Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-lg bg-sec-amber/10 border border-sec-amber/20 space-y-2">
                  <span className="text-sec-amber font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Warning Signs:
                  </span>
                  <ul className="space-y-1 text-cyber-muted">
                    {selectedThreat.warningSigns.map((sign, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-sec-amber font-mono">&bull;</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-sec-red/10 border border-sec-red/20 space-y-2">
                  <span className="text-sec-red font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> Potential Impact:
                  </span>
                  <ul className="space-y-1 text-cyber-muted">
                    {selectedThreat.potentialImpact.map((impact, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-sec-red font-mono">&bull;</span>
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prevention & Remediation */}
              <div className="space-y-3 pt-2 border-t border-cyber-border text-xs sm:text-sm">
                <div className="p-4 rounded-lg bg-sec-green/10 border border-sec-green/20 space-y-2">
                  <span className="text-sec-green font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Core Prevention Protocol:
                  </span>
                  <ul className="space-y-1.5 text-xs text-cyber-muted">
                    {selectedThreat.prevention.map((prev, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-sec-blue font-mono">&bull;</span>
                        <span>{prev}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-cyber-surface border border-cyber-border space-y-2">
                  <span className="text-cyber-light font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-sec-blue" /> What To Do If Affected:
                  </span>
                  <ul className="space-y-1.5 text-xs text-cyber-muted">
                    {selectedThreat.whatToDoIfAffected.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-sec-blue font-mono">&bull;</span>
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

