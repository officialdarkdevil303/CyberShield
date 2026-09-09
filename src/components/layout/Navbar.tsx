import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Menu, 
  X, 
  Search, 
  Box,
  Globe,
  Compass,
  Award,
  ArrowUpRight
} from 'lucide-react';
import { playSound } from '../../utils/audio';
import { AudioToggle } from '../common/AudioToggle';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenLab?: () => void;
  onOpenAssist?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenSearch, 
  onOpenLab,
  onOpenAssist
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = [
        'hero',
        'threat-marquee',
        'about',
        'threat-radar',
        'lifecycle',
        'featured-threat',
        'threat-analyzer',
        'cyber-lab',
        'attack-simulator',
        'spot-the-attack',
        'journey',
        'cyber-readiness',
        'leaderboard',
        'statistics',
        'prevention',
        'faq',
      ];

      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 150;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    playSound('click');
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0C0C0C]/90 backdrop-blur-xl border-b border-[#262624] py-3 shadow-depth-2'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-[1487px] mx-auto px-4 sm:px-8 flex items-center justify-between">
          
          {/* 1. Left: Editorial Brand Emblem */}
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="group flex items-center gap-3 cursor-pointer"
              aria-label="CyberShield Defense Platform"
            >
              <div className="w-8 h-8 rounded-lg bg-[#181816] border border-[#2E2E2C] flex items-center justify-center text-[#F2F0EA] group-hover:border-[#FF5500] group-hover:text-[#FF5500] transition-all">
                <Shield className="w-4 h-4" />
              </div>

              <div className="flex flex-col">
                <span className="font-display font-extrabold text-sm tracking-tight text-[#F2F0EA]">
                  CYBER<span className="text-[#FF5500]">SHIELD</span>
                </span>
                <span className="text-[9px] font-mono text-[#9A9A95] tracking-widest uppercase font-semibold">
                  SECURITY 3D CORE
                </span>
              </div>
            </a>
          </div>

          {/* 2. Center: Minimal Editorial Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-sans font-medium text-[#9A9A95]">
            <button
              onClick={() => handleNavClick('about')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer ${
                activeSection === 'about' ? 'text-[#F2F0EA] font-bold' : ''
              }`}
            >
              About
            </button>

            <button
              onClick={() => handleNavClick('threat-radar')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'threat-radar' ? 'text-[#FF5500] font-bold' : ''
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Radar</span>
            </button>

            <button
              onClick={() => handleNavClick('lifecycle')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer ${
                activeSection === 'lifecycle' ? 'text-[#FF5500] font-bold' : ''
              }`}
            >
              Kill Chain
            </button>

            <button
              onClick={() => handleNavClick('threat-analyzer')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer ${
                activeSection === 'threat-analyzer' ? 'text-[#FF5500] font-bold' : ''
              }`}
            >
              Scanner
            </button>

            <button
              onClick={() => {
                playSound('click');
                onOpenLab?.();
              }}
              className="hover:text-[#F2F0EA] transition-colors cursor-pointer flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#181816] border border-[#2E2E2C] text-[#F2F0EA] font-semibold text-xs"
            >
              <Box className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>3D Lab</span>
            </button>

            <button
              onClick={() => handleNavClick('attack-simulator')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer ${
                activeSection === 'attack-simulator' ? 'text-[#FF5500] font-bold' : ''
              }`}
            >
              Simulator
            </button>

            <button
              onClick={() => handleNavClick('journey')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'journey' ? 'text-[#FF5500] font-bold' : ''
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Journey</span>
            </button>

            <button
              onClick={() => handleNavClick('cyber-readiness')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer ${
                activeSection === 'cyber-readiness' ? 'text-[#22C55E] font-bold' : ''
              }`}
            >
              Readiness
            </button>

            <button
              onClick={() => handleNavClick('leaderboard')}
              className={`hover:text-[#F2F0EA] transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'leaderboard' ? 'text-[#FFB800] font-bold' : ''
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Rankings</span>
            </button>
          </nav>

          {/* 3. Right: Quick Search, Audio & Tactile CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Audio SFX Toggle */}
            <AudioToggle />

            {/* Quick Search Shortcut Button */}
            <button
              onClick={() => {
                onOpenSearch();
              }}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161616] hover:bg-[#20201E] border border-[#262624] text-xs font-mono text-[#9A9A95] hover:text-[#F2F0EA] transition-all cursor-pointer"
              title="Search CyberShield (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-[#FF5500]" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-[#101010] rounded border border-[#262624]">⌘K</kbd>
            </button>

            {/* Primary Tactile CTA */}
            <button
              onClick={() => handleNavClick('threat-analyzer')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-full bg-[#F2F0EA] hover:bg-white text-[#0C0C0C] font-display font-bold text-xs tracking-tight transition-transform active:scale-95 shadow-sm cursor-pointer"
            >
              <span>Scan a URL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => {
                playSound('pop');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#161616] border border-[#262624] text-[#F2F0EA] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0C0C0C]/98 backdrop-blur-2xl p-6 flex flex-col justify-between animate-fadeIn lg:hidden">
          <div className="flex items-center justify-between pb-4 border-b border-[#262624]">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#FF5500]" />
              <span className="text-xs font-mono text-[#9A9A95] uppercase tracking-wider font-bold">
                CYBERSHIELD DIRECTORY
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#F2F0EA] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-3 py-6 flex-1 overflow-y-auto">
            {[
              { label: '01 About CyberShield', id: 'about' },
              { label: '02 Threat Landscape Radar', id: 'threat-radar' },
              { label: '03 Attack Lifecycle (Kill Chain)', id: 'lifecycle' },
              { label: '04 URL & Message Scanner', id: 'threat-analyzer' },
              { label: '05 Interactive Simulator Drills', id: 'attack-simulator' },
              { label: '06 Spot The Attack (Triage)', id: 'spot-the-attack' },
              { label: '07 Security Learning Journey', id: 'journey' },
              { label: '08 Personal Readiness Audit', id: 'cyber-readiness' },
              { label: '09 Defense Pillars & Prevention', id: 'prevention' },
              { label: '10 Defense Rankings', id: 'leaderboard' },
              { label: '11 Threat Encyclopedia', id: 'threat-database' },
              { label: '12 FAQ', id: 'faq' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left py-2 text-base font-display font-bold text-[#F2F0EA] hover:text-[#FF5500] flex items-center justify-between border-b border-[#262624]/40 cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="text-[#9A9A95]">&rarr;</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#262624] space-y-3">
            {onOpenLab && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLab();
                }}
                className="w-full py-3 rounded-full bg-[#161616] border border-[#2E2E2C] text-[#F2F0EA] font-bold text-center block text-sm"
              >
                Launch 3D Defense Lab
              </button>
            )}
            <button
              onClick={() => handleNavClick('threat-analyzer')}
              className="w-full py-3 rounded-full bg-[#FF5500] text-white font-bold text-center block text-sm shadow-accent-glow"
            >
              Scan a URL Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};
