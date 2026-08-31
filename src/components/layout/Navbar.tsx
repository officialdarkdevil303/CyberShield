import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Search, AlertTriangle, ChevronRight, ChevronDown, Globe, Sparkles } from 'lucide-react';
import { AudioToggle } from '../common/AudioToggle';
import { playSound } from '../../utils/audio';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [easterEggClicks, setEasterEggClicks] = useState(0);
  const [showEasterEggToast, setShowEasterEggToast] = useState(false);

  const handleVersionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSound('pop');
    const newCount = easterEggClicks + 1;
    setEasterEggClicks(newCount);

    if (newCount >= 5) {
      playSound('success');
      setShowEasterEggToast(true);
      setEasterEggClicks(0);
      setTimeout(() => {
        setShowEasterEggToast(false);
      }, 4000);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Active section detection
      const sections = [
        'hero', 'command-center', 'attacks', 'threat-database', 'attack-simulator',
        'spot-the-attack', 'myths-facts', 'prevention', 'simulator', 'threat-analyzer',
        'cyber-readiness', 'journey', 'decisions', 'dashboard', 'threat-watch',
        'tips', 'students', 'incident', 'about', 'faq', 'resources'
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section === 'threat-scanner' ? 'threat-analyzer' : section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('.navbar-more-container')) {
        setMoreDropdownOpen(false);
      }
    };
    if (moreDropdownOpen) {
      document.addEventListener('click', handleDocumentClick);
    }
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [moreDropdownOpen]);

  const primaryNavLinks = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'Threats', href: '#threat-database', id: 'threat-database' },
    { label: 'Scanner', href: '#threat-analyzer', id: 'threat-analyzer' },
    { label: 'Simulator', href: '#attack-simulator', id: 'attack-simulator' },
    { label: 'Challenges', href: '#spot-the-attack', id: 'spot-the-attack' },
    { label: 'Journey', href: '#journey', id: 'journey' },
    { label: 'Readiness', href: '#cyber-readiness', id: 'cyber-readiness' },
    { label: 'About', href: '#about', id: 'about' },
  ];

  const moreNavLinks = [
    { label: 'Live Attack Map', href: '#threat-radar-map', id: 'threat-radar-map' },
    { label: 'Threat Radar & SOC', href: '#dashboard', id: 'dashboard' },
    { label: 'Threat Watch (News)', href: '#threat-watch', id: 'threat-watch' },
    { label: 'Crisis Drills', href: '#decisions', id: 'decisions' },
    { label: 'Myths vs Facts', href: '#myths-facts', id: 'myths-facts' },
    { label: 'For Students', href: '#students', id: 'students' },
    { label: 'Incident Protocol', href: '#incident', id: 'incident' },
    { label: 'Security Tips', href: '#tips', id: 'tips' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Resources', href: '#resources', id: 'resources' },
  ];

  const handleNavClick = (href: string) => {
    playSound('click');
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Cybersecurity Easter Egg Floating HUD Toast */}
      {showEasterEggToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fadeIn pointer-events-none">
          <div className="px-5 py-2.5 rounded-2xl bg-cyber-dark/95 border border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.4)] backdrop-blur-md flex items-center gap-3 font-mono text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>
              <strong className="text-cyan-300">SYSTEM STATUS: CURIOUS</strong> &bull; "Think before you click." 🛡️
            </span>
          </div>
        </div>
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-cyber-void/90 backdrop-blur-xl border-b border-cyan-500/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#hero');
              }}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 via-cyan-500 to-blue-600 p-0.5 shadow-[0_0_15px_rgba(239,68,68,0.4)] flex items-center justify-center transition-transform group-hover:scale-105">
                <img
                  src="/dark-devil.jpg"
                  alt="Dark Devil Security Lab"
                  className="w-full h-full object-cover rounded-full"
                />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-cyber-void animate-ping" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                    Cyber<span className="text-cyan-400">Shield</span>
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyan-300/90 tracking-wider hidden sm:block font-bold">
                  FOUNDER: DARK DEVIL
                </span>
              </div>
            </a>

            {/* Interactive Version Badge / Easter Egg Trigger */}
            <button
              onClick={handleVersionClick}
              title="System Version (Click to inspect)"
              className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 transition-all cursor-pointer focus:outline-none"
            >
              v2.6
            </button>
          </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {primaryNavLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all relative ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-cyan-400 rounded-full" />
                )}
              </a>
            );
          })}

          {/* More Dropdown */}
          <div className="relative navbar-more-container">
            <button
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              onMouseEnter={() => playSound('hover')}
              className="px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/40 flex items-center gap-1 transition-all cursor-pointer"
            >
              <span>More</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-52 rounded-2xl bg-cyber-dark/95 backdrop-blur-2xl border border-cyan-500/30 shadow-2xl p-2 space-y-1 animate-fadeIn z-50">
                {moreNavLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40 transition-all"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search */}
          <button
            onClick={() => {
              playSound('pop');
              onOpenSearch();
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-cyan-500/50 text-slate-400 hover:text-slate-200 text-xs font-mono transition-all"
            title="Search CyberShield (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 rounded border border-slate-600 text-slate-400 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Audio FX Toggle */}
          <AudioToggle />

          {/* Prominent CTA */}
          <a
            href="#threat-analyzer"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#threat-analyzer');
            }}
            onMouseEnter={() => playSound('hover')}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs tracking-wide shadow-neon-cyan hover:shadow-neon-cyan-lg hover:from-cyan-400 hover:to-blue-500 transition-all transform hover:-translate-y-0.5"
          >
            <Globe className="w-3.5 h-3.5 text-slate-950" />
            <span>Threat Analyzer</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => {
              playSound('pop');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cyber-dark/95 backdrop-blur-2xl border-b border-cyan-500/20 px-4 pt-3 pb-6 space-y-2 mt-2 shadow-2xl max-h-[80vh] overflow-y-auto animate-fadeIn">
          {/* Mobile Search Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-sm font-mono mb-3"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-400" />
              <span>Search intelligence matrix...</span>
            </div>
            <kbd className="px-2 py-0.5 text-xs bg-slate-800 rounded border border-slate-600 text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          <div className="space-y-1">
            {[...primaryNavLinks, ...moreNavLinks].map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-cyan-950/30 border border-transparent hover:border-cyan-500/30 transition-all"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800">
            <a
              href="#threat-analyzer"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#threat-analyzer');
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-neon-cyan"
            >
              <Globe className="w-4 h-4 text-slate-950" />
              <span>CyberShield Threat Analyzer</span>
            </a>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
