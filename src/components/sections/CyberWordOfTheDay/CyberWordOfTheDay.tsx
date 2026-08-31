import React, { useState } from 'react';
import { BookOpen, RefreshCw, Sparkles, Volume2, ArrowRight } from 'lucide-react';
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
    <div className="rounded-2xl bg-cyber-navy/90 border border-cyan-500/30 p-6 sm:p-8 glass-panel shadow-2xl space-y-5">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            CYBER WORD OF THE DAY
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
          TERM {currentIndex + 1} OF {CYBER_GLOSSARY_TERMS.length}
        </span>
      </div>

      {/* Main Term & Pronunciation */}
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-300 tracking-tight">
            {currentTerm.term}
          </h3>
          {currentTerm.pronunciation && (
            <span className="text-xs font-mono text-slate-400">
              {currentTerm.pronunciation}
            </span>
          )}
        </div>
        <span className="text-[11px] font-mono text-purple-300 font-semibold uppercase">
          Category: {currentTerm.category}
        </span>
      </div>

      {/* Definition */}
      <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
        {currentTerm.definition}
      </p>

      {/* Example & Why It Matters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-xs font-sans">
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
          <strong className="text-cyan-300 font-mono text-[10px] uppercase block mb-0.5">Real-World Scenario:</strong>
          <span className="text-slate-300 text-xs">{currentTerm.realWorldExample}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
          <strong className="text-emerald-300 font-mono text-[10px] uppercase block mb-0.5">Why Defenders Care:</strong>
          <span className="text-slate-300 text-xs">{currentTerm.whyItMatters}</span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex justify-end pt-1">
        <button
          onClick={handleNextTerm}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 border border-slate-700 hover:border-cyan-500/40 text-xs font-mono flex items-center gap-2 transition-all"
        >
          <span>Learn another term &rarr;</span>
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
