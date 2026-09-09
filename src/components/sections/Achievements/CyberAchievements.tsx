import React, { useState, useEffect } from 'react';
import { Trophy, Shield, CheckCircle2, Lock, Sparkles, Award, Star } from 'lucide-react';
import { playSound } from '../../../utils/audio';

export interface Badge {
  id: string;
  name: string;
  desc: string;
  icon: string;
  unlocked: boolean;
  color: string;
}

export const CyberAchievements: React.FC = () => {
  const [badges, setBadges] = useState<Badge[]>([
    {
      id: 'phishing-spotter',
      name: 'PHISHING SPOTTER',
      desc: 'Tested deceptive phishing messages and spotted social engineering triggers.',
      icon: 'Shield',
      unlocked: true,
      color: 'text-blue-400 border-blue-500/40 bg-blue-950/30'
    },
    {
      id: 'link-checker',
      name: 'LINK CHECKER',
      desc: 'Scanned suspicious URLs using the Threat Analyzer heuristic engine.',
      icon: 'Sparkles',
      unlocked: true,
      color: 'text-purple-400 border-purple-500/40 bg-purple-950/30'
    },
    {
      id: 'account-defender',
      name: 'ACCOUNT DEFENDER',
      desc: 'Learned credential stuffing defense and Multi-Factor Authentication hygiene.',
      icon: 'Lock',
      unlocked: false,
      color: 'text-amber-400 border-amber-500/40 bg-amber-950/30'
    },
    {
      id: 'threat-expert',
      name: 'THREAT EXPERT',
      desc: 'Explored multi-stage attack lifecycle simulations from Target to Defense.',
      icon: 'Award',
      unlocked: true,
      color: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/30'
    },
    {
      id: 'scam-detector',
      name: 'SCAM DETECTOR',
      desc: 'Successfully resolved crisis decision drills and identified authority pretexting.',
      icon: 'Star',
      unlocked: false,
      color: 'text-rose-400 border-rose-500/40 bg-rose-950/30'
    }
  ]);

  const unlockedCount = badges.filter(b => b.unlocked).length;

  const handleUnlockToggle = (id: string) => {
    playSound('pop');
    setBadges(prev =>
      prev.map(b => (b.id === id ? { ...b, unlocked: !b.unlocked } : b))
    );
  };

  return (
    <div className="rounded-3xl bg-[#FFFFFF] border border-black/10 p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-black/10 pb-4">
        <div className="flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h4 className="text-base sm:text-lg font-display font-bold text-[#0C0C0C]">
            CYBERDEFENDER ACHIEVEMENTS
          </h4>
        </div>
        <span className="text-xs font-mono text-[#FF5500] font-bold">
          {unlockedCount} of {badges.length} Badges Unlocked
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {badges.map((badge) => (
          <button
            key={badge.id}
            onClick={() => handleUnlockToggle(badge.id)}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
              badge.unlocked
                ? 'bg-[#E8E6DF]/70 border-black/15 shadow-xs scale-[1.02]'
                : 'bg-[#E8E6DF]/30 border-black/5 text-[#555550] opacity-60 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-xs ${
                badge.unlocked ? 'bg-white border-black/10 text-[#FF5500]' : 'bg-transparent border-black/10 text-[#555550]'
              }`}>
                {badge.unlocked ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              </span>
              <span className="text-[9px] font-mono font-bold uppercase text-[#555550]">
                {badge.unlocked ? 'UNLOCKED' : 'LOCKED'}
              </span>
            </div>

            <div>
              <div className="text-xs font-display font-bold text-[#0C0C0C]">
                {badge.name}
              </div>
              <p className="text-[11px] text-[#555550] font-sans mt-1 leading-snug">
                {badge.desc}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="text-[10px] font-mono text-[#555550] flex items-center justify-between pt-1">
        <span>Session-based gamification badges. Interacting with learning modules unlocks defense ranks.</span>
      </div>
    </div>
  );
};
