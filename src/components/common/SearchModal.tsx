import React, { useState, useEffect } from 'react';
import { Search, X, Shield, Lock, HelpCircle, ArrowRight, Globe } from 'lucide-react';
import { attacksData } from '../../data/attacksData';
import { preventionPillars } from '../../data/preventionData';
import { faqData } from '../../data/faqData';
import { playSound } from '../../utils/audio';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAttack?: (attackId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectAttack }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        playSound('pop');
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAttacks = attacksData.filter(
    (a) =>
      a.name.toLowerCase().includes(query.toLowerCase()) ||
      a.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPrevention = preventionPillars.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.tag.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFaqs = faqData.filter(
    (f) =>
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase())
  );

  const handleNavigate = (targetId: string, isAttackModal?: string) => {
    playSound('click');
    onClose();
    if (isAttackModal && onSelectAttack) {
      onSelectAttack(isAttackModal);
    }
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-cyber-charcoal border border-slate-200 dark:border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header Search Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-white/[0.08] gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search attacks, intelligence grid, URL scanner, FAQs..."
            className="w-full bg-transparent border-none text-slate-900 dark:text-white text-sm sm:text-base focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 font-sans"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Quick Sections */}
          {!query && (
            <div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-2">
                Quick Navigation & Tools
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Intelligence Grid', href: 'intelligence-grid' },
                  { label: 'Threats We Track', href: 'threats-we-track' },
                  { label: 'Threat Analyzer', href: 'threat-analyzer' },
                  { label: 'Phishing Case Study', href: 'featured-threat' },
                  { label: 'CyberShield Lab', href: 'cyber-lab' },
                  { label: 'Attack Simulator', href: 'attack-simulator' },
                  { label: 'Spot the Attack', href: 'spot-the-attack' },
                  { label: 'Threat Encyclopedia', href: 'threat-database' },
                  { label: '9 Defense Pillars', href: 'prevention' },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavigate(item.href)}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#08090B] border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/40 dark:hover:border-white/[0.2] text-left text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Attacks Results */}
          {query && filteredAttacks.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wider mb-2">
                Cyber Attacks ({filteredAttacks.length})
              </div>
              <div className="space-y-1.5">
                {filteredAttacks.map((attack) => (
                  <button
                    key={attack.id}
                    onClick={() => handleNavigate('threat-database', attack.id)}
                    className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#08090B] border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/40 dark:hover:border-white/[0.2] text-left transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white font-display">
                        {attack.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-md">
                        {attack.shortDesc}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-black/40 text-slate-700 dark:text-slate-400">
                      {attack.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Prevention Results */}
          {query && filteredPrevention.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider mb-2">
                Defense Pillars ({filteredPrevention.length})
              </div>
              <div className="space-y-1.5">
                {filteredPrevention.map((prev) => (
                  <button
                    key={prev.id}
                    onClick={() => handleNavigate('prevention')}
                    className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#08090B] border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/40 dark:hover:border-white/[0.2] text-left transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white font-display">
                        {prev.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-md">
                        {prev.subtitle}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-black/40 text-emerald-600 dark:text-emerald-400">
                      {prev.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Results */}
          {query && filteredFaqs.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider mb-2">
                FAQ Entries ({filteredFaqs.length})
              </div>
              <div className="space-y-1.5">
                {filteredFaqs.map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleNavigate('faq')}
                    className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#08090B] border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/40 dark:hover:border-white/[0.2] text-left transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white font-display">
                        {faq.question}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-md">
                        {faq.answer}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-black/40 text-slate-700 dark:text-slate-400">
                      FAQ
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && filteredAttacks.length === 0 && filteredPrevention.length === 0 && filteredFaqs.length === 0 && (
            <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-xs font-mono">
              No results found for "{query}". Try searching for 'phishing', 'mfa', or 'passwords'.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

