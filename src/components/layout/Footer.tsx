import React, { useState } from 'react';
import { Shield, ArrowUp, X, FileText, ShieldAlert } from 'lucide-react';
import { playSound } from '../../utils/audio';

interface FooterProps {
  onOpenFounder?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFounder }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  const scrollToTop = () => {
    playSound('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--cs-border)] pt-16 pb-10 overflow-hidden" style={{ background: 'var(--cs-bg)' }}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">

        {/* Top: Brand + Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[var(--cs-border-subtle)]">

          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-0.5 shadow-md flex items-center justify-center shrink-0">
                <img
                  src="/dark-devil.jpg"
                  alt="Dark Devil"
                  className="w-full h-full object-cover rounded-full"
                />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-black" />
              </div>
              <div>
                <span className="font-display text-sm font-extrabold text-[var(--cs-text-primary)] tracking-tighter block">
                  CYBERSHIELD
                </span>
                <button
                  onClick={() => {
                    playSound('click');
                    onOpenFounder?.();
                  }}
                  className="text-[10px] font-mono text-sec-blue hover:text-[var(--cs-text-primary)] font-bold transition-colors cursor-pointer text-left block"
                >
                  FOUNDER: DARK DEVIL &bull; BEHIND THE SHIELD &rarr;
                </button>
              </div>
            </div>

            <p className="text-[var(--cs-text-muted)] text-xs leading-relaxed max-w-sm">
              Interactive cybersecurity education. Learn how threats work, analyze URLs client-side, 
              simulate attacks, and build practical defensive skills.
            </p>

            <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--cs-text-dim)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--cs-success)]" />
              <span>Zero Data Collection &bull; 100% Client-Side</span>
            </div>
          </div>

          {/* Col 2: Threats */}
          <div>
            <h4 className="text-[10px] font-mono font-bold text-[var(--cs-text-muted)] uppercase tracking-widest mb-4">
              Threats
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--cs-text-dim)]">
              <li>
                <button onClick={() => scrollTo('threat-landscape')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Threat Intelligence
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('lifecycle')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Kill Chain
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('attack-simulator')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Attack Simulator
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('threat-database')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Threat Database
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Tools */}
          <div>
            <h4 className="text-[10px] font-mono font-bold text-[var(--cs-text-muted)] uppercase tracking-widest mb-4">
              Tools
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--cs-text-dim)]">
              <li>
                <button onClick={() => scrollTo('analyzer')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  URL Scanner
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('journey')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Security Journey
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('cyber-readiness')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Readiness Audit
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('prevention')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Defense Strategies
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: About */}
          <div>
            <h4 className="text-[10px] font-mono font-bold text-[var(--cs-text-muted)] uppercase tracking-widest mb-4">
              About
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--cs-text-dim)]">
              <li>
                <button
                  onClick={() => {
                    playSound('click');
                    onOpenFounder?.();
                  }}
                  className="text-sec-blue hover:text-[var(--cs-text-primary)] font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Founder: Dark Devil</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('behind-the-shield')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  Behind The Shield
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  About CyberShield
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('faq')} className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowDisclaimerModal(true)}
                  className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowPrivacyModal(true)}
                  className="hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
                >
                  Privacy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[10px] text-[var(--cs-text-dim)] font-mono">
          <div>
            &copy; 2026 CyberShield. Cybersecurity education project.
          </div>

          <button
            onClick={scrollToTop}
            className="px-3 py-1.5 rounded-md border border-[var(--cs-border-subtle)] text-[var(--cs-text-dim)] hover:text-[var(--cs-text-primary)] hover:border-[var(--cs-border-hover)] transition-all flex items-center gap-1.5 cursor-pointer text-[10px] font-mono"
            title="Back to top"
          >
            <ArrowUp className="w-3 h-3" />
            <span>TOP</span>
          </button>
        </div>
      </div>

      {/* Educational Disclaimer Modal */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--cs-overlay)] backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[var(--cs-surface-modal)] border border-[var(--cs-border)] rounded-2xl p-6 sm:p-8 shadow-[var(--cs-shadow-xl)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[var(--cs-text-primary)] font-mono font-bold text-sm">
                <ShieldAlert className="w-4 h-4 text-[var(--cs-warning)]" /> Educational Disclaimer
              </div>
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="text-[var(--cs-text-muted)] hover:text-[var(--cs-text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[var(--cs-text-muted)] space-y-3 leading-relaxed">
              <p>
                CyberShield is an educational project created strictly for cyber defense awareness, academic demonstration, and cyber hygiene training.
              </p>
              <p>
                All threat intelligence telemetry, live statistics counters, and simulator scenarios are simulated models designed to teach defensive concepts without compromising live infrastructure.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="btn-tactile btn-primary px-4 py-2 text-xs font-mono font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--cs-overlay)] backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[var(--cs-surface-modal)] border border-[var(--cs-border)] rounded-2xl p-6 sm:p-8 shadow-[var(--cs-shadow-xl)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[var(--cs-text-primary)] font-mono font-bold text-sm">
                <FileText className="w-4 h-4 text-[var(--cs-primary)]" /> Privacy & Zero-Data Collection
              </div>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-[var(--cs-text-muted)] hover:text-[var(--cs-text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[var(--cs-text-muted)] space-y-3 leading-relaxed">
              <p>
                <strong className="text-[var(--cs-text-primary)]">Zero Personal Data Stored:</strong> The interactive tools (URL Scanner, Message Inspector, Phishing Simulator & Security Score Checker) run 100% locally inside your client web browser.
              </p>
              <p>
                No URLs, message texts, quiz responses, or scores are transmitted to any remote database. No advertising trackers are deployed.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="btn-tactile btn-primary px-4 py-2 text-xs font-mono font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
