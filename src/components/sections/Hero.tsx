import React, { useState, useEffect, lazy, Suspense } from 'react';
import { 
  ArrowUpRight, 
  ShieldCheck, 
  Terminal, 
  Activity, 
  Shield, 
  Lock, 
  ArrowRight,
  Radio,
  Cpu
} from 'lucide-react';
import { playSound } from '../../utils/audio';

// Lazy-load the 3D sculptural installation
const HeroShield3D = lazy(() =>
  import('../3d/HeroShield3D').then((m) => ({ default: m.HeroShield3D }))
);

const THREAT_VECTORS = [
  'Phishing & Deception',
  'Ransomware & Lockers',
  'Identity & MFA Bypasses',
  'Zero-Day CVEs',
  'Active Kill Chains'
];

interface HeroProps {
  onOpenLab?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLab }) => {
  const [selectedVector, setSelectedVector] = useState<string>('Phishing & Deception');
  const [analyzedCount, setAnalyzedCount] = useState(1482);
  const [threatsBlocked, setThreatsBlocked] = useState(94);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnalyzedCount((prev) => prev + Math.floor(Math.random() * 2) + 1);
      if (Math.random() > 0.65) {
        setThreatsBlocked((prev) => prev + 1);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (elementId: string) => {
    playSound('click');
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#0C0C0C] pt-28 pb-16 border-b border-[#262624]"
    >
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 editorial-grid-bg opacity-35 pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1487px] mx-auto px-4 sm:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ─── LEFT COLUMN: Massive Editorial Typography & Narrative ────────────────────── */}
          <div
            className="lg:col-span-6 xl:col-span-7 space-y-8"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            {/* Editorial Protocol Pill */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#161616] border border-[#262624] text-[11px] font-mono text-[#9A9A95]">
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
              <span className="text-[#F2F0EA] font-bold uppercase tracking-wider">CYBERSHIELD DEFENSE</span>
              <span className="text-[#444440]">•</span>
              <span className="text-[#CCFF00] font-semibold">ZERO-TRUST PROTOCOL</span>
            </div>

            {/* Massive Hero Headline */}
            <div>
              <h1 className="headline-editorial headline-hero text-[#F2F0EA]">
                <span className="block text-[#F2F0EA]">
                  DETECT
                </span>
                <span className="block text-[#9A9A95] hover:text-[#F2F0EA] transition-colors">
                  THE THREAT.
                </span>
                <span className="block text-[#FF5500]">
                  UNDERSTAND
                </span>
                <span className="block text-[#F2F0EA]">
                  THE ATTACK.
                </span>
                <span className="block text-[#9A9A95]">
                  DEFEND THE FUTURE.
                </span>
              </h1>
            </div>

            {/* Editorial Lead Paragraph */}
            <p className="subhead-editorial text-[#9A9A95] max-w-xl font-sans">
              An interactive 3D cybersecurity intelligence laboratory. Dissect real-world attack kill chains, inspect suspicious URLs client-side, and engineer practical defenses with verified telemetry.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => scrollTo('threat-analyzer')}
                className="btn-tactile btn-accent text-sm sm:text-base shadow-accent-glow"
              >
                <span>Scan a URL</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('lifecycle')}
                className="btn-tactile btn-outline text-sm sm:text-base"
              >
                <span>Explore Attacks</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF5500]" />
              </button>

              {onOpenLab && (
                <button
                  onClick={() => {
                    playSound('click');
                    onOpenLab();
                  }}
                  className="btn-tactile bg-[#181816] text-[#CCFF00] border border-[#2E2E2C] hover:border-[#CCFF00]/40 text-xs sm:text-sm font-mono"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>3D Lab</span>
                </button>
              )}
            </div>

            {/* Threat Vector Chips */}
            <div className="pt-4 border-t border-[#262624]/80 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#666662] font-semibold">
                ACTIVE DEFENSE TARGETS:
              </div>
              <div className="flex flex-wrap gap-2">
                {THREAT_VECTORS.map((v) => (
                  <button
                    key={v}
                    onClick={() => {
                      playSound('pop');
                      setSelectedVector(v);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      selectedVector === v
                        ? 'bg-[#F2F0EA] text-[#0C0C0C] font-bold shadow-sm'
                        : 'bg-[#161616] text-[#9A9A95] hover:text-[#F2F0EA] border border-[#262624]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Telemetry Numbers Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#262624]">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#666662]">THREATS NEUTRALIZED</div>
                <div className="font-display font-black text-2xl sm:text-3xl text-[#FF5500] tracking-tight">
                  {threatsBlocked.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#666662]">URLS INSPECTED</div>
                <div className="font-display font-black text-2xl sm:text-3xl text-[#F2F0EA] tracking-tight">
                  {analyzedCount.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#666662]">CLIENT TELEMETRY</div>
                <div className="font-display font-black text-2xl sm:text-3xl text-[#22C55E] tracking-tight">
                  IMMUTABLE
                </div>
              </div>
            </div>

          </div>

          {/* ─── RIGHT COLUMN: Sculptural 3D CyberShield Installation ───────────────── */}
          <div
            className="lg:col-span-6 xl:col-span-5 relative"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0.96)',
              transition: 'opacity 1s 0.2s cubic-bezier(0.16,1,0.3,1), transform 1s 0.2s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            {/* Sculptural 3D Canvas */}
            <div className="relative rounded-2xl bg-[#121212] border border-[#262624] overflow-hidden shadow-studio">
              <Suspense
                fallback={
                  <div className="w-full h-[520px] flex items-center justify-center text-xs font-mono text-[#666662]">
                    INITIALIZING 3D CORE...
                  </div>
                }
              >
                <HeroShield3D onThreatBlocked={() => setThreatsBlocked((p) => p + 1)} />
              </Suspense>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
