import React, { useState } from 'react';
import { Shield, ShieldAlert, ArrowRight, CheckCircle2, Search, Filter } from 'lucide-react';
import { comparisonData, AttackComparisonItem } from '../../data/comparisonData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const AttackComparison: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Social', 'Malware', 'Web', 'Identity', 'Network', 'Endpoint'];

  const filteredItems = comparisonData.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.threat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.primaryDefense.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.threatVector.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="comparison" className="relative py-24 bg-cyber-dark/80 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Defense Matrix"
          title="CYBER ATTACK vs PREVENTION"
          subtitle="Direct side-by-side comparison of malicious threat vectors versus their corresponding cryptographic and architectural countermeasures."
          glowColor="cyan"
        />

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search threat or defense..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-cyber-navy/90 border border-slate-700 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playSound('click');
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-neon-cyan'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Comparison Table */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/30 glass-panel shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-cyber-dark/90 border-b border-cyan-500/20 text-slate-300 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-4 px-6 text-rose-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-400" /> Offensive Threat Vector
                  </th>
                  <th className="py-4 px-6 text-emerald-400">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-400" /> Primary Shield Countermeasure
                    </div>
                  </th>
                  <th className="py-4 px-6 text-cyan-400 text-center">Effectiveness</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {filteredItems.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-800/30 transition-colors group"
                  >
                    {/* Offensive Side */}
                    <td className="py-4 px-6 space-y-1 align-top max-w-xs sm:max-w-md">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white group-hover:text-rose-300 transition-colors">
                          {item.threat}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/30">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-slate-300 text-xs font-sans">
                        {item.threatDescription}
                      </p>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Vector: {item.threatVector}
                      </div>
                    </td>

                    {/* Defensive Side */}
                    <td className="py-4 px-6 space-y-1 align-top max-w-xs sm:max-w-md">
                      <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item.primaryDefense}</span>
                      </div>
                      <p className="text-slate-300 text-xs font-sans">
                        {item.defenseMechanism}
                      </p>
                    </td>

                    {/* Effectiveness Column */}
                    <td className="py-4 px-6 align-middle text-center">
                      <div className="inline-flex flex-col items-center gap-1">
                        <span className="font-mono font-bold text-cyan-300 text-sm">
                          {item.effectiveness}%
                        </span>
                        <div className="w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full"
                            style={{ width: `${item.effectiveness}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
