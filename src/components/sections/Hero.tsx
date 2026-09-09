import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ArrowDown } from 'lucide-react';
import { playSound } from '../../utils/audio';

// Lazy-load the 3D scene
const HeroShield3D = lazy(() =>
  import('../3d/HeroShield3D').then((m) => ({ default: m.HeroShield3D }))
);

interface HeroProps {
  onOpenLab?: () => void;
  onOpenFounder?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLab, onOpenFounder }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (elementId: string) => {
    playSound('click');
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'var(--cs-bg)' }}
    >
      {/* 3D Canvas — Full viewport background, behind typography */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-[var(--cs-text-dim)] animate-pulse" />
            </div>
          }
        >
          <HeroShield3D />
        </Suspense>
      </div>

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `
            linear-gradient(to bottom,
              rgba(var(--cs-bg-rgb), 0.3) 0%,
              rgba(var(--cs-bg-rgb), 0.1) 30%,
              rgba(var(--cs-bg-rgb), 0.1) 50%,
              rgba(var(--cs-bg-rgb), 0.4) 75%,
              rgba(var(--cs-bg-rgb), 0.95) 100%
            )
          `,
        }}
      />

      {/* Editorial Typography — Large, cinematic, overlapping 3D */}
      <div className="relative z-[2] w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-32 sm:pt-40 pb-20">
        <div
          className="space-y-8"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Main headline — massive editorial */}
          <h1 className="headline-editorial headline-hero leading-[0.88] select-none">
            <span className="block text-[var(--cs-text-primary)]">
              SEE THE
            </span>
            <span className="block">
              <span className="serif-emphasis text-[var(--cs-text-primary)]">ATTACK</span>
              <span className="text-[var(--cs-text-dim)]">.</span>
            </span>
          </h1>

          {/* Secondary lines — staggered delay */}
          <div
            className="space-y-1"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 1s 0.2s cubic-bezier(0.16,1,0.3,1), transform 1s 0.2s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <h2 className="headline-editorial text-[clamp(1.8rem,4.5vw,4rem)] text-[var(--cs-text-secondary)]">
              UNDERSTAND THE SYSTEM.
            </h2>
            <h2 className="headline-editorial text-[clamp(1.4rem,3.5vw,3rem)] text-[var(--cs-text-dim)]">
              DEFEND WITH <span className="serif-emphasis text-[var(--cs-text-muted)]">CONFIDENCE</span>.
            </h2>
          </div>

          {/* Subtitle */}
          <p
            className="text-[var(--cs-text-muted)] text-sm sm:text-base max-w-md leading-relaxed tracking-tight"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: 'opacity 1s 0.5s ease',
            }}
          >
            Interactive cybersecurity intelligence. Analyze threats client-side. 
            Simulate real attack chains. Build defensive skills.
          </p>

          {/* Minimal CTAs */}
          <div
            className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: 'opacity 1s 0.6s ease',
            }}
          >
            <button
              onClick={() => scrollTo('threat-landscape')}
              className="text-xs font-mono font-semibold tracking-widest uppercase text-[var(--cs-text-primary)] hover:text-[var(--cs-primary-text)] transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => scrollTo('analyzer')}
              className="text-xs font-mono tracking-widest uppercase text-[var(--cs-text-dim)] hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
            >
              Scan a URL
            </button>
            {onOpenLab && (
              <button
                onClick={() => {
                  playSound('click');
                  onOpenLab();
                }}
                className="text-xs font-mono tracking-widest uppercase text-[var(--cs-text-dim)] hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
              >
                3D Lab
              </button>
            )}

            {onOpenFounder && (
              <button
                onClick={() => {
                  playSound('click');
                  onOpenFounder();
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--cs-surface)] hover:bg-[var(--cs-surface-hover)] border border-[var(--cs-border)] text-xs font-mono text-[var(--cs-text-secondary)] hover:text-[var(--cs-text-primary)] transition-all cursor-pointer shadow-xs group"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[var(--cs-text-muted)]">Architected by</span>
                <span className="font-bold text-[var(--cs-text-primary)]">Dark Devil</span>
                <span className="text-sec-blue">&bull; Behind The Shield &rarr;</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2]"
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 1.5s 1s ease',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[var(--cs-text-dim)]" />
          <span className="text-[9px] font-mono tracking-[0.2em] text-[var(--cs-text-dim)] uppercase">Scroll</span>
        </div>
      </div>
    </section>
  );
};
