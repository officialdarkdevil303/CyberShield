import React, { useState, useRef, useEffect } from 'react';
import { playSound } from '../../utils/audio';

interface AttackStage {
  id: string;
  number: string;
  name: string;
  description: string;
  tactics: string[];
}

const STAGES: AttackStage[] = [
  {
    id: 'recon',
    number: '01',
    name: 'RECONNAISSANCE',
    description: 'Mapping the target\'s external attack surface. OSINT harvesting, port scanning, technology fingerprinting.',
    tactics: ['OSINT', 'DNS Enum', 'Port Scan'],
  },
  {
    id: 'access',
    number: '02',
    name: 'INITIAL ACCESS',
    description: 'Exploiting the entry vector. Phishing payloads, credential stuffing, public-facing application exploits.',
    tactics: ['Phishing', 'Exploit', 'Supply Chain'],
  },
  {
    id: 'execution',
    number: '03',
    name: 'EXECUTION',
    description: 'Running adversary-controlled code on target systems. Scripting interpreters, native API abuse, command injection.',
    tactics: ['PowerShell', 'API Abuse', 'Injection'],
  },
  {
    id: 'persistence',
    number: '04',
    name: 'PERSISTENCE',
    description: 'Maintaining access across system restarts. Registry run keys, scheduled tasks, implant deployment.',
    tactics: ['Registry', 'Implants', 'Backdoors'],
  },
  {
    id: 'privilege',
    number: '05',
    name: 'PRIVILEGE',
    description: 'Escalating from standard user to administrator. Token manipulation, kernel exploits, misconfiguration abuse.',
    tactics: ['Token Theft', 'Kernel', 'Misconfig'],
  },
  {
    id: 'exfil',
    number: '06',
    name: 'EXFILTRATION',
    description: 'Extracting sensitive data from the compromised network. Encrypted channels, DNS tunneling, steganography.',
    tactics: ['DNS Tunnel', 'Encrypted', 'Stego'],
  },
];

export const AttackChainScene: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer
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

  // Scroll-driven stage progression
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      const stageIndex = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));
      setActiveStage(stageIndex);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStageClick = (index: number) => {
    playSound('click');
    setActiveStage(index);
  };

  return (
    <section
      id="attack-chain"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ background: 'var(--cs-surface-elevated)', minHeight: '150vh' }}
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 w-full">

          {/* Section header */}
          <div
            className="mb-16 sm:mb-20"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <span className="chapter-num">03 — THE ATTACK</span>
            <h2 className="headline-editorial headline-section mt-4">
              ANATOMY OF<br />
              <span className="serif-emphasis text-[var(--cs-text-secondary)]">AN ATTACK</span>
            </h2>
          </div>

          {/* Attack chain content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

            {/* Left — Stage selector */}
            <div className="lg:col-span-4 space-y-1">
              {STAGES.map((stage, index) => {
                const isActive = index === activeStage;
                const isPast = index < activeStage;

                return (
                  <button
                    key={stage.id}
                    onClick={() => handleStageClick(index)}
                    className="w-full text-left cursor-pointer group"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
                      transition: `all 0.6s ${index * 0.08}s cubic-bezier(0.16,1,0.3,1)`,
                    }}
                  >
                    <div
                      className={`flex items-center gap-4 py-4 px-4 rounded-xl transition-all duration-500 ${
                        isActive
                          ? 'bg-[var(--cs-surface)] border border-[var(--cs-border)]'
                          : 'bg-transparent border border-transparent hover:bg-[var(--cs-surface-hover)]'
                      }`}
                    >
                      {/* Stage number */}
                      <span
                        className={`font-mono text-xs font-bold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'text-[var(--cs-text-primary)]'
                            : isPast
                              ? 'text-[var(--cs-text-dim)]'
                              : 'text-[var(--cs-text-dim)]'
                        }`}
                      >
                        {stage.number}
                      </span>

                      {/* Stage name */}
                      <span
                        className={`font-display font-bold text-sm tracking-tight transition-colors duration-300 ${
                          isActive
                            ? 'text-[var(--cs-text-primary)]'
                            : 'text-[var(--cs-text-muted)]'
                        }`}
                      >
                        {stage.name}
                      </span>

                      {/* Progress dot */}
                      <div className="ml-auto">
                        <div
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                            isActive
                              ? 'bg-[var(--cs-warning)] scale-150'
                              : isPast
                                ? 'bg-[var(--cs-text-dim)]'
                                : 'bg-[var(--cs-border)]'
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right — Active stage detail */}
            <div className="lg:col-span-8 relative min-h-[300px]">
              {STAGES.map((stage, index) => {
                const isActive = index === activeStage;

                return (
                  <div
                    key={stage.id}
                    className="absolute inset-0 flex flex-col justify-center transition-all duration-700"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.98)',
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                  >
                    {/* Large stage number */}
                    <div className="font-mono text-[120px] sm:text-[180px] lg:text-[220px] font-black leading-none text-[var(--cs-border)] select-none absolute -top-8 -left-4 opacity-40">
                      {stage.number}
                    </div>

                    <div className="relative z-10 space-y-6">
                      <h3 className="headline-editorial text-[clamp(2rem,5vw,4rem)]">
                        {stage.name}
                      </h3>

                      <p className="text-base sm:text-lg text-[var(--cs-text-secondary)] leading-relaxed max-w-xl">
                        {stage.description}
                      </p>

                      {/* Tactics */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {stage.tactics.map((tactic) => (
                          <span
                            key={tactic}
                            className="px-3 py-1.5 rounded-md bg-[var(--cs-surface)] border border-[var(--cs-border)] text-[11px] font-mono font-semibold text-[var(--cs-text-muted)] tracking-wide uppercase"
                          >
                            {tactic}
                          </span>
                        ))}
                      </div>

                      {/* Connection line to next */}
                      {index < STAGES.length - 1 && (
                        <div className="flex items-center gap-3 pt-6">
                          <div className="w-12 h-px bg-[var(--cs-border)]" />
                          <span className="text-[10px] font-mono text-[var(--cs-text-dim)] tracking-widest uppercase">
                            Next Stage
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
