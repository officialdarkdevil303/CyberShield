import React, { useState } from 'react';
import { KeyRound, ShieldCheck, RefreshCw, MailCheck, Wifi, HardDrive, Cpu, UserCheck, GraduationCap, CheckCircle, Shield, ArrowRight } from 'lucide-react';
import { preventionPillars } from '../../data/preventionData';
import { playSound } from '../../utils/audio';
import { SecurityCore3D } from '../3d/SecurityCore3D';

export const PreventionCenter: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('passwords');
  const pillarIndex = preventionPillars.findIndex((p) => p.id === selectedPillarId);

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'KeyRound': return <KeyRound className="w-5 h-5 text-[#FF5500]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#22C55E]" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-[#CCFF00]" />;
      case 'MailCheck': return <MailCheck className="w-5 h-5 text-[#FF5500]" />;
      case 'Wifi': return <Wifi className="w-5 h-5 text-[#22C55E]" />;
      case 'HardDrive': return <HardDrive className="w-5 h-5 text-[#CCFF00]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#FF5500]" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-[#22C55E]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#CCFF00]" />;
      default: return <Shield className="w-5 h-5 text-[#FF5500]" />;
    }
  };

  const activePillar = preventionPillars.find((p) => p.id === selectedPillarId) || preventionPillars[0];

  return (
    <section
      id="prevention"
      className="relative py-24 sm:py-32 bg-[#0C0C0C] border-b border-[#262624]"
    >
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#262624]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>06 // DEFENSE ARCHITECTURE</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#F2F0EA]">
              9 PILLARS OF DEFENSE
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#9A9A95] max-w-lg leading-relaxed">
            Over 90% of cyber intrusions can be prevented with disciplined digital hygiene. Master the 9 core pillars of sovereign defense.
          </p>
        </div>

        {/* 9 Pillars Grid + Focus Inspector Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 9 Interactive Pillar Buttons */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
            {preventionPillars.map((pillar, idx) => {
              const isSelected = selectedPillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedPillarId(pillar.id);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 border flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#181816] border-[#FF5500] text-[#F2F0EA] shadow-depth-2'
                      : 'bg-[#141414] border-[#262624] text-[#9A9A95] hover:border-[#383834] hover:text-[#F2F0EA]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold text-[#666662]">
                      0{idx + 1}
                    </span>
                    <div className="p-2 rounded-lg bg-[#1C1C1A] border border-[#2E2E2C] shrink-0">
                      {getPillarIcon(pillar.icon)}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-display font-extrabold text-[#F2F0EA]">
                        {pillar.title}
                      </div>
                      <div className="text-xs text-[#9A9A95] font-sans">
                        {pillar.subtitle}
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30 shrink-0 hidden sm:block">
                    {pillar.impactScore}% IMPACT
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: 3D Core + Deep-Dive Defense Playbook */}
          <div className="lg:col-span-7 space-y-6">
            {/* SecurityCore3D */}
            <SecurityCore3D
              height={220}
              activeLayer={pillarIndex % 4}
              className="w-full"
            />

            <div className="rounded-2xl bg-[#141414] border border-[#262624] p-6 sm:p-8 space-y-6 shadow-studio animate-fadeIn">
              
              {/* Header of Active Pillar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262624] pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#181816] border border-[#2E2E2C] flex items-center justify-center shrink-0">
                    {getPillarIcon(activePillar.icon)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#FF5500]/10 text-[#FF5500] border border-[#FF5500]/30">
                        {activePillar.tag}
                      </span>
                      <span className="text-xs font-mono text-[#9A9A95]">
                        Readiness Score: {activePillar.impactScore}/100
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-[#F2F0EA] mt-1">
                      {activePillar.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#9A9A95] leading-relaxed font-sans bg-[#181816] p-4 rounded-xl border border-[#262624]">
                {activePillar.description}
              </p>

              {/* Actionable Defense Checklist */}
              <div>
                <h4 className="text-xs font-mono text-[#22C55E] font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> Actionable Defense Protocols
                </h4>
                <div className="space-y-2">
                  {activePillar.practicalTips.map((item: string, i: number) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-[#181816] border border-[#262624] text-xs font-sans text-[#F2F0EA] flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
