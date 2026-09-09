import React from 'react';
import { Eye, Cpu, Terminal, ArrowUpRight, Lock } from 'lucide-react';
import { playSound } from '../../utils/audio';
import { OffWhiteSculpture3D } from '../3d/OffWhiteSculpture3D';

export const AboutCyberShield: React.FC = () => {
  return (
    <section
      id="about"
      className="editorial-light-section w-full py-24 sm:py-32 border-b border-black/10 select-none overflow-hidden"
    >
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8">
        
        {/* Editorial Section Number & Tag */}
        <div className="flex items-center justify-between pb-8 border-b border-black/10 mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-black text-[#FF5500]">03</span>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#555550]">
              // PHILOSOPHY & CAPABILITIES
            </span>
          </div>
          <span className="text-xs font-mono text-[#555550] uppercase tracking-wider font-semibold">
            SOVEREIGN DEFENSE PROTOCOL
          </span>
        </div>

        {/* Editorial Headline + Physical 3D Obsidian Monolith Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="headline-editorial headline-section text-[#0C0C0C]">
              SECURITY SHOULD BE UNDERSTANDABLE.
            </h2>
            <p className="text-xl sm:text-2xl font-sans font-medium text-[#40403C] leading-snug tracking-tight">
              Most cybersecurity platforms hide behind cryptic jargon, generic dashboards, and fear tactics. CyberShield demystifies cyber threats through physical 3D simulations, real client-side analysis, and actionable defensive protocols.
            </p>
          </div>

          {/* Physical 3D Sculpture on Off-White Ground with Soft Contact Shadows */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full max-w-[420px] relative">
              <OffWhiteSculpture3D height={320} />
              <div className="text-center mt-2">
                <span className="text-[10px] font-mono text-[#666660] uppercase tracking-wider">
                  PHYSICAL CRYPTOGRAPHIC MONOLITH &bull; REAL-TIME CONTACT SHADOW
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Editorial Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          
          {/* Pillar 01 */}
          <div
            onClick={() => playSound('pop')}
            className="p-8 rounded-2xl bg-[#E8E6DF] border border-black/10 hover:border-black/30 transition-all cursor-pointer group flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-black text-[#0C0C0C]">01</span>
                <div className="w-8 h-8 rounded-full bg-[#0C0C0C] text-[#F2F0EA] flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0C0C0C] mb-2 group-hover:text-[#FF5500] transition-colors">
                Anatomy of an Attack
              </h3>
              <p className="text-sm text-[#555550] font-sans leading-relaxed">
                Step inside the 6-stage Kill Chain to see exactly how attackers weaponize deceptive payloads and harvest credentials.
              </p>
            </div>
            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#0C0C0C] font-semibold">
              <span>VISUAL DRILLS</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 02 */}
          <div
            onClick={() => playSound('pop')}
            className="p-8 rounded-2xl bg-[#E8E6DF] border border-black/10 hover:border-black/30 transition-all cursor-pointer group flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-black text-[#0C0C0C]">02</span>
                <div className="w-8 h-8 rounded-full bg-[#0C0C0C] text-[#F2F0EA] flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                  <Terminal className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0C0C0C] mb-2 group-hover:text-[#FF5500] transition-colors">
                Client-Side Engine
              </h3>
              <p className="text-sm text-[#555550] font-sans leading-relaxed">
                Zero data sent to remote servers. Inspect URLs, detect obfuscated domains, and evaluate risk scores 100% in your browser.
              </p>
            </div>
            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#0C0C0C] font-semibold">
              <span>ZERO-LOGGING</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 03 */}
          <div
            onClick={() => playSound('pop')}
            className="p-8 rounded-2xl bg-[#E8E6DF] border border-black/10 hover:border-black/30 transition-all cursor-pointer group flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-black text-[#0C0C0C]">03</span>
                <div className="w-8 h-8 rounded-full bg-[#0C0C0C] text-[#F2F0EA] flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                  <Cpu className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0C0C0C] mb-2 group-hover:text-[#FF5500] transition-colors">
                Interactive 3D Matrix
              </h3>
              <p className="text-sm text-[#555550] font-sans leading-relaxed">
                Experience real-time interactive threat mechanics with tactile controls, orbital radars, and dynamic attack physics.
              </p>
            </div>
            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#0C0C0C] font-semibold">
              <span>3D EXPLORATION</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Pillar 04 */}
          <div
            onClick={() => playSound('pop')}
            className="p-8 rounded-2xl bg-[#E8E6DF] border border-black/10 hover:border-black/30 transition-all cursor-pointer group flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-black text-[#0C0C0C]">04</span>
                <div className="w-8 h-8 rounded-full bg-[#0C0C0C] text-[#F2F0EA] flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                  <Lock className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0C0C0C] mb-2 group-hover:text-[#FF5500] transition-colors">
                Defense & Prevention
              </h3>
              <p className="text-sm text-[#555550] font-sans leading-relaxed">
                Actionable zero-trust checklists, password entropy standards, and verified mitigation strategies for individuals and teams.
              </p>
            </div>
            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#0C0C0C] font-semibold">
              <span>MITRE STANDARDS</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
