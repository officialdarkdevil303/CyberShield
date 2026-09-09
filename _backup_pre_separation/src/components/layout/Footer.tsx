import React, { useState } from 'react';
import { Shield, ShieldAlert, ArrowUp, Terminal, X, FileText } from 'lucide-react';
import { playSound } from '../../utils/audio';

export const Footer: React.FC = () => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  const scrollToTop = () => {
    playSound('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-cyber-dark/95 border-t border-cyan-500/20 pt-16 pb-12 overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-rose-500 via-cyan-500 to-blue-600 p-0.5 shadow-[0_0_15px_rgba(239,68,68,0.4)] flex items-center justify-center">
                <img
                  src="/dark-devil.jpg"
                  alt="Dark Devil Security Lab"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-display text-2xl font-extrabold text-white">
                  Cyber<span className="text-cyan-400">Shield</span>
                </span>
                <span className="text-[10px] font-mono text-cyan-300 block font-bold">
                  FOUNDER: DARK DEVIL
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering individuals, students, and organizations with actionable defense intelligence, interactive threat simulations, real-time URL and message scanners, and cybersecurity awareness.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>DEFENSE MISSION: LEARN &bull; PREVENT &bull; PROTECT</span>
            </div>

            {/* Social / Hub Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/officialdarkdevil303"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="GitHub Profile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/dark-devil-80aba142b"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="mailto:officialdarkdevil303@gmail.com"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="Contact Email"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-4">
              Intelligence
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#attacks" className="hover:text-cyan-300 transition-colors">
                  Cyber Attacks (12 Types)
                </a>
              </li>
              <li>
                <a href="#lifecycle" className="hover:text-cyan-300 transition-colors">
                  Attack Lifecycle (Kill Chain)
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-cyan-300 transition-colors">
                  Real-World Impact
                </a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-cyan-300 transition-colors">
                  Threat Level Dashboard
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-cyan-300 transition-colors">
                  Attack vs Prevention Matrix
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Interactive Tools */}
          <div>
            <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-4">
              Interactive Tools
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#threat-analyzer" className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors flex items-center gap-1">
                  <span>CyberShield Threat Analyzer</span>
                  <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30">PRO</span>
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-emerald-300 transition-colors">
                  Phishing Simulator Quiz
                </a>
              </li>
              <li>
                <a href="#checker" className="hover:text-emerald-300 transition-colors">
                  Security Posture Audit
                </a>
              </li>
              <li>
                <a href="#prevention" className="hover:text-emerald-300 transition-colors">
                  9 Defense Pillars
                </a>
              </li>
              <li>
                <a href="#tips" className="hover:text-emerald-300 transition-colors">
                  10 Rules of Digital Safety
                </a>
              </li>
              <li>
                <a href="#incident" className="hover:text-emerald-300 transition-colors">
                  Emergency Incident Playbook
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Students & Legal */}
          <div>
            <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider mb-4">
              Students & Legal
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#students" className="hover:text-purple-300 transition-colors">
                  Cybersecurity For Students
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-purple-300 transition-colors">
                  Authoritative Resource Hub
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-purple-300 transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <button
                  onClick={() => setShowDisclaimerModal(true)}
                  className="hover:text-purple-300 transition-colors text-left"
                >
                  Educational Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowPrivacyModal(true)}
                  className="hover:text-purple-300 transition-colors text-left"
                >
                  Privacy Policy & Ethics
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div className="space-y-0.5 text-center sm:text-left">
            <div>Built with curiosity, code, and a passion for cybersecurity.</div>
            <div className="text-slate-400">&copy; 2026 CyberShield Defense Lab.</div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Secure Defensive Architecture
            </span>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-400 hover:text-cyan-300 transition-all flex items-center gap-1.5 shadow-sm"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-void/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-cyber-navy border border-cyan-500/40 rounded-2xl p-6 glass-panel shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-sm">
                <ShieldAlert className="w-4 h-4 text-amber-400" /> Educational Disclaimer
              </div>
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
              <p>
                CyberShield is an educational project created strictly for cyber defense awareness, academic demonstration, and cyber hygiene training.
              </p>
              <p>
                All threat intelligence telemetry, live statistics counters, and simulator scenarios are simulated/fictional models designed to teach defensive concepts without compromising live infrastructure.
              </p>
              <p>
                No attack instructions or offensive exploits are provided. Content complies strictly with ethical cybersecurity and defensive research standards.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="px-4 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-xs font-mono font-bold"
              >
                Understood & Acknowledged
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-void/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-cyber-navy border border-cyan-500/40 rounded-2xl p-6 glass-panel shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-sm">
                <FileText className="w-4 h-4 text-cyan-400" /> Privacy & Zero-Data Collection Policy
              </div>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
              <p>
                <strong>Zero Personal Data Stored:</strong> The interactive tools (URL Scanner, Message Inspector, Phishing Simulator & Security Score Checker) run 100% locally inside your client web browser.
              </p>
              <p>
                No URLs, message texts, quiz responses, passwords, or scores are transmitted to any remote database or server.
              </p>
              <p>
                No third-party advertising cookies or trackers are used. Your privacy and digital sovereignty remain fully protected.
              </p>
            </div>
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-4 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-xs font-mono font-bold"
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
