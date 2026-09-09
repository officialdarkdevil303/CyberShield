import React, { useState } from 'react';
import { Shield, ArrowUp, X, FileText, ShieldAlert } from 'lucide-react';
import { playSound } from '../../utils/audio';

export const Footer: React.FC = () => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  const scrollToTop = () => {
    playSound('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0C0C0C] border-t border-[#262624] pt-16 pb-12 overflow-hidden text-[#F2F0EA]">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-[#262624]">
          
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#161616] border border-[#262624] flex items-center justify-center text-[#FF5500]">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-black text-[#F2F0EA] tracking-wide">
                  CYBER<span className="text-[#FF5500]">SHIELD</span>
                </span>
                <span className="text-[10px] font-mono text-[#9A9A95] block">
                  DEFENSE INTELLIGENCE LAB
                </span>
              </div>
            </div>

            <p className="text-[#9A9A95] text-xs sm:text-sm leading-relaxed max-w-sm font-sans">
              An interactive 3D cybersecurity laboratory engineered for sovereign digital defense awareness, live heuristic inspection, and verifiable kill chain education.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-[#9A9A95]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[#22C55E] font-bold">Client Defense Engine Operational</span>
            </div>
          </div>

          {/* Col 2: Threat Intelligence */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F2F0EA] uppercase tracking-wider mb-4">
              Threat Intelligence
            </h4>
            <ul className="space-y-2.5 text-xs font-mono text-[#9A9A95]">
              <li>
                <a href="#threat-marquee" className="hover:text-[#FF5500] transition-colors">
                  Threat Catalog
                </a>
              </li>
              <li>
                <a href="#threat-radar" className="hover:text-[#FF5500] transition-colors">
                  Live Radar Map
                </a>
              </li>
              <li>
                <a href="#lifecycle" className="hover:text-[#FF5500] transition-colors">
                  Kill Chain Anatomy
                </a>
              </li>
              <li>
                <a href="#attack-simulator" className="hover:text-[#FF5500] transition-colors">
                  Attack Simulator
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Interactive Tools */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F2F0EA] uppercase tracking-wider mb-4">
              Defense Suite
            </h4>
            <ul className="space-y-2.5 text-xs font-mono text-[#9A9A95]">
              <li>
                <a href="#threat-analyzer" className="hover:text-[#FF5500] transition-colors flex items-center gap-1.5">
                  <span>URL Scanner</span>
                  <span className="text-[9px] bg-[#FF5500]/15 text-[#FF5500] px-1.5 py-0.2 rounded font-bold">LIVE</span>
                </a>
              </li>
              <li>
                <a href="#prevention" className="hover:text-[#FF5500] transition-colors">
                  9 Defense Pillars
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-[#FF5500] transition-colors">
                  Learning Journey
                </a>
              </li>
              <li>
                <a href="#cyber-readiness" className="hover:text-[#FF5500] transition-colors">
                  Readiness Audit
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Defense Resources & Legal */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#F2F0EA] uppercase tracking-wider mb-4">
              Governance & Policies
            </h4>
            <ul className="space-y-2.5 text-xs font-mono text-[#9A9A95]">
              <li>
                <a href="#about" className="hover:text-[#FF5500] transition-colors">
                  About CyberShield
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FF5500] transition-colors">
                  FAQ & Protocols
                </a>
              </li>
              <li>
                <button
                  onClick={() => setShowDisclaimerModal(true)}
                  className="hover:text-[#FF5500] transition-colors text-left cursor-pointer"
                >
                  Educational Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowPrivacyModal(true)}
                  className="hover:text-[#FF5500] transition-colors text-left cursor-pointer"
                >
                  Zero Data Collection
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666662] font-mono">
          <div className="space-y-0.5 text-center sm:text-left">
            <div>&copy; 2026 CyberShield. Sovereign cybersecurity education. Zero user telemetry collected or transmitted.</div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="px-3.5 py-2 rounded-xl bg-[#161616] border border-[#262624] hover:border-[#FF5500]/50 text-[#9A9A95] hover:text-[#F2F0EA] transition-all flex items-center gap-2 cursor-pointer"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>

      {/* Educational Disclaimer Modal */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#141414] border border-[#262624] rounded-2xl p-6 sm:p-8 shadow-studio">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#F2F0EA] font-mono font-bold text-sm">
                <ShieldAlert className="w-4 h-4 text-[#FF5500]" /> Educational Disclaimer
              </div>
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="text-[#9A9A95] hover:text-[#F2F0EA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[#9A9A95] space-y-3 leading-relaxed font-sans">
              <p>
                CyberShield is an educational project created strictly for cyber defense awareness, academic demonstration, and sovereign cyber hygiene training.
              </p>
              <p>
                All threat intelligence telemetry, live statistics counters, and simulator scenarios are simulated models designed to teach defensive concepts without compromising live infrastructure.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="btn-tactile btn-accent px-4 py-2 text-xs font-mono font-bold cursor-pointer"
              >
                Understood & Acknowledged
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#141414] border border-[#262624] rounded-2xl p-6 sm:p-8 shadow-studio">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#F2F0EA] font-mono font-bold text-sm">
                <FileText className="w-4 h-4 text-[#FF5500]" /> Privacy & Zero-Data Collection
              </div>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-[#9A9A95] hover:text-[#F2F0EA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[#9A9A95] space-y-3 leading-relaxed font-sans">
              <p>
                <strong>Zero Personal Data Stored:</strong> The interactive tools (URL Scanner, Message Inspector, Phishing Simulator & Security Score Checker) run 100% locally inside your client web browser.
              </p>
              <p>
                No URLs, message texts, quiz responses, or scores are transmitted to any remote database. No advertising trackers are deployed.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="btn-tactile btn-accent px-4 py-2 text-xs font-mono font-bold cursor-pointer"
              >
                Close Policy
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
