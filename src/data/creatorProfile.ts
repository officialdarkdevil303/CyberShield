// ============================================================================
// CYBERSHIELD CREATOR PROFILE CONFIGURATION
// Dark Devil — Founder of CyberShield
// ============================================================================

export interface CreatorProfile {
  name: string;
  role: string;
  avatarUrl?: string;
  headline: string;
  bio: string;
  focusAreas: string[];
  interests: string[];
  socialLinks: {
    platform: string;
    url: string;
    icon: 'github' | 'linkedin' | 'email' | 'twitter' | 'portfolio';
  }[];
  storyTimeline: {
    phase: string;
    title: string;
    description: string;
    icon: string;
  }[];
  missionPillars: {
    id: string;
    title: string;
    tagline: string;
    description: string;
    color: 'cyan' | 'purple' | 'emerald';
  }[];
}

export const CREATOR_PROFILE: CreatorProfile = {
  // Creator Name
  name: 'Dark Devil',
  
  // Creator Role & Title
  role: 'Founder of CyberShield',
  
  // Profile Picture
  avatarUrl: '/dark-devil.jpg',
  
  headline: 'Hack The World • Stay Anonymous • Defend The Digital Frontier',
  
  bio: 'As the founder of CyberShield, I created this platform to bridge the critical divide between complex cybersecurity research and everyday digital defense. In a landscape dominated by rapid phishing campaigns, ransomware extortion, and deceptive social engineering, awareness is our ultimate perimeter. CyberShield empowers students, professionals, and digital citizens with interactive intelligence, real-time telemetry, and actionable defense tools to stay vigilant, resilient, and always one step ahead.',
  
  focusAreas: [
    'Offensive & Defensive Security',
    'Heuristic Threat Detection',
    'Spear-Phishing Analysis',
    'Zero-Trust Architecture',
    'Security Engineering'
  ],
  
  interests: [
    'Kali Linux & Red Teaming',
    'Blue Team Defense & SOC',
    'Real-Time Telemetry Systems',
    'Open-Source Intelligence (OSINT)',
    'Reverse Engineering'
  ],
  
  socialLinks: [
    {
      platform: 'GitHub',
      url: 'https://github.com/officialdarkdevil303',
      icon: 'github'
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/dark-devil-80aba142b',
      icon: 'linkedin'
    },
    {
      platform: 'Email',
      url: 'mailto:officialdarkdevil303@gmail.com',
      icon: 'email'
    }
  ],
  
  storyTimeline: [
    {
      phase: '01',
      title: 'Curiosity & The Terminal',
      description: 'Fascinated by network protocols, packet routing, and how slight oversights in software or human behavior create exploitable vulnerabilities.',
      icon: 'Sparkles'
    },
    {
      phase: '02',
      title: 'Ethical Hacking & Deep Research',
      description: 'Mastering penetration testing, red teaming methodology, and defensive countermeasure deployment in isolated security sandboxes.',
      icon: 'BookOpen'
    },
    {
      phase: '03',
      title: 'Understanding Threat Landscapes',
      description: 'Realizing that 90%+ of cyber incidents begin with preventable human vectors: phishing emails, deceptive URLs, and default credential leaks.',
      icon: 'ShieldAlert'
    },
    {
      phase: '04',
      title: 'Building CyberShield',
      description: 'Engineering CyberShield as a comprehensive, visual, interactive platform combining real-time global telemetry with hands-on defense tools.',
      icon: 'Code'
    },
    {
      phase: '05',
      title: 'Empowering Defenders Worldwide',
      description: 'Delivering zero-trust knowledge, URL scanners, and crisis simulations to build resilient digital habits for students and researchers.',
      icon: 'HeartHandshake'
    }
  ],
  
  missionPillars: [
    {
      id: 'educate',
      title: 'EDUCATE',
      tagline: 'Understand how cyber threats work.',
      description: 'Break down complex attack lifecycles into visual, engaging concepts that anyone can grasp in minutes.',
      color: 'cyan'
    },
    {
      id: 'analyze',
      title: 'ANALYZE',
      tagline: 'Identify suspicious links & messages.',
      description: 'Provide instant, transparent heuristic tools to inspect questionable URLs and emails before clicking.',
      color: 'purple'
    },
    {
      id: 'protect',
      title: 'PROTECT',
      tagline: 'Build safer digital habits.',
      description: 'Equip users with practical, actionable defense habits that protect personal data, credentials, and devices.',
      color: 'emerald'
    }
  ]
};
