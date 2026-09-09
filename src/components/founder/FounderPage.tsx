import React, { useState, useEffect } from 'react';
import {
  Shield,
  ArrowLeft,
  Terminal,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Code,
  Globe,
  Cpu,
  Lock,
  Eye,
  Activity,
  Layers,
  Award,
  Zap,
  BookOpen,
  ShieldAlert,
  HeartHandshake,
  Mail,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { CREATOR_PROFILE } from '../../data/creatorProfile';
import { playSound } from '../../utils/audio';
import { ThemeToggle } from '../common/ThemeToggle';

interface FounderPageProps {
  onBackToHome: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

interface TerminalCommandLog {
  command: string;
  output: React.ReactNode;
}

export const FounderPage: React.FC<FounderPageProps> = ({ onBackToHome, onNavigateSection }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<TerminalCommandLog[]>([
    {
      command: 'whoami',
      output: (
        <div className="space-y-1">
          <p className="text-emerald-400 font-bold">
            &gt; Identity: Dark Devil [Founder &amp; Chief Security Architect]
          </p>
          <p className="text-[var(--cs-text-secondary)]">
            &gt; Clearance: ROOT // ARCHITECT LEVEL 0
          </p>
          <p className="text-[var(--cs-text-muted)]">
            &gt; Mission: Democratizing cyber defense with zero-data client intelligence.
          </p>
        </div>
      )
    }
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('officialdarkdevil303@gmail.com');
    playSound('pop');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const executeTerminalCommand = (cmdStr: string) => {
    const raw = cmdStr.trim().toLowerCase();
    if (!raw) return;

    playSound('click');

    let output: React.ReactNode;
    switch (raw) {
      case 'clear':
        setTerminalLogs([]);
        setTerminalInput('');
        return;

      case 'whoami':
        output = (
          <div className="space-y-1">
            <p className="text-emerald-400 font-bold">&gt; Dark Devil</p>
            <p className="text-[var(--cs-text-secondary)]">&gt; Founder of CyberShield &bull; Offensive &amp; Defensive Cybersecurity Specialist</p>
            <p className="text-[var(--cs-text-muted)]">&gt; Motto: "Hack The World &bull; Stay Anonymous &bull; Defend The Digital Frontier"</p>
          </div>
        );
        break;

      case 'mission':
        output = (
          <div className="space-y-1 text-[var(--cs-text-secondary)]">
            <p className="text-cyan-400 font-bold">&gt; CYBERSHIELD CORE DIRECTIVE:</p>
            <p>1. Make cybersecurity visceral, interactive, and transparent.</p>
            <p>2. Keep user data 100% private — zero telemetry collection, pure client-side heuristics.</p>
            <p>3. Equip digital citizens with tools to outsmart social engineering and deception.</p>
          </div>
        );
        break;

      case 'arsenal':
      case 'skills':
      case 'stack':
        output = (
          <div className="space-y-1.5 text-[var(--cs-text-secondary)]">
            <p className="text-purple-400 font-bold">&gt; OPERATIONAL ARSENAL:</p>
            <p>&bull; Red Teaming &bull; Kali Linux &bull; Threat Modeling &bull; OSINT</p>
            <p>&bull; Blue Team Defense &bull; SOC Analysis &bull; Heuristic Signal Engineering</p>
            <p>&bull; TypeScript &bull; React 19 &bull; WebGL 3D Visualization &bull; Zero-Trust Systems</p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-[var(--cs-text-secondary)]">
            <p className="text-emerald-400 font-bold">&gt; DIRECT FOUNDER CHANNELS:</p>
            <p>&bull; Email: <span className="text-[var(--cs-text-primary)]">officialdarkdevil303@gmail.com</span></p>
            <p>&bull; GitHub: <span className="text-[var(--cs-text-primary)]">github.com/officialdarkdevil303</span></p>
            <p>&bull; LinkedIn: <span className="text-[var(--cs-text-primary)]">linkedin.com/in/dark-devil-80aba142b</span></p>
          </div>
        );
        break;

      case 'story':
      case 'origin':
        output = (
          <div className="space-y-1 text-[var(--cs-text-secondary)]">
            <p className="text-amber-400 font-bold">&gt; GENESIS OF CYBERSHIELD:</p>
            <p>Started from raw curiosity in network packets and human deception vectors. Evolved into building a unified interactive cyber defense command center where complex security concepts are decoded in real-time.</p>
          </div>
        );
        break;

      case 'help':
      default:
        output = (
          <div className="space-y-1 text-[var(--cs-text-dim)]">
            <p className="text-[var(--cs-text-secondary)]">&gt; AVAILABLE CLI COMMANDS:</p>
            <p className="font-mono text-xs">
              <span className="text-cyan-400 font-semibold">whoami</span> &bull;{' '}
              <span className="text-cyan-400 font-semibold">mission</span> &bull;{' '}
              <span className="text-cyan-400 font-semibold">arsenal</span> &bull;{' '}
              <span className="text-cyan-400 font-semibold">story</span> &bull;{' '}
              <span className="text-cyan-400 font-semibold">contact</span> &bull;{' '}
              <span className="text-cyan-400 font-semibold">clear</span>
            </p>
          </div>
        );
        break;
    }

    setTerminalLogs(prev => [...prev, { command: cmdStr, output }]);
    setTerminalInput('');
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (terminalInput.trim()) {
      executeTerminalCommand(terminalInput);
    }
  };

  const getTimelineIcon = (icon: string) => {
    switch (icon) {
      case 'Sparkles':
        return Sparkles;
      case 'BookOpen':
        return BookOpen;
      case 'ShieldAlert':
        return ShieldAlert;
      case 'Code':
        return Code;
      case 'HeartHandshake':
      default:
        return HeartHandshake;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--cs-bg)] text-[var(--cs-text-primary)] font-sans selection:bg-sec-blue selection:text-white transition-colors duration-300">
      
      {/* ─── STICKY TOP BAR ─── */}
      <header className="sticky top-0 z-50 bg-[var(--cs-nav-bg)] backdrop-blur-2xl border-b border-[var(--cs-border)] py-3.5 transition-all">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          
          <button
            onClick={() => {
              playSound('click');
              onBackToHome();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-secondary)] hover:text-[var(--cs-text-primary)] transition-all cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>RETURN TO CYBERSHIELD</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-[var(--cs-text-muted)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-bold">FOUNDER PROFILE</span>
            <span>&bull;</span>
            <span>BEHIND THE SHIELD</span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle isCompact />
            <button
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded-lg bg-[var(--cs-primary)] hover:bg-[var(--cs-primary-hover)] text-white text-xs font-mono font-bold tracking-wide transition-all flex items-center gap-1.5 shadow-[var(--cs-shadow-glow)] cursor-pointer"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'COPIED!' : 'CONTACT FOUNDER'}</span>
            </button>
          </div>

        </div>
      </header>

      {/* ─── FOUNDER HERO SECTION ─── */}
      <section className="relative pt-16 sm:pt-24 pb-20 overflow-hidden border-b border-[var(--cs-border)]">
        {/* Subtle grid ambience */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.12) 0%, transparent 60%)',
          }}
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Avatar & High-Tech Badge Frame */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              
              <div className="relative group">
                {/* Glowing Outer Shield Aura */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-600/30 to-purple-600/20 blur-xl opacity-80 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Avatar Frame */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl p-1.5 bg-[var(--cs-surface)] border-2 border-[var(--cs-border)] shadow-2xl overflow-hidden group-hover:border-sec-blue transition-colors duration-500">
                  <img
                    src={CREATOR_PROFILE.avatarUrl || '/dark-devil.jpg'}
                    alt="Dark Devil — Founder of CyberShield"
                    className="w-full h-full object-cover rounded-2xl filter contrast-105 brightness-100 group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback if image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {/* Subtle scanline overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none opacity-40" />
                </div>

                {/* Status Online Pill */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[var(--cs-surface-modal)] border border-emerald-500/40 text-emerald-400 text-[10px] font-mono font-bold tracking-wider shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>CHIEF ARCHITECT ONLINE</span>
                </div>
              </div>

              {/* Clearance Dossier Badge */}
              <div className="mt-8 w-full max-w-sm rounded-xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] p-4 space-y-2 text-left shadow-sm">
                <div className="flex items-center justify-between text-[10px] font-mono text-[var(--cs-text-dim)] border-b border-[var(--cs-border)] pb-2">
                  <span>CLEARANCE DOSSIER</span>
                  <span className="text-emerald-400 font-bold">VERIFIED #001</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-[var(--cs-text-dim)] block">CALLSIGN</span>
                    <span className="font-bold text-[var(--cs-text-primary)]">Dark Devil</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--cs-text-dim)] block">PROJECT ROLE</span>
                    <span className="text-sec-blue font-bold">Sole Founder</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--cs-text-dim)] block">SECURITY CLASS</span>
                    <span className="text-[var(--cs-text-secondary)]">Root / Architect</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--cs-text-dim)] block">PLATFORM</span>
                    <span className="text-[var(--cs-text-secondary)]">CyberShield 2.7</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Editorial Typography & Founder Profile */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sec-blue/10 border border-sec-blue/20 text-xs font-mono text-sec-blue font-bold tracking-widest uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>FOUNDER &bull; BEHIND THE SHIELD</span>
              </div>

              <div className="space-y-2">
                <h1 className="headline-editorial text-4xl sm:text-6xl font-extrabold tracking-tight text-[var(--cs-text-primary)]">
                  DARK DEVIL
                </h1>
                <p className="text-lg sm:text-xl font-display font-semibold text-sec-blue">
                  The Founder &amp; Lead Security Architect of CyberShield
                </p>
              </div>

              {/* Headline Motto */}
              <div className="p-4 rounded-xl bg-[var(--cs-surface)] border-l-4 border-sec-blue border-y border-r border-[var(--cs-border)]">
                <p className="text-sm sm:text-base font-mono font-medium text-[var(--cs-text-primary)] italic">
                  "{CREATOR_PROFILE.headline}"
                </p>
              </div>

              {/* Bio Statement */}
              <div className="space-y-4 text-sm sm:text-base text-[var(--cs-text-secondary)] leading-relaxed font-sans">
                <p>
                  {CREATOR_PROFILE.bio}
                </p>
                <p className="text-xs sm:text-sm text-[var(--cs-text-muted)] font-mono leading-relaxed">
                  CyberShield was engineered from the ground up as a zero-trust, client-side educational defense enclave. 
                  Every heuristic scanner, threat simulation, and kill-chain visualization was architected to give learners 
                  true agency over their digital safety without sacrificing anonymity or personal data.
                </p>
              </div>

              {/* Quick Action Links */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/officialdarkdevil303"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => playSound('hover')}
                  className="px-4 py-2.5 rounded-lg bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-primary)] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub (@officialdarkdevil303)</span>
                  <ExternalLink className="w-3 h-3 text-[var(--cs-text-dim)]" />
                </a>

                <a
                  href="https://www.linkedin.com/in/dark-devil-80aba142b"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => playSound('hover')}
                  className="px-4 py-2.5 rounded-lg bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-primary)] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <svg className="w-4 h-4 fill-current text-blue-500" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3 h-3 text-[var(--cs-text-dim)]" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 rounded-lg bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-primary)] transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[var(--cs-text-dim)]" />}
                  <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ─── INTERACTIVE FOUNDER TERMINAL ─── */}
      <section className="py-16 sm:py-20 border-b border-[var(--cs-border)]" style={{ background: 'var(--cs-surface-elevated)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest block">
                TERMINAL CONSOLE // DIRECT INTERFACE
              </span>
              <h2 className="headline-editorial text-2xl sm:text-3xl font-extrabold text-[var(--cs-text-primary)] mt-1">
                TALK TO DARK DEVIL'S CONSOLE
              </h2>
            </div>
            
            {/* Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono text-[var(--cs-text-dim)] mr-1">Quick Run:</span>
              {['whoami', 'mission', 'arsenal', 'story', 'contact', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => executeTerminalCommand(cmd)}
                  className="px-2.5 py-1 rounded bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-[11px] font-mono text-sec-blue hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Window Box */}
          <div className="rounded-2xl bg-black border border-[var(--cs-border)] shadow-2xl overflow-hidden font-mono text-xs">
            
            {/* Title Bar */}
            <div className="px-4 py-2.5 bg-[#0C0F17] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-[11px] text-slate-400 font-mono ml-2">darkdevil@cybershield-kernel:~</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">bash (interactive)</span>
            </div>

            {/* Terminal Body */}
            <div className="p-4 sm:p-6 space-y-4 min-h-[220px] max-h-[380px] overflow-y-auto leading-relaxed">
              <div className="text-slate-500 text-[11px]">
                CyberShield Security Terminal [Version 2.7.0-release]
                <br />
                Type <span className="text-cyan-400 font-semibold">help</span> for available commands, or click the quick run chips above.
              </div>

              {terminalLogs.map((log, index) => (
                <div key={index} className="space-y-1 animate-fadeIn">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span>darkdevil@cybershield:~$</span>
                    <span className="text-white font-bold">{log.command}</span>
                  </div>
                  <div className="pl-4 border-l border-white/10 text-slate-300">
                    {log.output}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Line */}
            <form onSubmit={handleTerminalSubmit} className="border-t border-white/10 p-3 bg-[#0A0D14] flex items-center gap-2">
              <span className="text-emerald-400 font-mono font-bold pl-2">$&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type 'whoami', 'mission', 'arsenal', 'story', or 'contact'..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder-slate-600 focus:ring-0"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded bg-blue-600/30 hover:bg-blue-600/50 text-cyan-300 text-[11px] font-mono border border-blue-500/30 cursor-pointer"
              >
                EXECUTE
              </button>
            </form>

          </div>

        </div>
      </section>

      {/* ─── GENESIS & MOTIVATION: STORY TIMELINE ─── */}
      <section className="py-20 sm:py-28 border-b border-[var(--cs-border)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest block">
              ORIGIN STORY // BEHIND THE SHIELD
            </span>
            <h2 className="headline-editorial text-3xl sm:text-4xl font-extrabold text-[var(--cs-text-primary)] mt-1">
              HOW CYBERSHIELD WAS BORN
            </h2>
            <p className="text-sm text-[var(--cs-text-secondary)] mt-3 leading-relaxed">
              From curious late-night terminal explorations to engineering a comprehensive, privacy-first cybersecurity platform. 
              The journey of Dark Devil reflects a relentless dedication to making digital security accessible to everyone.
            </p>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CREATOR_PROFILE.storyTimeline.map((item, idx) => {
              const Icon = getTimelineIcon(item.icon);
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] p-6 space-y-4 hover:border-sec-blue/40 transition-all shadow-sm group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-sec-blue/10 border border-sec-blue/20 flex items-center justify-center text-sec-blue group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-sec-blue bg-[var(--cs-surface)] px-2.5 py-1 rounded border border-[var(--cs-border)]">
                      PHASE {item.phase}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-base text-[var(--cs-text-primary)] group-hover:text-sec-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--cs-text-secondary)] font-sans mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── TECHNICAL ARSENAL & CORE SPECIALTIES ─── */}
      <section className="py-20 sm:py-28 border-b border-[var(--cs-border)]" style={{ background: 'var(--cs-surface-elevated)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest block">
                SECURITY EXPERTISE &amp; ARSENAL
              </span>
              <h2 className="headline-editorial text-3xl sm:text-4xl font-extrabold text-[var(--cs-text-primary)] mt-1">
                SPECIALTIES &amp; TOOLSET
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--cs-text-muted)] font-mono max-w-md">
              Combining offensive penetration testing knowledge with robust defensive architecture to create proactive tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Offensive Security */}
            <div className="rounded-xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--cs-text-primary)]">
                    Offensive Security &amp; Red Team
                  </h3>
                  <span className="text-[10px] font-mono text-red-400">Vulnerability Research</span>
                </div>
              </div>
              <p className="text-xs text-[var(--cs-text-secondary)] leading-relaxed">
                Penetration testing methodology, exploit simulation, Kali Linux environment mastery, and behavioral analysis of social engineering vectors.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--cs-border)]">
                {['Kali Linux', 'Red Teaming', 'Phishing Analysis', 'OSINT', 'Reconnaissance'].map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--cs-surface)] text-[var(--cs-text-secondary)] border border-[var(--cs-border)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 2: Defensive Engineering */}
            <div className="rounded-xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sec-blue/10 border border-sec-blue/20 text-sec-blue">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--cs-text-primary)]">
                    Defensive Systems &amp; Blue Team
                  </h3>
                  <span className="text-[10px] font-mono text-sec-blue">Zero-Trust Telemetry</span>
                </div>
              </div>
              <p className="text-xs text-[var(--cs-text-secondary)] leading-relaxed">
                Architecting heuristic threat detection engines, SOC triage models, protocol validation, and client-side isolation mechanisms.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--cs-border)]">
                {['Zero-Trust', 'SOC Operations', 'Heuristics', 'Domain Triage', 'Privacy Eng'].map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--cs-surface)] text-[var(--cs-text-secondary)] border border-[var(--cs-border)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3: Platform Architecture */}
            <div className="rounded-xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[var(--cs-text-primary)]">
                    Modern Web &amp; 3D Visualization
                  </h3>
                  <span className="text-[10px] font-mono text-purple-400">Interactive Engineering</span>
                </div>
              </div>
              <p className="text-xs text-[var(--cs-text-secondary)] leading-relaxed">
                Building cinematic WebGL 3D spatial simulators, TypeScript engines, responsive cybersecurity interfaces, and tactile audio feedback.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--cs-border)]">
                {['React 19', 'TypeScript', 'Three.js / Fiber', 'Tailwind', 'Client Cryptography'].map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--cs-surface)] text-[var(--cs-text-secondary)] border border-[var(--cs-border)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── THREE CORE MISSION PILLARS ─── */}
      <section className="py-20 sm:py-28 border-b border-[var(--cs-border)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest">
              PHILOSOPHY // THREE PILLARS
            </span>
            <h2 className="headline-editorial text-3xl sm:text-4xl font-extrabold text-[var(--cs-text-primary)]">
              THE CYBERSHIELD DOCTRINE
            </h2>
            <p className="text-sm text-[var(--cs-text-muted)] font-sans">
              "Make cybersecurity easier to understand, easier to practice, and accessible to everyone."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREATOR_PROFILE.missionPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="p-6 rounded-2xl bg-[var(--cs-surface-card)] border border-[var(--cs-border)] space-y-4 hover:border-sec-blue/40 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-sec-blue font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-sec-blue/10 border border-sec-blue/20">
                      PILLAR {pillar.id.toUpperCase()}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-display font-extrabold text-[var(--cs-text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-sec-blue">
                    {pillar.tagline}
                  </p>
                  <p className="text-xs text-[var(--cs-text-secondary)] font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--cs-border)] flex items-center justify-between text-[11px] font-mono text-[var(--cs-text-dim)]">
                  <span>Founder Directive</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── DIRECT CHANNELS & RETURN FOOTER ─── */}
      <section className="py-16 sm:py-20" style={{ background: 'var(--cs-surface-elevated)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-center space-y-8">
          
          <div className="space-y-3 max-w-xl mx-auto">
            <h2 className="headline-editorial text-2xl sm:text-3xl font-extrabold text-[var(--cs-text-primary)]">
              CONNECT WITH DARK DEVIL
            </h2>
            <p className="text-xs sm:text-sm text-[var(--cs-text-muted)] font-sans">
              Have security suggestions, feedback on CyberShield, or want to collaborate on open-source digital defense research? Reach out directly.
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:officialdarkdevil303@gmail.com"
              onClick={() => playSound('pop')}
              className="btn-tactile btn-primary px-6 py-3 text-xs font-mono font-bold tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL: officialdarkdevil303@gmail.com</span>
            </a>

            <a
              href="https://github.com/officialdarkdevil303"
              target="_blank"
              rel="noreferrer"
              onClick={() => playSound('click')}
              className="btn-tactile btn-secondary px-6 py-3 text-xs font-mono font-bold tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>GITHUB PROFILE</span>
            </a>

            <button
              onClick={() => {
                playSound('click');
                onBackToHome();
              }}
              className="btn-tactile btn-ghost px-6 py-3 text-xs font-mono font-bold tracking-wider flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK TO CYBERSHIELD HOME</span>
            </button>
          </div>

          <div className="pt-8 text-[11px] font-mono text-[var(--cs-text-dim)] border-t border-[var(--cs-border)] max-w-md mx-auto">
            CyberShield is created &amp; maintained by Dark Devil. All tools execute client-side. Zero telemetry recorded.
          </div>

        </div>
      </section>

    </div>
  );
};
