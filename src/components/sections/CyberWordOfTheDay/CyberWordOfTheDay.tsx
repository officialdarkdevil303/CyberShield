import React, { useState } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { CYBER_GLOSSARY_TERMS, GlossaryTerm } from '../../../data/cyberGlossaryData';
import { playSound } from '../../../utils/audio';

export const CyberWordOfTheDay: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentTerm: GlossaryTerm = CYBER_GLOSSARY_TERMS[currentIndex];

  const handleNextTerm = () => {
    playSound('pop');
    setCurrentIndex((prev) => (prev + 1) % CYBER_GLOSSARY_TERMS.length);
  };

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 shadow-sec-card space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-sec-blue" />
          <span className="text-xs font-mono font-bold text-cyber-light uppercase tracking-wider">
            CYBER WORD OF THE DAY
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20">
          TERM {currentIndex + 1} OF {CYBER_GLOSSARY_TERMS.length}
        </span>
      </div>

      {/* Main Term & Pronunciation */}
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light tracking-tight">
            {currentTerm.term}
          </h3>
          {currentTerm.pronunciation && (
            <span className="text-xs font-mono text-cyber-dim">
              {currentTerm.pronunciation}
            </span>
          )}
        </div>
        <span className="text-[11px] font-mono text-purple-400 font-semibold uppercase">
          Category: {currentTerm.category}
        </span>
      </div>

      {/* Definition */}
      <p className="text-xs sm:text-sm text-cyber-muted font-sans leading-relaxed">
        {currentTerm.definition}
      </p>

      {/* Example & Why It Matters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-cyber-border text-xs font-sans">
        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <strong className="text-sec-blue font-mono text-[10px] uppercase block mb-0.5">Real-World Scenario:</strong>
          <span className="text-cyber-muted text-xs">{currentTerm.realWorldExample}</span>
        </div>
        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <strong className="text-sec-green font-mono text-[10px] uppercase block mb-0.5">Why Defenders Care:</strong>
          <span className="text-cyber-muted text-xs">{currentTerm.whyItMatters}</span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex justify-end pt-1">
        <button
          onClick={handleNextTerm}
          className="px-3.5 py-1.5 rounded-lg bg-cyber-surface hover:bg-cyber-surface/80 text-cyber-muted hover:text-cyber-light border border-cyber-border text-xs font-mono flex items-center gap-2 transition-all cursor-pointer"
        >
          <span>Learn another term &rarr;</span>
          <RefreshCw className="w-3 h-3 text-sec-blue" />
        </button>
      </div>
    </div>
  );
};

