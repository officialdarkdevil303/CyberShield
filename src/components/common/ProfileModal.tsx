import React from 'react';
import { 
  X, User, Shield, Flame, Trophy, Award, Zap, Activity, 
  ArrowRight, Sparkles, CheckCircle2, LogOut, RefreshCw, Lock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useGamification } from '../../context/GamificationContext';
import { playSound } from '../../utils/audio';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const { state, resetProgress } = useGamification();

  if (!isOpen || !user) return null;

  const handleContinueJourney = () => {
    playSound('click');
    onClose();
    const target = document.querySelector('#journey') || document.querySelector('#command-center');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewAchievements = () => {
    playSound('click');
    onClose();
    const target = document.querySelector('#achievements') || document.querySelector('#command-center');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-void/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-cyber-navy/95 border border-blue-500/40 rounded-3xl p-6 sm:p-8 glass-panel shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            playSound('pop');
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-all"
          aria-label="Close profile"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-500/20 pb-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-0.5 shadow-neon-blue flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-blue-300">
                <User className="w-8 h-8" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 uppercase">
                  ACTIVE DEFENDER
                </span>
                <span className="text-xs font-mono text-slate-400">Member since {user.joinedDate}</span>
              </div>
              <h3 className="text-2xl font-display font-extrabold text-white">
                WELCOME BACK, {user.username.toUpperCase()}
              </h3>
              <div className="text-xs font-mono text-blue-300 font-semibold">
                {user.title} &bull; {user.specialty}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('pop');
              logout();
              onClose();
            }}
            className="self-start sm:self-center px-3 py-1.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono flex items-center gap-1.5 transition-all"
            title="Sign out of current defender console"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Level & XP Progress Section */}
        <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3 font-mono">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-white font-bold">CYBERSHIELD LEVEL 0{state.level}: {state.levelTitle.toUpperCase()}</span>
            </div>
            <span className="text-blue-300 font-bold">{state.levelProgressPct}% TO NEXT LEVEL</span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-blue-500 to-purple-500 rounded-full shadow-neon-blue transition-all duration-700"
              style={{ width: `${state.levelProgressPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <span>Total Earned XP: <strong className="text-emerald-400 font-display text-xs">{state.xp.toLocaleString()} XP</strong></span>
            <span>Anti-Cheat Validated Metric</span>
          </div>
        </div>

        {/* Performance & Learning Telemetry Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <Zap className="w-3.5 h-3.5 text-blue-400" /> TOTAL XP
            </div>
            <div className="text-xl font-display font-extrabold text-white">
              {state.xp.toLocaleString()}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <Shield className="w-3.5 h-3.5 text-purple-400" /> THREATS STUDIED
            </div>
            <div className="text-xl font-display font-extrabold text-purple-300">
              {state.threatsStudied.length}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <Trophy className="w-3.5 h-3.5 text-amber-400" /> CHALLENGES DONE
            </div>
            <div className="text-xl font-display font-extrabold text-amber-300">
              {state.challengesCompleted.length}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <Activity className="w-3.5 h-3.5 text-blue-400" /> SIMULATIONS DONE
            </div>
            <div className="text-xl font-display font-extrabold text-blue-300">
              {state.simulationsCompleted.length}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> CURRENT STREAK
            </div>
            <div className="text-xl font-display font-extrabold text-rose-400">
              {state.currentStreak} DAYS
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-slate-400 flex items-center gap-1.5 text-[11px] uppercase">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> READINESS
            </div>
            <div className="text-xl font-display font-extrabold text-emerald-400">
              {state.securityReadiness}%
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={handleContinueJourney}
            className="w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-slate-950 font-display font-extrabold text-xs tracking-wider shadow-neon-blue flex items-center justify-center gap-2 transition-all"
          >
            <span>CONTINUE JOURNEY</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>

          <button
            onClick={handleViewAchievements}
            className="w-full sm:flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-extrabold text-xs tracking-wider border border-slate-700 hover:border-purple-400 flex items-center justify-center gap-2 transition-all"
          >
            <Award className="w-4 h-4 text-purple-400" />
            <span>VIEW ACHIEVEMENTS</span>
          </button>
        </div>
      </div>
    </div>
  );
};
