import React from 'react';
import { ArrowRight, ShieldCheck, Box, Shield, ArrowUpRight, Cpu } from 'lucide-react';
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
    <section className="relative py-28 sm:py-36 bg-[#0C0C0C] overflow-hidden border-b border-[#262624]">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 relative z-10 text-center space-y-10">
        
        {/* Editorial Protocol Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181816] border border-[#262624] text-[11px] font-mono text-[#9A9A95]">
          <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
          <span className="text-[#F2F0EA] font-bold uppercase tracking-wider">CYBERSHIELD FINALE</span>
          <span className="text-[#444440]">•</span>
          <span className="text-[#22C55E]">SOVEREIGN PROTOCOL</span>
        </div>

        {/* Massive Editorial Closing Statement */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="headline-editorial headline-section text-[#F2F0EA]">
            UNDERSTAND THE THREAT. <br />
            <span className="text-[#FF5500]">BUILD YOUR DEFENSE.</span>
          </h2>

          <p className="text-base sm:text-xl font-sans text-[#9A9A95] max-w-2xl mx-auto leading-relaxed">
            Cyber defense is not about fear. It is about understanding attack mechanics and engineering immutable personal and organizational defenses.
          </p>
        </div>

        {/* Tactile Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => scrollTo('threat-analyzer')}
            className="btn-tactile btn-accent px-8 py-4 text-sm sm:text-base font-display font-bold tracking-tight shadow-accent-glow cursor-pointer"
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
              className="btn-tactile btn-bone px-8 py-4 text-sm sm:text-base font-display font-bold tracking-tight cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-[#FF5500]" />
              <span>Launch 3D Defense Lab</span>
            </button>
          )}
        </div>

        {/* Editorial Metadata Strip */}
        <div className="pt-12 border-t border-[#262624] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-center font-mono text-xs text-[#9A9A95]">
          <div>
            <div className="text-[10px] text-[#666662] uppercase">ENGINE</div>
            <div className="font-bold text-[#F2F0EA] mt-0.5">100% Client-Side</div>
          </div>
          <div>
            <div className="text-[10px] text-[#666662] uppercase">TELEMETRY</div>
            <div className="font-bold text-[#22C55E] mt-0.5">Zero Data Logs</div>
          </div>
          <div>
            <div className="text-[10px] text-[#666662] uppercase">FRAMEWORK</div>
            <div className="font-bold text-[#F2F0EA] mt-0.5">MITRE ATT&CK</div>
          </div>
          <div>
            <div className="text-[10px] text-[#666662] uppercase">ARCHITECTURE</div>
            <div className="font-bold text-[#FF5500] mt-0.5">Zero-Trust Lab</div>
          </div>
        </div>

      </div>
    </section>
  );
};
