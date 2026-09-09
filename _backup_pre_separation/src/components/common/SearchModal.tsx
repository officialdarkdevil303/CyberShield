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
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-cyber-void/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-cyber-navy/95 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden glass-panel">
        {/* Header Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-cyan-500/20 gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search attacks, defenses, URL scanner, FAQs, or security protocols..."
            className="w-full bg-transparent border-none text-white text-base focus:outline-none placeholder-slate-400 font-sans"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Quick Sections */}
          {!query && (
            <div>
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2">
                Quick Navigation & Tools
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Threat Analyzer', href: 'threat-analyzer' },
                  { label: 'Phishing Simulator', href: 'simulator' },
                  { label: 'Security Score', href: 'checker' },
                  { label: 'Attack Lifecycle', href: 'lifecycle' },
                  { label: 'Incident Response', href: 'incident' },
                  { label: 'Student Defense', href: 'students' },
                ].map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavigate(item.href)}
                    className="text-left px-3 py-2 rounded-lg bg-cyber-slate/50 border border-slate-700/60 hover:border-cyan-500/50 hover:bg-cyan-950/30 text-xs text-slate-300 hover:text-cyan-200 transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Attacks Matches */}
          {filteredAttacks.length > 0 && (
            <div>
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> Cyber Attacks ({filteredAttacks.length})
              </div>
              <div className="space-y-1.5">
                {filteredAttacks.map((attack) => (
                  <button
                    key={attack.id}
                    onClick={() => handleNavigate('attacks', attack.id)}
                    className="w-full text-left p-2.5 rounded-lg bg-cyber-slate/40 hover:bg-cyan-950/40 border border-slate-700/40 hover:border-cyan-500/40 transition-all flex items-start justify-between group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white group-hover:text-cyan-300">
                        {attack.name}
                      </div>
                      <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                        {attack.shortDesc}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      {attack.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Prevention Matches */}
          {filteredPrevention.length > 0 && (
            <div>
              <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Prevention Pillars ({filteredPrevention.length})
              </div>
              <div className="space-y-1.5">
                {filteredPrevention.map((prev) => (
                  <button
                    key={prev.id}
                    onClick={() => handleNavigate('prevention')}
                    className="w-full text-left p-2.5 rounded-lg bg-cyber-slate/40 hover:bg-emerald-950/40 border border-slate-700/40 hover:border-emerald-500/40 transition-all flex items-start justify-between group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white group-hover:text-emerald-300">
                        {prev.title}
                      </div>
                      <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                        {prev.description}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {prev.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Matches */}
          {filteredFaqs.length > 0 && (
            <div>
              <div className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" /> FAQs & Answers ({filteredFaqs.length})
              </div>
              <div className="space-y-1.5">
                {filteredFaqs.map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleNavigate('faq')}
                    className="w-full text-left p-2.5 rounded-lg bg-cyber-slate/40 hover:bg-purple-950/40 border border-slate-700/40 hover:border-purple-500/40 transition-all group"
                  >
                    <div className="text-sm font-semibold text-white group-hover:text-purple-300">
                      {faq.question}
                    </div>
                    <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {faq.answer}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && filteredAttacks.length === 0 && filteredPrevention.length === 0 && filteredFaqs.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <Search className="w-8 h-8 mx-auto text-slate-600 mb-2" />
              <p className="text-sm">No cybersecurity topics matching "{query}"</p>
              <p className="text-xs text-slate-500 mt-1">Try searching "phishing", "mfa", "ransomware", or "passwords"</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-cyber-dark/80 border-t border-cyan-500/20 text-[11px] font-mono text-slate-500 flex items-center justify-between">
          <span>Press ESC to close</span>
          <span>CyberShield Intelligence Matrix</span>
        </div>
      </div>
    </div>
  );
};
