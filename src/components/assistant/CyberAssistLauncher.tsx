import React from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { playSound } from '../../utils/audio';

interface CyberAssistLauncherProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const CyberAssistLauncher: React.FC<CyberAssistLauncherProps> = ({ isOpen, onToggle }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={() => {
          playSound('pop');
          onToggle();
        }}
        onMouseEnter={() => playSound('hover')}
        className={`group relative flex items-center gap-2.5 px-4 py-3 rounded-full border transition-all duration-300 shadow-2xl ${
          isOpen
            ? 'bg-blue-500 text-slate-950 border-blue-300 shadow-neon-blue scale-105'
            : 'bg-cyber-navy/95 border-blue-500/50 hover:border-blue-400 text-white hover:shadow-neon-blue backdrop-blur-xl'
        }`}
        aria-label="Toggle Cyber-Assist AI Assistant"
      >
        <div className="relative">
          <div className="w-7 h-7 rounded-full bg-slate-950/80 border border-blue-400 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
            <Bot className="w-4 h-4" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-ping" />
        </div>

        <div className="text-left font-mono">
          <div className="text-xs font-bold font-display tracking-wide uppercase leading-tight">
            {isOpen ? 'CLOSE ASSIST' : 'SHIELD AI'}
          </div>
          <div className="text-[9px] text-blue-300 font-semibold opacity-90 hidden sm:block">
            STATUS: ONLINE
          </div>
        </div>
      </button>
    </div>
  );
};
