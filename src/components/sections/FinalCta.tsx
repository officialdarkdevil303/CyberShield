import React from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { playSound } from '../../utils/audio';

interface FinalCtaProps {
  onOpenLab?: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenLab }) => {
  const scrollTo = (elementId: string) => {
    playSound('click');
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden border-b border-[var(--cs-border)]" style={{ background: 'var(--cs-bg)' }}>
      {/* Radial accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, var(--cs-primary), transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 text-center space-y-10">

        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--cs-surface)] border border-[var(--cs-border)] text-[11px] font-mono text-[var(--cs-text-muted)]">
          <span className="w-2 h-2 rounded-full bg-[var(--cs-primary)]" />
          <span className="text-[var(--cs-text-primary)] font-semibold uppercase tracking-wider">START DEFENDING</span>
        </div>

        {/* Headline */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="headline-editorial headline-section">
            UNDERSTAND<br />
            THE THREAT.
            <br />
            <span className="text-[var(--cs-primary-text)]">BUILD YOUR DEFENSE.</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--cs-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Cyber defense starts with understanding. Explore real attack mechanics, test your knowledge, and develop practical skills that matter.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => scrollTo('threat-analyzer')}
            className="btn-tactile btn-primary px-8 py-4 text-sm sm:text-base font-semibold tracking-tight shadow-[var(--cs-shadow-glow)] cursor-pointer"
          >
            <span>Scan a URL Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {onOpenLab && (
            <button
              onClick={() => {
                playSound('click');
                onOpenLab();
              }}
              className="btn-tactile btn-secondary px-8 py-4 text-sm sm:text-base font-semibold tracking-tight cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-[var(--cs-primary-text)]" />
              <span>Launch 3D Defense Lab</span>
            </button>
          )}
        </div>

        {/* Metadata strip */}
        <div className="pt-12 border-t border-[var(--cs-border)] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-center font-mono text-xs text-[var(--cs-text-muted)]">
          <div>
            <div className="text-[10px] text-[var(--cs-text-dim)] uppercase">ENGINE</div>
            <div className="font-semibold text-[var(--cs-text-primary)] mt-0.5">100% Client-Side</div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--cs-text-dim)] uppercase">TELEMETRY</div>
            <div className="font-semibold text-[var(--cs-success)] mt-0.5">Zero Data Logs</div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--cs-text-dim)] uppercase">FRAMEWORK</div>
            <div className="font-semibold text-[var(--cs-text-primary)] mt-0.5">MITRE ATT&CK</div>
          </div>
          <div>
            <div className="text-[10px] text-[var(--cs-text-dim)] uppercase">ARCHITECTURE</div>
            <div className="font-semibold text-[var(--cs-primary-text)] mt-0.5">Zero-Trust Lab</div>
          </div>
        </div>

      </div>
    </section>
  );
};
