import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Monitor, ChevronDown, Check, Sparkles } from 'lucide-react';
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
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const options: { mode: ThemeMode; label: string; description: string; icon: typeof Moon }[] = [
    { 
      mode: 'dark', 
      label: 'Dark Mode', 
      description: 'Cinematic zero-trust void',
      icon: Moon 
    },
    { 
      mode: 'light', 
      label: 'Light Mode', 
      description: 'High-clarity editorial daylight',
      icon: Sun 
    },
    { 
      mode: 'system', 
      label: 'System Default', 
      description: `Follow OS (${resolvedTheme === 'dark' ? 'Dark' : 'Light'})`,
      icon: Monitor 
    }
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
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/80 hover:bg-slate-300 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-300 dark:border-white/[0.1] text-xs font-mono text-slate-700 dark:text-[#a7a6a6] hover:text-slate-900 dark:hover:text-white transition-all shadow-sm cursor-pointer whitespace-nowrap"
        title="Change Appearance Theme (Dark / Light / System)"
        aria-label="Theme settings"
        aria-expanded={isOpen}
      >
        <CurrentIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
        {!isCompact && (
          <span className="capitalize text-[11px] font-semibold text-slate-800 dark:text-slate-200">
            {theme === 'system' ? 'System' : theme}
          </span>
        )}
        <ChevronDown className={`w-3 h-3 text-slate-500 dark:text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white/95 dark:bg-[#0c0e12]/95 backdrop-blur-xl border border-slate-200 dark:border-white/[0.12] shadow-2xl p-1.5 space-y-1 animate-fadeIn z-50">
          <div className="px-3 py-1.5 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
            <span>APPEARANCE</span>
            <span className="text-[9px] text-blue-600 dark:text-blue-400 font-normal">Active: {theme}</span>
          </div>

          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.mode;

            return (
              <button
                key={opt.mode}
                onClick={() => handleSelect(opt.mode)}
                onMouseEnter={() => playSound('hover')}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    isSelected 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-400'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-sans font-bold leading-tight truncate">
                      {opt.label}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-tight truncate">
                      {opt.description}
                    </div>
                  </div>
                </div>
                {isSelected && (
                  <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 ml-1" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

