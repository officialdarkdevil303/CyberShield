import React, { useRef, useEffect, useState } from 'react';
import { ThreatAnalyzer } from './ThreatAnalyzer/ThreatAnalyzer';

export const AnalyzerScene: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="analyzer"
      ref={sectionRef}
      className="relative w-full py-32 sm:py-40 overflow-hidden"
      style={{ background: 'var(--cs-bg)' }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Editorial headline */}
        <div
          className="mb-16 sm:mb-24"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <span className="chapter-num">04 — ANALYZE</span>
          <h2 className="headline-editorial headline-section mt-4">
            ANALYZE<br />
            <span className="serif-emphasis text-[var(--cs-text-secondary)]">BEFORE</span><br />
            YOU TRUST.
          </h2>
          <p className="text-sm sm:text-base text-[var(--cs-text-muted)] max-w-md leading-relaxed mt-6">
            Inspect suspicious URLs and messages entirely in your browser. 
            Zero data transmitted. Zero logs. Complete privacy.
          </p>
        </div>

        {/* Threat Analyzer — embedded functional tool */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s 0.2s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <ThreatAnalyzer />
        </div>
      </div>
    </section>
  );
};
