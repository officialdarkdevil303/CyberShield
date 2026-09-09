import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Menu,
  X,
  Search,
  ChevronDown,
  ArrowUpRight,
  Globe,
  Terminal,
  Box,
  Target,
  BookOpen,
  Compass,
  Crosshair,
  ShieldCheck,
  Cpu,
  Activity,
  FileSearch,
  Award,
  Puzzle,
  Brain,
  Layers,
  Info,
} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { playSound } from '../../utils/audio';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenLab?: () => void;
  onOpenAssist?: () => void;
  onOpenFounder?: () => void;
}

interface NavDropdownItem {
  label: string;
  sectionId: string;
  icon: React.ElementType;
  description?: string;
}

interface NavItem {
  label: string;
  sectionId?: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Threats',
    children: [
      { label: 'Threat Intelligence', sectionId: 'threat-landscape', icon: Globe, description: 'Interactive threat landscape' },
      { label: 'Attack Types', sectionId: 'threat-database', icon: Layers, description: 'Encyclopedia of attack vectors' },
      { label: 'Kill Chain', sectionId: 'lifecycle', icon: Target, description: '6-stage attack lifecycle anatomy' },
    ],
  },
  {
    label: 'Tools',
    children: [
      { label: 'Scanner', sectionId: 'threat-analyzer', icon: FileSearch, description: 'Client-side URL & message analysis' },
      { label: 'Analyzer', sectionId: 'threat-analyzer', icon: Activity, description: 'Deep threat analysis engine' },
      { label: 'Readiness', sectionId: 'cyber-readiness', icon: ShieldCheck, description: 'Personal security assessment' },
    ],
  },
  {
    label: 'Lab',
    children: [
      { label: '3D Lab', sectionId: '3d-lab-trigger', icon: Box, description: '3D cybersecurity exploration' },
      { label: 'Simulator', sectionId: 'attack-simulator', icon: Terminal, description: 'Interactive attack drill scenarios' },
      { label: 'Challenges', sectionId: 'spot-the-attack', icon: Crosshair, description: 'Deception triage challenge' },
    ],
  },
  {
    label: 'Learn',
    children: [
      { label: 'Attack Journey', sectionId: 'journey', icon: Compass, description: '5-stage learning roadmap' },
      { label: 'Security Concepts', sectionId: 'what-is-attack', icon: Brain, description: 'How attacks work' },
      { label: 'Rankings', sectionId: 'prevention', icon: Award, description: 'Defense strategies & rankings' },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'About CyberShield', sectionId: 'about', icon: Info, description: 'Platform capabilities & mission' },
      { label: 'Founder: Dark Devil', sectionId: 'founder-trigger', icon: Shield, description: 'Behind The Shield • Creator Profile' },
      { label: 'Genesis Story', sectionId: 'behind-the-shield', icon: Terminal, description: 'Why CyberShield was built' },
    ],
  },
];

