export interface EscapeStage {
  levelNumber: number;
  title: string;
  brief: string;
  taskPrompt: string;
  options: {
    id: string;
    text: string;
    subtext?: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const CYBER_ESCAPE_STAGES: EscapeStage[] = [
  {
    levelNumber: 1,
    title: 'INCOMING TRANSMISSION TRIAGE',
    brief: 'Intercepted communications detected on the internal channel. One transmission contains a weaponized phishing lure.',
    taskPrompt: 'Select the deceptive phishing communication to isolate and neutralize it:',
    options: [
      {
        id: 'esc-1a',
        text: 'From: hr@internal-corp.com — "Q4 All-Hands meeting scheduled for Thursday 2 PM. Zoom link on intranet calendar."',
        subtext: 'Internal corporate domain, standard meeting notification, no urgent credential demands.',
        isCorrect: false,
        feedback: 'Incorrect. This is an authentic internal corporate announcement.'
      },
      {
        id: 'esc-1b',
        text: 'From: security@it-service-corp-passwords.xyz — "FINAL WARNING: Your VPN access will be revoked in 1 hour. Confirm password here."',
        subtext: 'Lookalike domain (.xyz), aggressive 1-hour panic deadline, direct password harvesting link.',
        isCorrect: true,
        feedback: 'EXCELLENT! Phishing payload neutralized. Domain mismatch and artificial urgency identified.'
      },
      {
        id: 'esc-1c',
        text: 'From: notifications@github.com — "Your pull request #42 was merged into main branch by team lead."',
        subtext: 'Standard verified developer notification.',
        isCorrect: false,
        feedback: 'Incorrect. This is a legitimate notification from GitHub.'
      }
    ]
  },
  {
    levelNumber: 2,
    title: 'MASTER KEY ENTROPY PUZZLE',
    brief: 'To reinforce firewall authentication, select the cryptographic credential with the highest brute-force resistance.',
    taskPrompt: 'Which credential structure provides maximum cryptographic entropy against automated dictionary attacks?',
    options: [
      {
        id: 'esc-2a',
        text: 'P@ssw0rd2026!',
        subtext: '12 characters, follows standard dictionary substitution pattern (a -> @, o -> 0).',
        isCorrect: false,
        feedback: 'Cracked in seconds! Automated cracking engines test leetspeak substitutions first.'
      },
      {
        id: 'esc-2b',
        text: 'fluffy-cosmic-lantern-breeze-48',
        subtext: '31 characters, 5 random dictionary words combined with high entropy.',
        isCorrect: true,
        feedback: 'SYSTEM HARDENED! Passphrases over 25+ characters require trillions of years to brute-force with modern quantum supercomputers.'
      },
      {
        id: 'esc-2c',
        text: 'AlexSmith1998#',
        subtext: 'First name + Last name + Birth year.',
        isCorrect: false,
        feedback: 'Cracked via OSINT! Name and birth year can be scraped from social media in seconds.'
      }
    ]
  },
  {
    levelNumber: 3,
    title: 'DNS ROOT SPOOFING ISOLATION',
    brief: 'An attacker is attempting to redirect secure browser traffic to a typosquatted harvesting server.',
    taskPrompt: 'Identify the malicious lookalike URL attempting to spoof the official banking portal:',
    options: [
      {
        id: 'esc-3a',
        text: 'https://chase.com/personal/banking/login',
        subtext: 'Legitimate chase.com root domain over HTTPS.',
        isCorrect: false,
        feedback: 'Incorrect. This is the genuine chase.com portal.'
      },
      {
        id: 'esc-3b',
        text: 'https://chase.com.security-account-portal.top/login',
        subtext: 'Subdomain spoofing: The real destination is `security-account-portal.top`.',
        isCorrect: true,
        feedback: 'PERFECT CATCH! The attacker prepended "chase.com." as a subdomain, but the root domain is malicious `.top`.'
      },
      {
        id: 'esc-3c',
        text: 'https://secure.chase.com/auth/dashboard',
        subtext: 'Legitimate secure subdomain belonging to chase.com.',
        isCorrect: false,
        feedback: 'Incorrect. This is a verified authentic Chase banking endpoint.'
      }
    ]
  }
];
