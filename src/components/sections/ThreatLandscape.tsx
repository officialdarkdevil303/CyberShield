import React, { useState, useRef, useEffect } from 'react';
import { playSound } from '../../utils/audio';
import { attacksData } from '../../data/attacksData';

interface ThreatCard {
  id: string;
  name: string;
  subtitle: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  description: string;
  attackId?: string;
  rotateX: number;
  rotateY: number;
  translateZ: number;
  offsetX: number;
  offsetY: number;
}

const THREATS: ThreatCard[] = [
  {
    id: 'phishing',
    name: 'PHISHING',
    subtitle: 'Social Engineering',
    severity: 'CRITICAL',
    description: 'Deceptive communications designed to harvest credentials and deploy malicious payloads through trust exploitation.',
    attackId: 'phishing',
    rotateX: -5,
    rotateY: -15,
    translateZ: 40,
    offsetX: -2,
    offsetY: -5,
  },
  {
    id: 'ransomware',
    name: 'RANSOMWARE',
    subtitle: 'Data Extortion',
    severity: 'CRITICAL',
    description: 'Encryption-based extortion that locks critical systems and demands payment for data recovery.',
    attackId: 'ransomware',
    rotateX: 3,
    rotateY: 10,
    translateZ: 20,
    offsetX: 5,
    offsetY: 2,
  },
  {
    id: 'identity',
    name: 'IDENTITY',
    subtitle: 'Credential Theft',
    severity: 'HIGH',
    description: 'Systematic harvesting of authentication tokens, session cookies, and identity credentials across platforms.',
    attackId: 'credential-stuffing',
    rotateX: -2,
    rotateY: -8,
    translateZ: 60,
    offsetX: -8,
    offsetY: 8,
  },
  {
    id: 'supply-chain',
    name: 'SUPPLY CHAIN',
    subtitle: 'Upstream Compromise',
    severity: 'HIGH',
    description: 'Compromising trusted software dependencies and update mechanisms to infiltrate downstream targets.',
    attackId: 'supply-chain',
    rotateX: 4,
    rotateY: 12,
    translateZ: 30,
    offsetX: 10,
    offsetY: -3,
  },
  {
    id: 'zero-day',
    name: 'ZERO-DAY',
    subtitle: 'Unknown Exploit',
    severity: 'CRITICAL',
    description: 'Weaponization of previously unknown vulnerabilities before patches exist, enabling undetectable system access.',
    attackId: 'zero-day',
    rotateX: -3,
    rotateY: 5,
    translateZ: 50,
    offsetX: 3,
    offsetY: 6,
  },
  {
    id: 'privilege',
    name: 'PRIVILEGE',
    subtitle: 'Escalation',
    severity: 'HIGH',
    description: 'Exploiting system misconfigurations and vulnerabilities to elevate access from standard user to administrator.',
    attackId: 'privilege-escalation',
    rotateX: 2,
    rotateY: -6,
    translateZ: 35,
    offsetX: -5,
    offsetY: -8,
  },
];

const severityColor = (severity: string) => {
  switch (severity) {
    case 'CRITICAL': return 'var(--cs-danger)';
    case 'HIGH': return 'var(--cs-warning)';
    default: return 'var(--cs-text-muted)';
  }
};

export const ThreatLandscape: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer for reveal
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

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCardClick = (threat: ThreatCard) => {
    playSound('click');
    if (threat.attackId) {
      const event = new CustomEvent('open-attack-modal', { detail: threat.attackId });
      window.dispatchEvent(event);
    }
  };

  return (
    <section
      id="threat-landscape"
      ref={sectionRef}
      className="relative w-full py-32 sm:py-40 overflow-hidden"
      style={{ background: 'var(--cs-bg)' }}
    >
      {/* Section header */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 mb-16 sm:mb-24">
        <div
          className="space-y-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <span className="chapter-num">02 — THREAT INTELLIGENCE</span>
          <h2 className="headline-editorial headline-section">
            THE THREAT<br />
            <span className="serif-emphasis text-[var(--cs-text-secondary)]">LANDSCAPE</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--cs-text-muted)] max-w-lg leading-relaxed">
            Explore the attack vectors that define the modern threat landscape. 
            Each represents a distinct category of digital risk.
          </p>
        </div>
      </div>

      {/* 3D Threat Cards — spatial perspective composition */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          className="relative perspective-1200"
          style={{ minHeight: '500px' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 preserve-3d">
            {THREATS.map((threat, index) => {
              const isHovered = hoveredId === threat.id;
              const parallaxX = mousePos.x * (threat.rotateY * 0.15);
              const parallaxY = mousePos.y * (threat.rotateX * 0.15);

              return (
                <button
                  key={threat.id}
                  onClick={() => handleCardClick(threat)}
                  onMouseEnter={() => setHoveredId(threat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative text-left cursor-pointer preserve-3d"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? `perspective(1000px) rotateX(${parallaxY * 0.3}deg) rotateY(${parallaxX * 0.3}deg) translateZ(${isHovered ? 20 : 0}px)`
                      : 'translateY(60px)',
                    transition: `opacity 0.8s ${index * 0.1}s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)`,
                  }}
                >
                  <div
                    className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                      isHovered
                        ? 'bg-[var(--cs-surface)] border-[var(--cs-border-hover)]'
                        : 'bg-transparent border-[var(--cs-border-subtle)]'
                    }`}
                  >
                    {/* Severity indicator */}
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className="text-[10px] font-mono font-bold tracking-widest uppercase"
                        style={{ color: severityColor(threat.severity) }}
                      >
                        {threat.severity}
                      </span>
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: severityColor(threat.severity) }}
                      />
                    </div>

                    {/* Threat name — large editorial */}
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tighter text-[var(--cs-text-primary)] mb-2 group-hover:text-[var(--cs-text-primary)] transition-colors">
                      {threat.name}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-xs font-mono text-[var(--cs-text-dim)] tracking-wide uppercase mb-4">
                      {threat.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-[var(--cs-text-muted)] leading-relaxed line-clamp-3">
                      {threat.description}
                    </p>

                    {/* Bottom detail */}
                    <div className="mt-6 pt-4 border-t border-[var(--cs-border-subtle)] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[var(--cs-text-dim)]">
                        VIEW DETAILS
                      </span>
                      <span className="text-[var(--cs-text-dim)] group-hover:text-[var(--cs-text-primary)] group-hover:translate-x-1 transition-all text-sm">
                        →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
