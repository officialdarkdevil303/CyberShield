import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, ShieldCheck } from 'lucide-react';
import { faqData, FaqItem } from '../../data/faqData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08 });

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
    <section id="faq" className="relative py-20 bg-cyber-void border-b border-cyber-border cyber-grid-dots">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <SectionHeader
          badge="KNOWLEDGE BASE"
          title="FREQUENTLY ASKED QUESTIONS"
          subtitle="Clear, precise answers to common cybersecurity, authentication, and incident triage questions."
          badgeVariant="blue"
        />

        {/* Search filter input */}
        <div className="relative mb-6 max-w-md mx-auto">
          <Search className="w-4 h-4 text-cyber-dim absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs (e.g. MFA, malware, passwords)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs sm:text-sm text-cyber-light placeholder-cyber-dim focus:outline-none transition-all font-mono shadow-xs"
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'bg-cyber-card border-sec-blue shadow-sec-card'
                    : 'bg-cyber-surface border-cyber-border hover:border-cyber-border/80'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  onMouseEnter={() => playSound('hover')}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyber-card text-cyber-dim border border-cyber-border shrink-0">
                      {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-display font-bold text-cyber-light">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="w-6 h-6 rounded-md bg-cyber-card border border-cyber-border flex items-center justify-center shrink-0">
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-cyber-dim transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-sec-blue' : ''
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-cyber-border animate-fadeIn">
                    <p className="text-xs sm:text-sm text-cyber-muted leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 text-cyber-muted font-mono text-xs">
              <HelpCircle className="w-8 h-8 mx-auto text-cyber-dim mb-2" />
              <p>No FAQ entries match "{searchTerm}".</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

