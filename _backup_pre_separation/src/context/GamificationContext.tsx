import React, { createContext, useContext, useState, useEffect } from 'react';
import { playSound } from '../utils/audio';

export interface XpNotification {
  id: string;
  amount: number;
  reason: string;
}

export interface GamificationState {
  xp: number;
  level: number;
  levelTitle: string;
  levelProgressPct: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  threatsStudied: string[];
  challengesCompleted: string[];
  simulationsCompleted: string[];
  unlockedAchievements: string[];
  securityReadiness: number;
}

interface GamificationContextType {
  state: GamificationState;
  awardXP: (activityId: string, amount: number, reason: string, category?: 'threat' | 'challenge' | 'simulation') => boolean;
  recordGenuineActivity: (activityId: string) => void;
  recordThreatStudied: (threatId: string) => void;
  recordChallengeCompleted: (challengeId: string) => void;
  recordSimulationCompleted: (simId: string) => void;
  setSecurityReadiness: (scorePct: number) => void;
  recentXpToast: XpNotification | null;
  dismissToast: () => void;
  resetProgress: () => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

// Progressive Level Thresholds
const LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, title: 'Digital Beginner' },
  { level: 2, minXp: 300, title: 'Threat Aware' },
  { level: 3, minXp: 800, title: 'Security Smart' },
  { level: 4, minXp: 1600, title: 'Cyber Defender' },
  { level: 5, minXp: 2600, title: 'Security Expert' },
  { level: 6, minXp: 4000, title: 'Elite Vanguard' }
];

const calculateLevelInfo = (xp: number) => {
  let currentLevel = LEVEL_THRESHOLDS[0];
  let nextThreshold = LEVEL_THRESHOLDS[1].minXp;

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i].minXp) {
      currentLevel = LEVEL_THRESHOLDS[i];
      nextThreshold = LEVEL_THRESHOLDS[i + 1] ? LEVEL_THRESHOLDS[i + 1].minXp : currentLevel.minXp + 2000;
    }
  }

  const currentMin = currentLevel.minXp;
  const progressInLevel = xp - currentMin;
  const totalInLevel = nextThreshold - currentMin;
  const pct = Math.min(100, Math.max(0, Math.round((progressInLevel / totalInLevel) * 100)));

  return {
    level: currentLevel.level,
    title: currentLevel.title,
    pct
  };
};

const getTodayString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const INITIAL_STATE: GamificationState = {
  xp: 2480,
  level: 4,
  levelTitle: 'Cyber Defender',
  levelProgressPct: 82,
  currentStreak: 6,
  longestStreak: 12,
  lastActiveDate: getTodayString(),
  threatsStudied: ['phishing', 'ransomware', 'sql-injection', 'credential-stuffing', 'social-engineering', 'ddos', 'zero-day'],
  challengesCompleted: ['spot-1', 'spot-2', 'spot-3', 'c1-1', 'c1-2', 'c2-1', 'c3-1'],
  simulationsCompleted: ['sim-phishing', 'sim-ransomware', 'sim-passwords'],
  unlockedAchievements: ['first-defense', 'phishing-hunter', 'threat-analyst', 'defender', 'escape-artist'],
  securityReadiness: 82
};

export const GamificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GamificationState>(() => {
    try {
      const stored = localStorage.getItem('cybershield_gamification_state');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    return INITIAL_STATE;
  });

  const [recentXpToast, setRecentXpToast] = useState<XpNotification | null>(null);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('cybershield_gamification_state', JSON.stringify(state));
    } catch (e) {}
  }, [state]);

  const awardXP = (activityId: string, amount: number, reason: string, category?: 'threat' | 'challenge' | 'simulation'): boolean => {
    // Anti-Cheat Check: Check if this specific activity was already completed
    const alreadyCompleted =
      state.threatsStudied.includes(activityId) ||
      state.challengesCompleted.includes(activityId) ||
      state.simulationsCompleted.includes(activityId);

    if (alreadyCompleted) {
      return false; // Prevent duplicate XP farming
    }

    const newXp = state.xp + amount;
    const levelInfo = calculateLevelInfo(newXp);

    // Update streak if genuine action today
    const today = getTodayString();
    let newStreak = state.currentStreak;
    let newLongest = state.longestStreak;

    if (state.lastActiveDate !== today) {
      // Checked on new day
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

      if (state.lastActiveDate === yStr) {
        newStreak += 1;
      } else {
        newStreak = 1;
      }
      newLongest = Math.max(newStreak, newLongest);
    }

    // Record activity bucket
    const updatedThreats = category === 'threat' && !state.threatsStudied.includes(activityId)
      ? [...state.threatsStudied, activityId]
      : state.threatsStudied;

    const updatedChallenges = category === 'challenge' && !state.challengesCompleted.includes(activityId)
      ? [...state.challengesCompleted, activityId]
      : state.challengesCompleted;

    const updatedSimulations = category === 'simulation' && !state.simulationsCompleted.includes(activityId)
      ? [...state.simulationsCompleted, activityId]
      : state.simulationsCompleted;

    // Trigger XP toast and sound
    playSound('success');
    setRecentXpToast({
      id: `toast_${Date.now()}`,
      amount,
      reason
    });

    setState(prev => ({
      ...prev,
      xp: newXp,
      level: levelInfo.level,
      levelTitle: levelInfo.title,
      levelProgressPct: levelInfo.pct,
      currentStreak: newStreak,
      longestStreak: newLongest,
      lastActiveDate: today,
      threatsStudied: updatedThreats,
      challengesCompleted: updatedChallenges,
      simulationsCompleted: updatedSimulations
    }));

    return true;
  };

  const recordGenuineActivity = (activityId: string) => {
    awardXP(activityId, 100, 'Completed Security Challenge', 'challenge');
  };

  const recordThreatStudied = (threatId: string) => {
    awardXP(threatId, 50, 'Threat Intelligence Dossier Studied', 'threat');
  };

  const recordChallengeCompleted = (challengeId: string) => {
    awardXP(challengeId, 100, 'Security Challenge Verified', 'challenge');
  };

  const recordSimulationCompleted = (simId: string) => {
    awardXP(simId, 150, 'Attack Lifecycle Simulation Completed', 'simulation');
  };

  const setSecurityReadiness = (scorePct: number) => {
    setState(prev => ({ ...prev, securityReadiness: scorePct }));
  };

  const dismissToast = () => {
    setRecentXpToast(null);
  };

  const resetProgress = () => {
    setState(INITIAL_STATE);
  };

  return (
    <GamificationContext.Provider
      value={{
        state,
        awardXP,
        recordGenuineActivity,
        recordThreatStudied,
        recordChallengeCompleted,
        recordSimulationCompleted,
        setSecurityReadiness,
        recentXpToast,
        dismissToast,
        resetProgress
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
};
