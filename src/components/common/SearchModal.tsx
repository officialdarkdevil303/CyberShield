import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { attacksData } from '../../data/attacksData';
import { preventionPillars } from '../../data/preventionData';
import { faqData } from '../../data/faqData';
import { playSound } from '../../utils/audio';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAttack?: (attackId: string) => void;
  onOpenFounder?: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectAttack, onOpenFounder }) => {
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

  const q = query.toLowerCase().trim();

  const isFounderMatch =
    q.length > 0 &&
    ('dark devil'.includes(q) ||
      'darkdevil'.includes(q) ||
      'founder'.includes(q) ||
      'creator'.includes(q) ||
      'behind the shield'.includes(q) ||
      'architect'.includes(q));

  const filteredAttacks = attacksData.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.shortDesc.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
  );

  const filteredPrevention = preventionPillars.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q)
  );

  const filteredFaqs = faqData.filter(
    (f) =>
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q)
  );

  const handleNavigate = (targetId: string, isAttackModal?: string, isFounder?: boolean) => {
    playSound('click');
    onClose();
    setQuery('');
    if (isFounder && onOpenFounder) {
      onOpenFounder();
      return;
    }
    if (isAttackModal && onSelectAttack) {
      onSelectAttack(isAttackModal);
    }
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 animate-fadeIn"
      style={{ background: 'var(--cs-overlay)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-2xl rounded-xl border overflow-hidden"
        style={{
          background: 'var(--cs-surface-modal)',
          borderColor: 'var(--cs-border)',
          boxShadow: 'var(--cs-shadow-xl)',
        }}
      >
        {/* Search Input */}
        <div className="flex items-center px-4 py-3.5 gap-3" style={{ borderBottom: '1px solid var(--cs-border)' }}>
          <Search className="w-5 h-5" style={{ color: 'var(--cs-primary)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search attacks, tools, FAQs..."
            className="w-full bg-transparent border-none text-sm sm:text-base focus:outline-none font-sans"
            style={{ color: 'var(--cs-text-primary)' }}
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg cursor-pointer transition-colors"
            style={{ color: 'var(--cs-text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Quick Navigation */}
          {!query && (
            <div>
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--cs-text-muted)' }}>
                Quick Navigation
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Founder: Dark Devil', href: 'founder', isFounder: true },
                  { label: 'Threat Radar', href: 'threat-radar' },
                  { label: 'Kill Chain', href: 'lifecycle' },
                  { label: 'URL Scanner', href: 'threat-analyzer' },
                  { label: 'Attack Simulator', href: 'attack-simulator' },
                  { label: 'Spot the Attack', href: 'spot-the-attack' },
                  { label: 'Threat Database', href: 'threat-database' },
                  { label: 'Security Journey', href: 'journey' },
                  { label: 'Readiness Audit', href: 'cyber-readiness' },
                  { label: 'Defense Strategies', href: 'prevention' },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavigate(item.href, undefined, item.isFounder)}
                    className="p-2.5 rounded-lg border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer"
                    style={{
                      background: item.isFounder ? 'rgba(59, 130, 246, 0.08)' : 'var(--cs-surface)',
                      borderColor: item.isFounder ? 'rgba(59, 130, 246, 0.3)' : 'var(--cs-border)',
                      color: item.isFounder ? 'var(--cs-primary-text)' : 'var(--cs-text-secondary)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--cs-border-hover)';
                      e.currentTarget.style.color = 'var(--cs-text-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = item.isFounder ? 'rgba(59, 130, 246, 0.3)' : 'var(--cs-border)';
                      e.currentTarget.style.color = item.isFounder ? 'var(--cs-primary-text)' : 'var(--cs-text-secondary)';
                    }}
                  >
                    <span className="font-semibold">{item.label}</span>
                    <ArrowRight className="w-3 h-3" style={{ color: item.isFounder ? 'var(--cs-primary)' : 'var(--cs-text-dim)' }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Founder Match Card */}
          {query && isFounderMatch && (
            <div className="p-3.5 rounded-xl border border-sec-blue/40 bg-sec-blue/5 flex items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-3">
                <img
                  src="/dark-devil.jpg"
                  alt="Dark Devil"
                  className="w-10 h-10 rounded-lg object-cover border border-sec-blue/40"
                />
                <div>
                  <div className="text-xs font-bold text-[var(--cs-text-primary)] flex items-center gap-1.5">
                    <span>Dark Devil</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sec-blue/20 text-sec-blue font-bold">FOUNDER</span>
                  </div>
                  <div className="text-[11px] text-[var(--cs-text-muted)]">
                    Behind The Shield &bull; Creator &amp; Chief Architect of CyberShield
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleNavigate('founder', undefined, true)}
                className="px-3 py-1.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white text-xs font-mono font-bold shrink-0 cursor-pointer shadow-xs"
              >
                View Profile &rarr;
              </button>
            </div>
          )}

          {/* Attack Results */}
          {query && filteredAttacks.length > 0 && (
            <div>
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--cs-danger)' }}>
                Cyber Attacks ({filteredAttacks.length})
              </div>
              <div className="space-y-1.5">
                {filteredAttacks.map((attack) => (
                  <button
                    key={attack.id}
                    onClick={() => handleNavigate('threat-database', attack.id)}
                    className="w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between cursor-pointer hover:opacity-80"
                    style={{
                      background: 'var(--cs-surface)',
                      borderColor: 'var(--cs-border)',
                    }}
                  >
                    <div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--cs-text-primary)' }}>
                        {attack.name}
                      </div>
                      <div className="text-[11px] truncate max-w-md" style={{ color: 'var(--cs-text-muted)' }}>
                        {attack.shortDesc}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded" style={{ background: 'var(--cs-danger-subtle)', color: 'var(--cs-danger)' }}>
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
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--cs-success)' }}>
                Defense Strategies ({filteredPrevention.length})
              </div>
              <div className="space-y-1.5">
                {filteredPrevention.map((prev) => (
                  <button
                    key={prev.id}
                    onClick={() => handleNavigate('prevention')}
                    className="w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between cursor-pointer hover:opacity-80"
                    style={{
                      background: 'var(--cs-surface)',
                      borderColor: 'var(--cs-border)',
                    }}
                  >
                    <div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--cs-text-primary)' }}>
                        {prev.title}
                      </div>
                      <div className="text-[11px] truncate max-w-md" style={{ color: 'var(--cs-text-muted)' }}>
                        {prev.subtitle}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded" style={{ background: 'var(--cs-success-subtle)', color: 'var(--cs-success)' }}>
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
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--cs-primary)' }}>
                FAQ ({filteredFaqs.length})
              </div>
              <div className="space-y-1.5">
                {filteredFaqs.map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleNavigate('faq')}
                    className="w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between cursor-pointer hover:opacity-80"
                    style={{
                      background: 'var(--cs-surface)',
                      borderColor: 'var(--cs-border)',
                    }}
                  >
                    <div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--cs-text-primary)' }}>
                        {faq.question}
                      </div>
                      <div className="text-[11px] truncate max-w-md" style={{ color: 'var(--cs-text-muted)' }}>
                        {faq.answer}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded" style={{ background: 'var(--cs-primary-subtle)', color: 'var(--cs-primary)' }}>
                      FAQ
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {query && filteredAttacks.length === 0 && filteredPrevention.length === 0 && filteredFaqs.length === 0 && (
            <div className="text-center py-8 text-xs font-mono" style={{ color: 'var(--cs-text-muted)' }}>
              No results found for "{query}". Try searching for 'phishing', 'mfa', or 'passwords'.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
