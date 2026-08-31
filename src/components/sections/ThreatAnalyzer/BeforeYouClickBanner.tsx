import React from 'react';
import { ShieldAlert, ArrowRight, Zap } from 'lucide-react';
import { playSound } from '../../../utils/audio';

interface BeforeYouClickBannerProps {
  onCheckFirstClick: () => void;
}

export const BeforeYouClickBanner: React.FC<BeforeYouClickBannerProps> = ({ onCheckFirstClick }) => {
  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-950/60 via-slate-900/80 to-purple-950/60 border border-cyan-500/30 p-5 sm:p-6 shadow-2xl glass-panel group">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.25)]">
            <ShieldAlert className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 tracking-wider uppercase flex items-center gap-1">
                <Zap className="w-2.5 h-2.5" /> BEFORE YOU CLICK
              </span>
              <span className="text-xs font-mono text-slate-400 hidden md:inline">Instant Safety Triage</span>
            </div>
            <h3 className="text-base sm:text-lg font-display font-bold text-white">
              Got a suspicious link? Don't open it. <span className="text-cyan-300 underline decoration-cyan-500/50">Scan it first.</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 max-w-xl">
              Prevent credential phishing and malware drops before any browser request executes.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            playSound('click');
            onCheckFirstClick();
          }}
          onMouseEnter={() => playSound('hover')}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan hover:shadow-neon-cyan-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shrink-0"
        >
          <span>CHECK IT FIRST</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
