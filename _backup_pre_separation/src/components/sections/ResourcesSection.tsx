import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, Code2, Layers, Key, Search, AlertTriangle, Terminal, Award, BookOpen } from 'lucide-react';
import { resourcesData, ResourceItem } from '../../data/resourcesData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const ResourcesSection: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = [
    'All',
    'Frameworks & Standards',
    'Free Security Tools',
    'Threat Intelligence',
    'Cyber Careers & Certs'
  ];

  const filteredResources = selectedCat === 'All'
    ? resourcesData
    : resourcesData.filter((r) => r.category === selectedCat);

  const getResourceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-cyan-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-amber-400" />;
      case 'Layers': return <Layers className="w-6 h-6 text-purple-400" />;
      case 'Key': return <Key className="w-6 h-6 text-emerald-400" />;
      case 'Search': return <Search className="w-6 h-6 text-blue-400" />;
      case 'AlertTriangle': return <AlertTriangle className="w-6 h-6 text-rose-400" />;
      case 'Terminal': return <Terminal className="w-6 h-6 text-cyan-400" />;
      case 'Award': return <Award className="w-6 h-6 text-amber-400" />;
      default: return <BookOpen className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="resources" className="relative py-24 bg-cyber-dark/70 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Authority Hub & Careers"
          title="SECURITY RESOURCES & CAREERS"
          subtitle="Curated authoritative frameworks from CISA, NIST, and OWASP, free open-source privacy utilities, and career pathways for aspiring security professionals."
          glowColor="cyan"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playSound('click');
                setSelectedCat(cat);
              }}
              onMouseEnter={() => playSound('hover')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all ${
                selectedCat === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-neon-cyan scale-105'
                  : 'bg-cyber-navy/80 text-slate-300 border border-slate-700 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="relative rounded-2xl bg-cyber-navy/60 border border-slate-700/60 hover:border-cyan-500/50 p-6 glass-panel glass-panel-hover flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-cyan-400 transition-colors">
                    {getResourceIcon(res.icon)}
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {res.badge}
                  </span>
                </div>

                <h3 className="text-base font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {res.title}
                </h3>

                <span className="text-[11px] font-mono text-cyan-400 mt-1 block">
                  {res.authoritativeSource}
                </span>

                <p className="text-xs text-slate-300 mt-2 leading-relaxed font-sans">
                  {res.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSound('click')}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-cyan-950/60 border border-slate-700 hover:border-cyan-500/60 text-cyan-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-sm"
                >
                  <span>{res.linkText}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
