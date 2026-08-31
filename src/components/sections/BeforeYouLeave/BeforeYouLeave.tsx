import React from 'react';
import { Globe, MessageSquareText, BookOpen, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { GlowingShield } from '../../common/GlowingShield';
import { playSound } from '../../../utils/audio';

export const BeforeYouLeave: React.FC = () => {
  const handleScroll = (href: string) => {
    playSound('click');
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-cyber-void via-cyber-dark to-cyber-void border-t border-cyan-500/20 overflow-hidden">
      {/* Background Center Glowing Cyber Shield Visual */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 transform scale-125">
        <GlowingShield size="hero" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-bold tracking-wider">FINAL DEFENSE CHECKPOINT</span>
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            ONE LAST QUESTION
          </h2>
          <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            If you received a suspicious link or urgent message right now, would you know what to do?
          </p>
        </div>

        {/* 3 Prominent Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => handleScroll('#threat-analyzer')}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 bg-size-200 text-slate-950 font-display font-extrabold text-sm tracking-wide shadow-neon-cyan hover:shadow-neon-cyan-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Globe className="w-4 h-4 text-slate-950" />
            <span>SCAN IT (URL SCANNER)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleScroll('#threat-analyzer')}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-display font-extrabold text-sm tracking-wide shadow-neon-purple transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <MessageSquareText className="w-4 h-4" />
            <span>ANALYZE IT (MESSAGE SCAN)</span>
          </button>

          <button
            onClick={() => handleScroll('#attack-simulator')}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 hover:border-cyan-400 transition-all glass-panel transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>LEARN HOW (SIMULATOR)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
