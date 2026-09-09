import React, { useState } from 'react';
import { Trophy, Flame, Shield, Award, Sparkles, User, Zap, Star } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { SeasonBanner } from './SeasonBanner';
import { FounderRewards } from './FounderRewards';
import { LEADERBOARD_RANKINGS, LeaderboardUser } from '../../../data/leaderboardData';
import { useAuth } from '../../../context/AuthContext';
import { useGamification } from '../../../context/GamificationContext';

export const Leaderboard: React.FC = () => {
  const { user } = useAuth();
  const { state } = useGamification();

  // Insert or highlight current user's live position in rankings
  const rankings: LeaderboardUser[] = [
    ...LEADERBOARD_RANKINGS.map((entry, idx) => {
      // If user's name matches, mark as current user
      if (user && entry.username.toLowerCase() === user.username.toLowerCase()) {
        return {
          ...entry,
          isCurrentUser: true,
          seasonalXp: Math.max(entry.seasonalXp, state.xp),
          level: state.level,
          levelTitle: state.levelTitle,
          streakDays: state.currentStreak,
          achievementsCount: state.unlockedAchievements.length
        };
      }
      return entry;
    })
  ].sort((a, b) => b.seasonalXp - a.seasonalXp).map((u, i) => ({ ...u, rank: i + 1 }));

  return (
    <section id="leaderboard" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <SectionHeader
          badge="SEASONAL COMPETITION"
          title="CYBERSHIELD // LEADERBOARD"
          subtitle="Real-time rankings powered strictly by genuine defense challenges, simulation runs, and streak consistency. Anti-cheat verified."
          glowColor="cyan"
        />

        {/* Season 01 Countdown & Top 3 Podium */}
        <SeasonBanner />

        {/* Competitive Leaderboard Table */}
        <div className="rounded-3xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl overflow-hidden space-y-4">
          <div className="p-5 sm:p-6 border-b border-cyan-500/20 bg-slate-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                GLOBAL MERIT MATRIX
              </span>
              <h4 className="text-xl font-display font-extrabold text-white">
                SEASON 01 LEADERBOARD STANDINGS
              </h4>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span>Your Current Rank:</span>
              <strong className="text-cyan-300 font-display text-sm">
                #{rankings.find(r => r.isCurrentUser)?.rank || 5} OF {rankings.length}
              </strong>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase tracking-wider bg-slate-950/40">
                  <th className="py-3.5 px-4 sm:px-6">RANK</th>
                  <th className="py-3.5 px-4">DEFENDER</th>
                  <th className="py-3.5 px-4">LEVEL</th>
                  <th className="py-3.5 px-4">SEASONAL XP</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">BADGES</th>
                  <th className="py-3.5 px-4 text-right pr-6">STREAK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {rankings.map((defender) => {
                  const isUser = defender.isCurrentUser || (user && defender.username.toLowerCase() === user.username.toLowerCase());

                  return (
                    <tr
                      key={defender.rank}
                      className={`transition-colors ${
                        isUser
                          ? 'bg-cyan-500/15 font-bold border-y border-cyan-500/40'
                          : defender.rank <= 3
                          ? 'bg-slate-950/40 hover:bg-slate-900/60'
                          : 'hover:bg-slate-900/40'
                      }`}
                    >
                      {/* Rank Column */}
                      <td className="py-4 px-4 sm:px-6 font-display font-extrabold text-sm sm:text-base">
                        {defender.rank === 1 && <span className="text-amber-400">🥇 01</span>}
                        {defender.rank === 2 && <span className="text-slate-300">🥈 02</span>}
                        {defender.rank === 3 && <span className="text-amber-600">🥉 03</span>}
                        {defender.rank > 3 && (
                          <span className={isUser ? 'text-cyan-300' : 'text-slate-400'}>
                            {String(defender.rank).padStart(2, '0')}
                          </span>
                        )}
                      </td>

                      {/* Defender Column */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs ${
                            isUser
                              ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-neon-cyan'
                              : 'bg-slate-900 border-slate-700 text-slate-300'
                          }`}>
                            <User className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className={`font-display text-sm ${isUser ? 'text-cyan-300' : 'text-white'}`}>
                                {defender.username}
                              </span>
                              {isUser && (
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-400 text-slate-950 font-extrabold">
                                  YOU
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 hidden sm:block">
                              {defender.specialtyBadge}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Level */}
                      <td className="py-4 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 text-[11px] font-bold">
                          LVL {defender.level}
                        </span>
                      </td>

                      {/* Seasonal XP */}
                      <td className="py-4 px-4">
                        <span className="text-emerald-400 font-bold font-display text-sm">
                          {defender.seasonalXp.toLocaleString()} XP
                        </span>
                      </td>

                      {/* Badges Count */}
                      <td className="py-4 px-4 hidden sm:table-cell text-slate-300">
                        <span className="flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-purple-400" />
                          <span>{defender.achievementsCount}</span>
                        </span>
                      </td>

                      {/* Streak */}
                      <td className="py-4 px-4 text-right pr-6">
                        <span className="inline-flex items-center gap-1 text-rose-400 font-bold">
                          <Flame className="w-3.5 h-3.5 animate-pulse" />
                          <span>{defender.streakDays}d</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Founder's Recognition Rewards Section */}
        <FounderRewards />
      </div>
    </section>
  );
};
