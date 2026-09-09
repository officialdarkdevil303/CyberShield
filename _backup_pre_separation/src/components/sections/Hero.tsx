import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, ShieldCheck, Terminal, ArrowRight, Lock, Activity, Radio, Globe } from 'lucide-react';
import { GlowingShield } from '../common/GlowingShield';
import { TiltCard } from '../common/TiltCard';
import { FloatingHudBadge } from '../common/FloatingHud';
import { playSound } from '../../utils/audio';

export const Hero: React.FC = () => {
  const [terminalIndex, setTerminalIndex] = useState(0);
  const [isScanningTransition, setIsScanningTransition] = useState(false);

  const terminalLogs = [
    { label: 'FIREWALL ACTIVE', status: '24/7 Deep Packet Inspection', color: 'emerald' },
    { label: 'THREAT DETECTED', status: 'Mitigated 3,249 Brute-force Inbounds', color: 'rose' },
    { label: 'NETWORK SECURE', status: 'Zero-Trust Multi-Layer Mesh Active', color: 'cyan' },
    { label: 'MFA ENFORCED', status: 'FIDO2 Hardware WebAuthn Standard', color: 'purple' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalIndex((prev) => (prev + 1) % terminalLogs.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [terminalLogs.length]);

  const handleScanLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    playSound('scan');
    setIsScanningTransition(true);

    setTimeout(() => {
      setIsScanningTransition(false);
      const target = document.getElementById('threat-analyzer');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 450);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden cyber-grid-bg preserve-3d"
    >
      {/* 3D Perspective Grid Plane (Cybersecurity SOC Floor) */}
      <div className="soc-perspective-grid">
        <div className="soc-perspective-grid-plane" />
      </div>

      {/* Floating Ambient HUD Elements */}
      <FloatingHudBadge
        label="THREAT LEVEL: LOW"
        sublabel="Global Perimeter Monitored"
        icon="activity"
        color="emerald"
        position="top-28 right-8"
        delay={0}
      />
      <FloatingHudBadge
        label="MFA ENFORCED"
        sublabel="FIDO2 WebAuthn"
        icon="lock"
        color="purple"
        position="top-40 left-6"
        delay={1.5}
      />

      {/* Background Lighting Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero-to-Scanner Scanning Pulse Wave Aura */}
      {isScanningTransition && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="w-96 h-96 rounded-full bg-cyan-400/20 border-2 border-cyan-400 animate-ping" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* HUD Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="font-bold tracking-wider">CYBERSHIELD INTELLIGENCE PLATFORM</span>
            </div>

            {/* Main Headline with Staggered Entrance Reveal */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
              <span className="block animate-fadeIn" style={{ animationDuration: '0.6s' }}>
                UNDERSTAND THE THREAT.
              </span>
              <span
                className="block mt-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,240,255,0.4)] animate-fadeIn"
                style={{ animationDuration: '0.9s', animationDelay: '0.15s' }}
              >
                DEFEND THE FUTURE.
              </span>
            </h1>

            {/* Supporting Text */}
            <p
              className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fadeIn"
              style={{ animationDuration: '1.1s', animationDelay: '0.3s' }}
            >
              Explore the world of cyber attacks, understand how attackers operate, and learn practical, industry-grade ways to protect your data, devices, and digital identity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#threat-analyzer"
                onMouseEnter={() => playSound('hover')}
                onClick={handleScanLinkClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 bg-size-200 text-slate-950 font-bold text-sm tracking-wide shadow-neon-cyan hover:shadow-neon-cyan-lg hover:brightness-110 transition-all transform hover:-translate-y-0.5"
              >
                <Globe className="w-4 h-4 text-slate-950" />
                <span>SCAN A LINK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#attacks"
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 text-white font-semibold text-sm border border-cyan-500/30 hover:border-cyan-400 transition-all glass-panel transform hover:-translate-y-0.5"
              >
                <AlertTriangle className="w-4 h-4 text-cyan-400" />
                <span>Explore Attacks</span>
              </a>

              <a
                href="#prevention"
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 text-white font-semibold text-sm border border-slate-700 hover:border-emerald-500/40 transition-all glass-panel transform hover:-translate-y-0.5"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Learn Prevention</span>
              </a>
            </div>

            {/* Live Status Indicators */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="p-2.5 rounded-xl bg-cyber-navy/40 border border-slate-700/50 flex flex-col items-center lg:items-start glass-panel">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  FIREWALL
                </div>
                <span className="text-xs text-slate-300 font-medium mt-0.5">ACTIVE (100%)</span>
              </div>

              <div className="p-2.5 rounded-xl bg-cyber-navy/40 border border-slate-700/50 flex flex-col items-center lg:items-start glass-panel">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-400">
                  <Activity className="w-3.5 h-3.5" />
                  NETWORK
                </div>
                <span className="text-xs text-slate-300 font-medium mt-0.5">ENCRYPTED</span>
              </div>

              <div className="p-2.5 rounded-xl bg-cyber-navy/40 border border-slate-700/50 flex flex-col items-center lg:items-start glass-panel">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-rose-400">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  TELEMETRY
                </div>
                <span className="text-xs text-slate-300 font-medium mt-0.5">REAL-TIME</span>
              </div>
            </div>
          </div>

          {/* Right Column: Glowing Cyber Visual & SOC Terminal */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Glowing Shield Graphic with Interactive 3D Tilt */}
            <div className="relative">
              <GlowingShield size="hero" />
            </div>

            {/* Interactive Live SOC Terminal Widget wrapped in TiltCard */}
            <TiltCard
              maxTilt={3.5}
              className="w-full max-w-md mt-6 rounded-xl bg-cyber-navy/90 border border-cyan-500/30 shadow-2xl glass-panel overflow-hidden holo-card-shine"
            >
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-3.5 py-2 bg-cyber-dark/90 border-b border-cyan-500/20 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[11px] text-cyan-300 font-bold">CYBERSHIELD // SOC_DAEMON</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              {/* Terminal Dynamic Content */}
              <div className="p-3.5 font-mono text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">STATUS FEED:</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      terminalLogs[terminalIndex].color === 'rose'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : terminalLogs[terminalIndex].color === 'emerald'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : terminalLogs[terminalIndex].color === 'purple'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    }`}
                  >
                    {terminalLogs[terminalIndex].label}
                  </span>
                </div>

                <p className="text-slate-200 text-xs font-mono mt-1">
                  &gt; {terminalLogs[terminalIndex].status}
                </p>

                <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800">
                  <span>LATENCY: 12ms</span>
                  <span>PROTO: TLSv1.3 AES-GCM</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};