// Dropdown component
const NavDropdown: React.FC<{
  item: NavItem;
  onNavigate: (sectionId: string) => void;
  onOpenLab?: () => void;
  onOpenFounder?: () => void;
}> = ({ item, onNavigate, onOpenLab, onOpenFounder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!item.children) {
    return (
      <button
        onClick={() => onNavigate(item.sectionId!)}
        className="text-[var(--cs-text-muted)] hover:text-[var(--cs-text-primary)] transition-colors text-[13px] font-medium cursor-pointer px-1 py-1 tracking-tight"
      >
        {item.label}
      </button>
    );
  }

  return (
    <div ref={ref} className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button
        className="flex items-center gap-1 text-[var(--cs-text-muted)] hover:text-[var(--cs-text-primary)] transition-colors text-[13px] font-medium cursor-pointer px-1 py-1 tracking-tight"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{item.label}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="w-60 rounded-xl bg-[var(--cs-surface-modal)] border border-[var(--cs-border)] shadow-[var(--cs-shadow-lg)] backdrop-blur-2xl p-1.5 animate-slideDown">
            {item.children.map((child) => {
              const Icon = child.icon;
              const isLabTrigger = child.sectionId === '3d-lab-trigger';
              const isFounderTrigger = child.sectionId === 'founder-trigger';

              return (
                <button
                  key={child.label}
                  onClick={() => {
                    if (isFounderTrigger && onOpenFounder) {
                      onOpenFounder();
                    } else if (isLabTrigger && onOpenLab) {
                      onOpenLab();
                    } else {
                      onNavigate(child.sectionId);
                    }
                    setIsOpen(false);
                  }}
                  className="w-full flex items-start gap-3 p-2.5 rounded-lg text-left hover:bg-[var(--cs-surface-hover)] transition-colors cursor-pointer group"
                >
                  <div className="p-1.5 rounded-md bg-[var(--cs-surface-hover)] text-[var(--cs-text-muted)] group-hover:text-[var(--cs-text-primary)] shrink-0 mt-0.5 transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--cs-text-primary)] group-hover:text-[var(--cs-text-primary)] transition-colors tracking-tight">
                      {child.label}
                    </div>
                    {child.description && (
                      <div className="text-[11px] text-[var(--cs-text-dim)] leading-tight mt-0.5">
                        {child.description}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenLab,
  onOpenAssist,
  onOpenFounder,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    playSound('click');
    setMobileMenuOpen(false);
    setExpandedMobileSection(null);

    if (sectionId === 'founder-trigger') {
      onOpenFounder?.();
      return;
    }

    if (sectionId === '3d-lab-trigger') {
      onOpenLab?.();
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[var(--cs-nav-bg)] backdrop-blur-2xl border-b border-[var(--cs-nav-border)] py-3'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="group flex items-center gap-2.5 cursor-pointer shrink-0"
            aria-label="CyberShield"
          >
            <div className="w-7 h-7 rounded-md bg-[var(--cs-primary)] flex items-center justify-center text-white">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span className="font-display font-extrabold text-sm tracking-tighter text-[var(--cs-text-primary)]">
              CYBERSHIELD
            </span>
          </a>

          {/* Desktop Navigation — Minimal */}
          <nav className="hidden lg:flex items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <NavDropdown
                key={item.label}
                item={item}
                onNavigate={handleNavClick}
                onOpenLab={onOpenLab}
                onOpenFounder={onOpenFounder}
              />
            ))}

            {/* Direct Founder Navigation Pill */}
            <button
              onClick={() => {
                playSound('click');
                onOpenFounder?.();
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sec-blue/10 hover:bg-sec-blue/20 border border-sec-blue/30 text-sec-blue hover:text-[var(--cs-text-primary)] text-xs font-mono font-bold tracking-wider transition-all cursor-pointer shadow-xs group"
              title="Dark Devil — Founder of CyberShield"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>FOUNDER</span>
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <ThemeToggle isCompact />

            {/* Search */}
            <button
              onClick={onOpenSearch}
              className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-transparent hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border-subtle)] text-xs font-mono text-[var(--cs-text-dim)] hover:text-[var(--cs-text-primary)] transition-all cursor-pointer"
              title="Search CyberShield (⌘K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-[var(--cs-surface)] rounded border border-[var(--cs-border)] hidden md:inline">⌘K</kbd>
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => handleNavClick('threat-analyzer')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--cs-text-primary)] text-[var(--cs-bg)] font-semibold text-xs tracking-tight transition-all hover:opacity-90 active:scale-95 cursor-pointer"
            >
              <span>Scan URL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => {
                playSound('pop');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[var(--cs-text-primary)] cursor-pointer hover:bg-[var(--cs-surface-hover)] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu — Full screen overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--cs-backdrop)] backdrop-blur-2xl flex flex-col animate-fadeIn lg:hidden overflow-y-auto">
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--cs-border)]">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[var(--cs-primary)] flex items-center justify-center text-white">
                <Shield className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm font-display font-extrabold text-[var(--cs-text-primary)] tracking-tighter">
                CYBERSHIELD
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[var(--cs-text-primary)] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Nav Items — Large typography */}
          <div className="px-6 py-8 flex-1 space-y-1">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.sectionId!)}
                    className="w-full text-left py-4 text-2xl font-display font-bold text-[var(--cs-text-primary)] hover:text-[var(--cs-text-secondary)] transition-colors cursor-pointer tracking-tight"
                  >
                    {item.label}
                  </button>
                );
              }

              const isExpanded = expandedMobileSection === item.label;

              return (
                <div key={item.label}>
                  <button
                    onClick={() => setExpandedMobileSection(isExpanded ? null : item.label)}
                    className="w-full text-left py-4 text-2xl font-display font-bold text-[var(--cs-text-primary)] hover:text-[var(--cs-text-secondary)] transition-colors flex items-center justify-between cursor-pointer tracking-tight"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`w-5 h-5 text-[var(--cs-text-dim)] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="pl-4 space-y-1 pb-3 animate-slideDown">
                      {item.children.map((child) => {
                        const Icon = child.icon;
                        return (
                          <button
                            key={child.label}
                            onClick={() => handleNavClick(child.sectionId)}
                            className="w-full flex items-center gap-3 py-3 px-3 rounded-lg text-left hover:bg-[var(--cs-surface-hover)] transition-colors cursor-pointer"
                          >
                            <Icon className="w-4 h-4 text-[var(--cs-text-muted)] shrink-0" />
                            <div>
                              <div className="text-base font-medium text-[var(--cs-text-secondary)]">{child.label}</div>
                              {child.description && (
                                <div className="text-xs text-[var(--cs-text-dim)] mt-0.5">{child.description}</div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Bottom Actions */}
          <div className="px-6 py-6 border-t border-[var(--cs-border)] space-y-3">
            {onOpenLab && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLab();
                }}
                className="w-full py-3.5 rounded-xl bg-[var(--cs-surface)] border border-[var(--cs-border)] text-[var(--cs-text-primary)] font-semibold text-center text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <Box className="w-4 h-4 text-[var(--cs-text-muted)]" />
                Launch 3D Defense Lab
              </button>
            )}
            <button
              onClick={() => handleNavClick('threat-analyzer')}
              className="w-full py-3.5 rounded-xl bg-[var(--cs-text-primary)] text-[var(--cs-bg)] font-semibold text-center text-sm cursor-pointer"
            >
              Scan a URL Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};
