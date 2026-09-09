import React from 'react';
import { ShieldAlert, ArrowRight, Zap, Shield } from 'lucide-react';
import { playSound } from '../../../utils/audio';

interface BeforeYouClickBannerProps {
  onCheckFirstClick: () => void;
}

export const BeforeYouClickBanner: React.FC<BeforeYouClickBannerProps> = ({ onCheckFirstClick }) => {
  return (
    <div className="relative mb-8 overflow-hidden rounded-xl bg-cyber-card border border-cyber-border p-5 sm:p-6 shadow-sec-card">
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-10 h-10 rounded-lg bg-sec-blue/10 border border-sec-blue/20 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-sec-blue" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-0.5">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20 tracking-wider uppercase flex items-center gap-1">
                <Shield className="w-2.5 h-2.5" /> BEFORE YOU CLICK
              </span>
              <span className="text-xs font-mono text-cyber-dim hidden md:inline">Safety Triage Protocol</span>
            </div>
            <h3 className="text-sm sm:text-base font-display font-extrabold text-cyber-light">
              Got a suspicious link? Don't open it. <span className="text-sec-blue">Scan it first.</span>
            </h3>
            <p className="text-xs text-cyber-muted mt-0.5 max-w-xl font-sans">
              Prevent credential harvesting and malware execution before any browser network request is sent.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            playSound('click');
            onCheckFirstClick();
          }}
          onMouseEnter={() => playSound('hover')}
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white font-bold font-mono text-xs transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-xs"
        >
          <span>CHECK IT FIRST</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

