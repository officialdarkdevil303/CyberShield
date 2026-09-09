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
      label: 'Dark',
      description: 'Deep navy interface',
      icon: Moon,
    },
    {
      mode: 'light',
      label: 'Light',
      description: 'Clean professional mode',
      icon: Sun,
    },
    {
      mode: 'system',
      label: 'System',
      description: `Follows OS (${resolvedTheme === 'dark' ? 'Dark' : 'Light'})`,
      icon: Monitor,
    },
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
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-muted)] hover:text-[var(--cs-text-primary)] transition-all cursor-pointer"
        title="Change theme"
        aria-label="Theme settings"
        aria-expanded={isOpen}
      >
        <CurrentIcon className="w-3.5 h-3.5 text-[var(--cs-primary-text)] shrink-0" />
        {!isCompact && (
          <span className="capitalize text-[11px] font-medium">
            {theme === 'system' ? 'System' : theme}
          </span>
        )}
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-[var(--cs-surface-modal)] border border-[var(--cs-border)] shadow-[var(--cs-shadow-lg)] backdrop-blur-xl p-1.5 space-y-0.5 animate-slideDown z-50">
          <div className="px-3 py-1.5 text-[10px] font-mono font-semibold text-[var(--cs-text-muted)] uppercase tracking-wider border-b border-[var(--cs-border)] mb-1">
            Appearance
          </div>

          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.mode;

            return (
              <button
                key={opt.mode}
                onClick={() => handleSelect(opt.mode)}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--cs-primary-subtle)] text-[var(--cs-primary-text)]'
                    : 'text-[var(--cs-text-secondary)] hover:bg-[var(--cs-surface-hover)] hover:text-[var(--cs-text-primary)]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`p-1.5 rounded-md shrink-0 ${
                      isSelected
                        ? 'bg-[var(--cs-primary)] text-white'
                        : 'bg-[var(--cs-surface-hover)] text-[var(--cs-text-muted)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold leading-tight truncate">{opt.label}</div>
                    <div className="text-[10px] font-mono text-[var(--cs-text-muted)] leading-tight truncate">
                      {opt.description}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[var(--cs-primary)] shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
