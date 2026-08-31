export interface TimelineMilestone {
  id: string;
  era: string;
  year: string;
  title: string;
  threatEvolution: string;
  defenseEvolution: string;
  iconName: string;
}

export const EVOLUTION_TIMELINE: TimelineMilestone[] = [
  {
    id: 'era-1',
    era: 'THE DAWN',
    year: '1988 - 1999',
    title: 'Early Worms & Floppy Disk Viruses',
    threatEvolution: 'First internet worms (Morris Worm) and boot-sector viruses transmitted via physical floppy disks and early Telnet networks.',
    defenseEvolution: 'Birth of basic signature-based antivirus scanners, packet-filtering firewalls, and early perimeter boundaries.',
    iconName: 'Disc'
  },
  {
    id: 'era-2',
    era: 'THE WEB BOOM',
    year: '2000 - 2009',
    title: 'Mass Email Worms & Web Attacks',
    threatEvolution: 'ILOVEYOU, SQL Slammer, and the emergence of web vulnerabilities (XSS, SQL Injection) targeting newly launched commercial websites.',
    defenseEvolution: 'Stateful inspection firewalls, SSL/TLS browser encryption certificates (HTTPS), and W3C web security standards.',
    iconName: 'Globe'
  },
  {
    id: 'era-3',
    era: 'THE MOBILE & APT ERA',
    year: '2010 - 2017',
    title: 'Nation-State Threats & Mass Ransomware',
    threatEvolution: 'Stuxnet, targeted Advanced Persistent Threats (APTs), credential breaches, and the explosion of WannaCry ransomware.',
    defenseEvolution: 'Endpoint Detection and Response (EDR), Multi-Factor Authentication (MFA), sandboxing, and SOC behavioral analytics.',
    iconName: 'Smartphone'
  },
  {
    id: 'era-4',
    era: 'THE CLOUD EXPANSION',
    year: '2018 - 2023',
    title: 'Supply Chain & Cloud Infrastructure Breaches',
    threatEvolution: 'SolarWinds supply-chain compromises, misconfigured AWS/Azure cloud storage buckets, and automated credential stuffing botnets.',
    defenseEvolution: 'Zero-Trust Architecture ("Never Trust, Always Verify"), Cloud Security Posture Management (CSPM), and FIDO2 Passkeys.',
    iconName: 'Cloud'
  },
  {
    id: 'era-5',
    era: 'THE AI FRONTIER',
    year: '2024 - 2026+',
    title: 'AI-Generated Phishing & Automated Defense',
    threatEvolution: 'Hyper-personalized deepfake audio cloning, AI-generated polymorphic phishing scripts, and sub-second automated vulnerability discovery.',
    defenseEvolution: 'AI-driven heuristic anomaly detection, real-time cryptographic provenance, and automated self-healing defensive perimeters.',
    iconName: 'Cpu'
  }
];
