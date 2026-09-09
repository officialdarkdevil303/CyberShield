import React from 'react';
import { Award, ShieldCheck, Sparkles, Gift, Crown, Star } from 'lucide-react';

export const FounderRewards: React.FC = () => {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-cyber-navy via-slate-950 to-cyber-void border border-cyan-500/40 glass-panel shadow-2xl space-y-6 relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 via-amber-500 to-cyan-400 p-0.5 shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-amber-400">
              <Crown className="w-6 h-6 animate-pulse" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest block">
              MERIT-BASED RECOGNITION
            </span>
            <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              FOUNDER'S RECOGNITION
            </h4>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 flex items-center gap-1.5 self-start sm:self-center">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>TOP 3 SEASONAL PERFORMERS</span>
        </div>
      </div>

      <div className="space-y-3 font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
        <p className="font-display font-bold text-white text-base sm:text-lg">
          "Exceptional defenders don't just climb the leaderboard. They get recognized."
        </p>
        <p className="text-slate-300">
          CyberShield was built to empower passionate digital defenders. At the conclusion of each active season, the top verified performers across genuine triage challenges, simulations, and streak consistency receive direct recognition and bespoke rewards from the founder.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-cyan-400 font-mono text-[11px] font-bold uppercase flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-cyan-400" /> Merit Verification
          </div>
          <p className="text-[11px] text-slate-400 font-sans">
            Leaderboard standing is strictly audited for genuine problem-solving effort.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-purple-400 font-mono text-[11px] font-bold uppercase flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5 text-purple-400" /> Curated Defense Kits
          </div>
          <p className="text-[11px] text-slate-400 font-sans">
            Reward details may vary by season, challenge performance, and founder commendations.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-emerald-400 font-mono text-[11px] font-bold uppercase flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Hall of Fame
          </div>
          <p className="text-[11px] text-slate-400 font-sans">
            Permanent seasonal honors enshrined on your public defender profile.
          </p>
        </div>
      </div>
    </div>
  );
};
