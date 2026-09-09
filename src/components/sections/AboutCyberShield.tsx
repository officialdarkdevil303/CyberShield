import React, { useRef, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { playSound } from '../../utils/audio';

const CAPABILITIES = [
  { label: 'Interactive Simulations', detail: 'Attack drill scenarios with real-time feedback' },
  { label: 'Client-Side Analysis', detail: 'URL & message scanning with zero data collection' },
  { label: '3D Threat Models', detail: 'Spatial visualization of attack mechanics' },
  { label: 'Kill Chain Education', detail: 'Step-by-step attack lifecycle understanding' },
  { label: 'Defense Readiness', detail: 'Personal security assessment & scoring' },
];

interface AboutCyberShieldProps {
  onOpenFounder?: () => void;
}

export const AboutCyberShield: React.FC<AboutCyberShieldProps> = ({ onOpenFounder }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    playSound('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-32 sm:py-40 overflow-hidden border-t border-[var(--cs-border)]"
      style={{ background: 'var(--cs-surface-elevated)' }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — Editorial typography */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <span className="chapter-num">05 — ABOUT</span>

            <h2 className="headline-editorial headline-section mt-4 mb-8">
              CYBERSECURITY<br />
              <span className="serif-emphasis text-[var(--cs-text-secondary)]">MADE</span><br />
              TANGIBLE.
            </h2>

            <div className="space-y-5 max-w-lg">
              <p className="text-base text-[var(--cs-text-secondary)] leading-relaxed">
                CyberShield is an educational platform that makes cybersecurity concepts 
                understandable through interactive simulations, client-side analysis tools, 
                and hands-on learning experiences.
              </p>
              <p className="text-sm text-[var(--cs-text-muted)] leading-relaxed">
                No jargon walls. No fear tactics. Just clear, practical knowledge about how 
                digital threats work and how to defend against them. Built as an academic project 
                to demonstrate that security education can be engaging without being intimidating.
              </p>
              <p className="text-xs font-mono text-[var(--cs-text-dim)] leading-relaxed">
                Every tool runs locally in your browser — no data is collected, stored, or transmitted.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                onClick={() => scrollTo('threat-landscape')}
                className="text-xs font-mono font-semibold tracking-widest uppercase text-[var(--cs-text-primary)] hover:text-[var(--cs-primary-text)] transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Explore Threats</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => scrollTo('analyzer')}
                className="text-xs font-mono tracking-widest uppercase text-[var(--cs-text-dim)] hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer"
              >
                Try Scanner
              </button>
              {onOpenFounder && (
                <button
                  onClick={() => {
                    playSound('click');
                    onOpenFounder();
                  }}
                  className="text-xs font-mono font-bold tracking-widest uppercase text-sec-blue hover:text-[var(--cs-text-primary)] transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Meet The Founder</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right — Capabilities list */}
          <div
            className="space-y-0"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s 0.2s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            {CAPABILITIES.map((cap, index) => (
              <div
                key={cap.label}
                className="group py-6 border-b border-[var(--cs-border)] first:border-t"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(20px)',
                  transition: `all 0.6s ${0.3 + index * 0.08}s cubic-bezier(0.16,1,0.3,1)`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[var(--cs-text-primary)] tracking-tight group-hover:text-[var(--cs-text-primary)] transition-colors">
                      {cap.label}
                    </h3>
                    <p className="text-sm text-[var(--cs-text-muted)] mt-1">
                      {cap.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--cs-text-dim)] font-semibold mt-1 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
