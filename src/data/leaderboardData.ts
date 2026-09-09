export interface LeaderboardUser {
  rank: number;
  username: string;
  avatarSeed: string;
  level: number;
  levelTitle: string;
  seasonalXp: number;
  achievementsCount: number;
  streakDays: number;
  isCurrentUser?: boolean;
  specialtyBadge: string;
}

export interface SeasonInfo {
  seasonNumber: number;
  seasonName: string;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'UPCOMING' | 'COMPLETED';
  totalParticipants: number;
  topPerformerRewards: {
    place: '1ST PLACE' | '2ND PLACE' | '3RD PLACE';
    rankSymbol: '🥇' | '🥈' | '🥉';
    recognition: string;
    founderRewardNote: string;
  }[];
}

export const CURRENT_SEASON: SeasonInfo = {
  seasonNumber: 1,
  seasonName: 'CYBERSHIELD // SEASON 01: ZERO-TRUST FRONTIER',
  startDate: '22 AUG 2026',
  endDate: '30 SEP 2026',
  status: 'ACTIVE',
  totalParticipants: 1842,
  topPerformerRewards: [
    {
      place: '1ST PLACE',
      rankSymbol: '🥇',
      recognition: 'Founder’s Grand Vanguard Trophy & Gold Cyber Badge',
      founderRewardNote: 'Seasonal Founder Recognition + Special Curated Security Kit'
    },
    {
      place: '2ND PLACE',
      rankSymbol: '🥈',
      recognition: 'Silver Cyber Guardian Honors & Hall of Fame Induction',
      founderRewardNote: 'Founder’s Merit Commendation & Security Hardware Token'
    },
    {
      place: '3RD PLACE',
      rankSymbol: '🥉',
      recognition: 'Bronze Sentinel Honors & Permanent Profile Badge',
      founderRewardNote: 'Founder’s Certificate of Cyber Excellence'
    }
  ]
};

export const LEADERBOARD_RANKINGS: LeaderboardUser[] = [
  {
    rank: 1,
    username: 'ApexSentinel',
    avatarSeed: 'apex',
    level: 5,
    levelTitle: 'Security Expert',
    seasonalXp: 3420,
    achievementsCount: 9,
    streakDays: 14,
    specialtyBadge: 'Kill-Chain Specialist'
  },
  {
    rank: 2,
    username: 'CyberNova',
    avatarSeed: 'nova',
    level: 5,
    levelTitle: 'Security Expert',
    seasonalXp: 3180,
    achievementsCount: 8,
    streakDays: 11,
    specialtyBadge: 'Phishing Hunter'
  },
  {
    rank: 3,
    username: 'DarkWolf',
    avatarSeed: 'wolf',
    level: 4,
    levelTitle: 'Cyber Defender',
    seasonalXp: 2890,
    achievementsCount: 7,
    streakDays: 9,
    specialtyBadge: 'SOC Analyst'
  },
  {
    rank: 4,
    username: 'ByteHunter',
    avatarSeed: 'byte',
    level: 4,
    levelTitle: 'Cyber Defender',
    seasonalXp: 2650,
    achievementsCount: 6,
    streakDays: 8,
    specialtyBadge: 'Malware Triage'
  },
  {
    rank: 5,
    username: 'QuantumShield',
    avatarSeed: 'quantum',
    level: 4,
    levelTitle: 'Cyber Defender',
    seasonalXp: 2480,
    achievementsCount: 6,
    streakDays: 6,
    specialtyBadge: 'Zero-Trust Initiate'
  },
  {
    rank: 6,
    username: 'CipherVanguard',
    avatarSeed: 'cipher',
    level: 3,
    levelTitle: 'Security Smart',
    seasonalXp: 2210,
    achievementsCount: 5,
    streakDays: 5,
    specialtyBadge: 'Entropy Master'
  },
  {
    rank: 7,
    username: 'PacketSentry',
    avatarSeed: 'packet',
    level: 3,
    levelTitle: 'Security Smart',
    seasonalXp: 1980,
    achievementsCount: 5,
    streakDays: 4,
    specialtyBadge: 'Network Sentry'
  },
  {
    rank: 8,
    username: 'EchoDefender',
    avatarSeed: 'echo',
    level: 3,
    levelTitle: 'Security Smart',
    seasonalXp: 1750,
    achievementsCount: 4,
    streakDays: 3,
    specialtyBadge: 'Digital Explorer'
  }
];
