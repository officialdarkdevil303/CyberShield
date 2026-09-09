import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Monitor, ChevronDown, Check } from 'lucide-react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';
import { playSound } from '../../utils/audio';

interface ThemeToggleProps {
  className?: string;
  isCompact?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', isCompact = false }) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const options: { mode: ThemeMode; label: string; icon: any }[] = [
    { mode: 'dark', label: 'Dark Mode', icon: Moon },
    { mode: 'light', label: 'Light Mode', icon: Sun },
    { mode: 'system', label: 'System Default', icon: Monitor }
  ];

  const handleSelect = (mode: ThemeMode) => {
    playSound('pop');
    setTheme(mode);
    setIsOpen(false);
  };

  const CurrentIcon = resolvedTheme === 'dark' ? Moon : Sun;

  return (
    <div className={`relative shrink-0 ${className}`} ref={dropdownRef}>
      <button
        onClick={() => {
          playSound('click');
          setIsOpen(!isOpen);
        }}
        onMouseEnter={() => playSound('hover')}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-all shadow-sm whitespace-nowrap shrink-0"
        title="Change Appearance Theme (Dark / Light / System)"
        aria-label="Theme settings"
      >
        <CurrentIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        {!isCompact && (
          <span className="capitalize whitespace-nowrap">{theme === 'system' ? 'System' : theme}</span>
        )}
        <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl bg-cyber-dark/95 backdrop-blur-xl border border-cyan-500/30 shadow-2xl p-1.5 space-y-1 animate-fadeIn z-50">
          <div className="px-2.5 py-1 text-[10px] font-mono font-bold text-slate-400 uppercase border-b border-slate-800">
            Appearance
          </div>

          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.mode;

            return (
              <button
                key={opt.mode}
                onClick={() => handleSelect(opt.mode)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{opt.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
