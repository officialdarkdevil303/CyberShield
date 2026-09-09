import React from 'react';
import { Calendar, Trophy, Sparkles, Flame, Clock, RefreshCw } from 'lucide-react';
import { CURRENT_SEASON } from '../../../data/leaderboardData';

export const SeasonBanner: React.FC = () => {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl space-y-6 relative overflow-hidden">
      {/* Background Neon Accent */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              LIVE COMPETITION
            </span>
            <span className="text-xs font-mono text-slate-400">&bull; Anti-Cheat Verified</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
            {CURRENT_SEASON.seasonName}
          </h3>
          <div className="text-xs font-mono text-cyan-300 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{CURRENT_SEASON.startDate} &rarr; {CURRENT_SEASON.endDate}</span>
          </div>
        </div>

        {/* Season Time & Participant Metrics */}
        <div className="flex items-center gap-3 shrink-0 font-mono text-xs">
          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">ACTIVE TIME</div>
            <div className="text-sm font-bold font-display text-cyan-300 flex items-center gap-1 justify-center">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>38 DAYS LEFT</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-0.5">
            <div className="text-[10px] text-slate-500 uppercase">ENROLLED DEFENDERS</div>
            <div className="text-sm font-bold font-display text-emerald-400">
              {CURRENT_SEASON.totalParticipants.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Season Top 3 Podium Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="font-bold text-white uppercase flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" /> SEASON 01 TOP DEFENDER HONORS:
          </span>
          <span className="text-[10px] text-slate-500">Resets each season &bull; Permanent Badges Retained</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {CURRENT_SEASON.topPerformerRewards.map((reward, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex flex-col justify-between space-y-2.5 transition-all ${
                idx === 0
                  ? 'bg-amber-950/25 border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                  : idx === 1
                  ? 'bg-slate-900/90 border-slate-700'
                  : 'bg-orange-950/20 border-orange-500/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{reward.rankSymbol}</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/10">
                  {reward.place}
                </span>
              </div>

              <div>
                <h5 className="text-sm font-display font-bold text-white">
                  {reward.recognition}
                </h5>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">
                  {reward.founderRewardNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
