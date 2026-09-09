export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'CHALLENGES' | 'STREAK' | 'THREATS' | 'DEFENSE';
  icon: string;
  xpReward: number;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  requirement: string;
}

export const ACHIEVEMENTS_DIRECTORY: AchievementBadge[] = [
  {
    id: 'first-defense',
    title: 'FIRST DEFENSE',
    description: 'Successfully complete your first cybersecurity challenge or quiz scenario.',
    category: 'CHALLENGES',
    icon: 'Shield',
    xpReward: 100,
    rarity: 'COMMON',
    requirement: 'Complete 1 challenge in Spot The Attack or Phishing Quiz'
  },
  {
    id: 'phishing-hunter',
    title: 'PHISHING HUNTER',
    description: 'Demonstrate sharp triage instincts by spotting 3 deceptive phishing messages correctly.',
    category: 'CHALLENGES',
    icon: 'Eye',
    xpReward: 250,
    rarity: 'RARE',
    requirement: 'Identify 3 phishing scenarios with 100% accuracy'
  },
  {
    id: 'threat-analyst',
    title: 'THREAT ANALYST',
    description: 'Explore and study 5 or more technical threat entries in the Cyber Threat Database.',
    category: 'THREATS',
    icon: 'Database',
    xpReward: 200,
    rarity: 'RARE',
    requirement: 'Study 5 complete threat dossiers'
  },
  {
    id: 'defender',
    title: 'DEFENDER',
    description: 'Complete the Prevention Center checklist and achieve a solid Security Readiness Score.',
    category: 'DEFENSE',
    icon: 'ShieldCheck',
    xpReward: 300,
    rarity: 'RARE',
    requirement: 'Attain 75%+ on the Cyber Readiness Profile'
  },
  {
    id: 'zero-trust-initiate',
    title: 'ZERO-TRUST INITIATE',
    description: 'Equip all 6 protective layers in the Cyber Armor simulator.',
    category: 'DEFENSE',
    icon: 'Lock',
    xpReward: 350,
    rarity: 'EPIC',
    requirement: 'Activate all 6 layers in Build Your Cyber Armor'
  },
  {
    id: 'consistent-defender',
    title: 'CONSISTENT DEFENDER',
    description: 'Maintain a 5-day active cybersecurity learning streak.',
    category: 'STREAK',
    icon: 'Flame',
    xpReward: 400,
    rarity: 'EPIC',
    requirement: 'Achieve a 5+ day genuine learning streak'
  },
  {
    id: 'escape-artist',
    title: 'ESCAPE ARTIST',
    description: 'Successfully solve all 3 levels of the Cyber Escape Room to secure the terminal.',
    category: 'CHALLENGES',
    icon: 'Trophy',
    xpReward: 450,
    rarity: 'EPIC',
    requirement: 'Solve Levels 1, 2, and 3 in Cyber Escape Room'
  },
  {
    id: 'time-defender',
    title: 'TIME DEFENDER',
    description: 'Find all 3 suspicious red flags in the 30-Second Security Challenge before time expires.',
    category: 'CHALLENGES',
    icon: 'Timer',
    xpReward: 300,
    rarity: 'RARE',
    requirement: 'Score 3/3 red flags in the 30-Second Test'
  },
  {
    id: 'master-of-defense',
    title: 'MASTER OF DEFENSE',
    description: 'Reach CyberShield Performance Level 5 (Security Expert).',
    category: 'DEFENSE',
    icon: 'Sparkles',
    xpReward: 1000,
    rarity: 'LEGENDARY',
    requirement: 'Accumulate 2,600+ XP across all defense modules'
  }
];
