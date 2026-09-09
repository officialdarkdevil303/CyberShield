export interface ConstellationNode {
  id: string;
  name: string;
  category: string;
  x: number; // percentage coordinate 0 to 100
  y: number; // percentage coordinate 0 to 100
  color: 'cyan' | 'purple' | 'emerald' | 'amber';
  shortLesson: string;
  layerRole: string;
  connections: string[]; // IDs of connected nodes
}

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 'passwords',
    name: 'PASSWORD LAYER',
    category: 'Identity & Authentication',
    x: 20,
    y: 30,
    color: 'cyan',
    shortLesson: 'Long, unique passphrases stored in an encrypted vault ensure that a breach on one service never cascades into total account takeover.',
    layerRole: 'Foundational credential entropy barrier.',
    connections: ['mfa', 'privacy']
  },
  {
    id: 'mfa',
    name: 'MFA SHIELD',
    category: 'Secondary Verification',
    x: 45,
    y: 20,
    color: 'emerald',
    shortLesson: 'Hardware FIDO2 keys and TOTP authenticator tokens block 99% of automated credential stuffing attacks even if your password leaks.',
    layerRole: 'Cryptographic second-factor defense.',
    connections: ['passwords', 'device', 'phishing']
  },
  {
    id: 'phishing',
    name: 'PHISHING SENTINEL',
    category: 'Human Layer Defense',
    x: 75,
    y: 25,
    color: 'amber',
    shortLesson: 'Healthy skepticism and URL domain inspection stop deceptive urgency lures before credentials can be harvested.',
    layerRole: 'Cognitive perimeter triage.',
    connections: ['mfa', 'network']
  },
  {
    id: 'device',
    name: 'DEVICE HARDENING',
    category: 'Endpoint Security',
    x: 35,
    y: 65,
    color: 'purple',
    shortLesson: 'Full-disk encryption (BitLocker/FileVault), screen lock timers, and standard user privileges isolate local processes.',
    layerRole: 'Physical and operating system containment.',
    connections: ['mfa', 'updates', 'backups']
  },
  {
    id: 'updates',
    name: 'PATCH RESILIENCE',
    category: 'Vulnerability Management',
    x: 60,
    y: 75,
    color: 'cyan',
    shortLesson: 'Immediate installation of operating system and browser updates neutralizes known zero-day memory corruption exploits.',
    layerRole: 'Dynamic software defense against N-day exploits.',
    connections: ['device', 'backups', 'network']
  },
  {
    id: 'network',
    name: 'NETWORK PRIVACY',
    category: 'Transit Security',
    x: 80,
    y: 60,
    color: 'emerald',
    shortLesson: 'Encrypted DNS (DoH/DoT) and trusted VPN tunnels prevent local Wi-Fi eavesdropping, sniffing, and ARP poisoning.',
    layerRole: 'In-transit packet encryption.',
    connections: ['phishing', 'updates']
  },
  {
    id: 'backups',
    name: 'IMMUTABLE BACKUPS',
    category: 'Disaster Recovery',
    x: 20,
    y: 80,
    color: 'amber',
    shortLesson: 'Air-gapped 3-2-1 offline backup snapshots guarantee rapid zero-ransom recovery from destructive malware or hardware failure.',
    layerRole: 'Final fallback continuity fortress.',
    connections: ['device', 'updates']
  },
  {
    id: 'privacy',
    name: 'DIGITAL PRIVACY',
    category: 'OSINT Footprint',
    x: 10,
    y: 50,
    color: 'purple',
    shortLesson: 'Minimizing public personal disclosures deprives social engineers of the reconnaissance needed to craft spear-phishing lures.',
    layerRole: 'Reconnaissance surface reduction.',
    connections: ['passwords', 'device']
  }
];
