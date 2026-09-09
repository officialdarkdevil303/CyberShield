import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, ShieldCheck } from 'lucide-react';
import { faqData, FaqItem } from '../../data/faqData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const FaqSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredFaqs = faqData.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (id: string) => {
    playSound('pop');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-24 bg-cyber-void border-t border-cyan-500/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Knowledge Base"
          title="FREQUENTLY ASKED QUESTIONS"
          subtitle="Clear, jargon-free answers to the most common cybersecurity, privacy, and incident containment questions."
          glowColor="purple"
        />

        {/* Search filter input */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs (e.g. MFA, phone, hacked, ransomware)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cyber-navy/90 border border-slate-700 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none glass-panel"
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-cyber-navy/95 border-purple-500/60 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                    : 'bg-cyber-slate/30 border-slate-700/60 hover:border-purple-500/40 hover:bg-cyber-navy/50'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  onMouseEnter={() => playSound('hover')}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 shrink-0">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-display font-bold text-white">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0">
                    <ChevronDown
                      className={`w-4 h-4 text-purple-400 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-800 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              <HelpCircle className="w-10 h-10 mx-auto text-slate-600 mb-2" />
              <p className="text-sm">No FAQ entries match "{searchTerm}".</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
