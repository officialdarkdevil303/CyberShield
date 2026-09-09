import React from 'react';
import { Bot } from 'lucide-react';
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
        className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
          isOpen
            ? 'bg-[var(--cs-text-primary)] text-[var(--cs-bg)] border-[var(--cs-text-primary)]'
            : 'bg-[var(--cs-surface)] border-[var(--cs-border)] text-[var(--cs-text-primary)] hover:border-[var(--cs-border-hover)] backdrop-blur-xl'
        }`}
        style={{ boxShadow: 'var(--cs-shadow-lg)' }}
        aria-label="Toggle Cyber-Assist AI Assistant"
      >
        <div className="relative">
          <div className="w-6 h-6 rounded-full bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] flex items-center justify-center text-[var(--cs-text-muted)] group-hover:text-[var(--cs-text-primary)] transition-colors">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--cs-success)]" />
        </div>

        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase hidden sm:block">
          {isOpen ? 'Close' : 'Assist'}
        </span>
      </button>
    </div>
  );
};
