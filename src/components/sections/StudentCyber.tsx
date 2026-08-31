import React from 'react';
import { GraduationCap, Laptop, Wifi, BadgeDollarSign, DownloadCloud, Share2, ShieldCheck, BookOpen, CheckCircle } from 'lucide-react';
import { studentTipsData, StudentTip } from '../../data/studentTipsData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const StudentCyber: React.FC = () => {
  const getStudentIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-purple-400" />;
      case 'Laptop': return <Laptop className="w-6 h-6 text-cyan-400" />;
      case 'Wifi': return <Wifi className="w-6 h-6 text-blue-400" />;
      case 'BadgeDollarSign': return <BadgeDollarSign className="w-6 h-6 text-amber-400" />;
      case 'DownloadCloud': return <DownloadCloud className="w-6 h-6 text-rose-400" />;
      case 'Share2': return <Share2 className="w-6 h-6 text-emerald-400" />;
      default: return <BookOpen className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <section id="students" className="relative py-24 bg-cyber-dark/80 border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Campus & Academic Defense"
          title="CYBERSECURITY FOR STUDENTS"
          subtitle="University life is digitally connected—from campus Wi-Fi and online exam portals to student discounts and collaborative study projects. Protect your academic record, privacy, and future career."
          glowColor="purple"
        />

        {/* Student Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentTipsData.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl bg-cyber-navy/60 border border-slate-700/60 hover:border-purple-500/50 p-6 glass-panel glass-panel-purple flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-purple-400 transition-colors">
                    {getStudentIcon(item.icon)}
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-white group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {item.riskSummary}
                </p>

                <div className="mt-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <span className="text-[11px] font-mono text-purple-400 font-bold uppercase block">
                    Campus Defense Guide:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {item.actionableGuide}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <div className="text-[11px] font-mono text-slate-300 flex items-start gap-2">
                  <span className="text-purple-400 font-bold">RULE:</span>
                  <span>{item.goldenRule}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Free Student Resources Promo Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 via-cyber-navy to-cyan-950/40 border border-purple-500/40 glass-panel flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-display font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
              <span>Claim Verified Student Security Benefits</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              As a student, you are eligible for free premium software suites including the GitHub Student Developer Pack, JetBrains IDEs, and 1Password student discounts.
            </p>
          </div>

          <a
            href="https://education.github.com/pack"
            target="_blank"
            rel="noreferrer"
            onClick={() => playSound('click')}
            className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold text-xs shadow-neon-purple transition-all whitespace-nowrap"
          >
            CLAIM GITHUB PACK
          </a>
        </div>
      </div>
    </section>
  );
};
