export interface JourneyLevel {
  id?: string;
  levelNumber: number;
  levelTitle: string;
  badgeName: string;
  badgeIcon: string;
  color: 'slate' | 'cyan' | 'blue' | 'purple' | 'emerald';
  requiredXp: number;
  description: string;
  skillsUnlocked: string[];
  challenges: {
    id: string;
    title: string;
    xp: number;
    question: string;
    options: {
      text: string;
      isCorrect: boolean;
      rationale: string;
    }[];
  }[];
}

export const SECURITY_JOURNEY_LEVELS: JourneyLevel[] = [
  {
    levelNumber: 1,
    levelTitle: 'DIGITAL BEGINNER',
    badgeName: 'Internet Explorer Shield',
    badgeIcon: 'Shield',
    color: 'slate',
    requiredXp: 0,
    description: 'Understanding the fundamentals of online personal safety and password hygiene.',
    skillsUnlocked: ['Password Hygiene', 'Basic Browsing Awareness'],
    challenges: [
      {
        id: 'c1-1',
        title: 'Strong Password Strategy',
        xp: 50,
        question: 'Which of the following is the most secure password approach?',
        options: [
          {
            text: 'A complex 8-character string like "P@ss123!" reused on 5 websites.',
            isCorrect: false,
            rationale: 'Reusing any password across multiple sites creates a massive credential stuffing vulnerability.'
          },
          {
            text: 'A 4-word unique passphrase like "velvet-orbit-galaxy-chimney" managed by a password manager.',
            isCorrect: true,
            rationale: 'Long, multi-word passphrases possess massive cryptographic entropy and are immune to brute-force dictionaries.'
          },
          {
            text: 'Your childhood pet’s name plus your birth year.',
            isCorrect: false,
            rationale: 'Easily guessed through basic social media profiling (OSINT).'
          }
        ]
      },
      {
        id: 'c1-2',
        title: 'Public Wi-Fi Hygiene',
        xp: 50,
        question: 'You connect to free Wi-Fi at an airport. What is the safest behavior?',
        options: [
          {
            text: 'Log into your bank account and check balances in incognito mode.',
            isCorrect: false,
            rationale: 'Incognito mode does not encrypt Wi-Fi traffic against local network sniffers.'
          },
          {
            text: 'Enable a trusted VPN or use your cellular mobile hotspot for sensitive transactions.',
            isCorrect: true,
            rationale: 'A VPN creates an encrypted tunnel that shields all data in transit from unencrypted local access points.'
          },
          {
            text: 'Accept any SSL certificate warning popups to get internet quickly.',
            isCorrect: false,
            rationale: 'Certificate warnings indicate a potential Man-in-the-Middle (MitM) attack.'
          }
        ]
      }
    ]
  },
  {
    id: 'level-2',
    levelNumber: 2,
    levelTitle: 'THREAT AWARE',
    badgeName: 'Phishing Sentinel',
    badgeIcon: 'Eye',
    color: 'cyan',
    requiredXp: 100,
    description: 'Recognizing deceptive lures, urgency coercion, and unverified link destinations.',
    skillsUnlocked: ['Phishing Triage', 'URL Domain Parsing'],
    challenges: [
      {
        id: 'c2-1',
        title: 'Spotting URL Deception',
        xp: 75,
        question: 'You receive a text with this link: "https://apple.com.manage-id-recovery.xyz/login". Where will this link take you?',
        options: [
          {
            text: 'To Apple’s official security portal because it starts with "apple.com".',
            isCorrect: false,
            rationale: 'The word "apple.com" is merely a sub-domain. The real root domain at the end is "manage-id-recovery.xyz".'
          },
          {
            text: 'To an attacker-controlled website on the domain "manage-id-recovery.xyz".',
            isCorrect: true,
            rationale: 'Browsers resolve the root domain directly before the TLD (.xyz). This is a subdomain spoofing trick.'
          },
          {
            text: 'To your iCloud backup storage.',
            isCorrect: false,
            rationale: 'Official Apple services reside exclusively on apple.com or icloud.com.'
          }
        ]
      },
      {
        id: 'c2-2',
        title: 'Urgency Psychology',
        xp: 75,
        question: 'Why do scammers constantly say "Your account will be suspended in 2 hours"?',
        options: [
          {
            text: 'Because automated banking servers have strict 2-hour software timers.',
            isCorrect: false,
            rationale: 'Banks provide ample warning notices and never threaten sudden 2-hour closures via random SMS.'
          },
          {
            text: 'To trigger adrenaline and panic, rushing you into bypassing rational inspection.',
            isCorrect: true,
            rationale: 'Psychological coercion forces victims to act out of fear before they can verify the sender.'
          },
          {
            text: 'To comply with federal telecommunication regulations.',
            isCorrect: false,
            rationale: 'Fabricated regulations are another common scam trope.'
          }
        ]
      }
    ]
  },
  {
    id: 'level-3',
    levelNumber: 3,
    levelTitle: 'SECURITY SMART',
    badgeName: 'MFA Guardian',
    badgeIcon: 'Lock',
    color: 'blue',
    requiredXp: 250,
    description: 'Mastering multi-factor authentication, device encryption, and credential defense.',
    skillsUnlocked: ['MFA Hardening', 'Device Encryption', 'App Permissions'],
    challenges: [
      {
        id: 'c3-1',
        title: 'Choosing Strongest MFA',
        xp: 100,
        question: 'Rank the following Multi-Factor Authentication methods from most secure to least secure:',
        options: [
          {
            text: '1. Hardware Key (FIDO2/YubiKey) ➔ 2. Authenticator App (TOTP) ➔ 3. SMS Text Message',
            isCorrect: true,
            rationale: 'Hardware keys are phishing-resistant; TOTP apps prevent SIM swapping; SMS is vulnerable to SIM-swap interception.'
          },
          {
            text: '1. SMS Text Message ➔ 2. Email Verification ➔ 3. Hardware Key',
            isCorrect: false,
            rationale: 'SMS text messages can be intercepted via carrier SIM-swapping attacks.'
          },
          {
            text: '1. Security Questions ➔ 2. Mother’s Maiden Name ➔ 3. SMS',
            isCorrect: false,
            rationale: 'Security questions are static and easily researched online.'
          }
        ]
      },
      {
        id: 'c3-2',
        title: 'Software Patch Management',
        xp: 100,
        question: 'Why should you install operating system and browser security updates immediately?',
        options: [
          {
            text: 'To get new emoji sets and wallpapers.',
            isCorrect: false,
            rationale: 'While features are added, security fixes are the urgent driver.'
          },
          {
            text: 'Updates patch known "zero-day" and N-day vulnerabilities that attackers actively automate exploits for.',
            isCorrect: true,
            rationale: 'Once a patch is published, attackers reverse-engineer it to exploit unpatched systems immediately.'
          },
          {
            text: 'Updates reset all your stored passwords.',
            isCorrect: false,
            rationale: 'Updates preserve your credentials.'
          }
        ]
      }
    ]
  },
  {
    id: 'level-4',
    levelNumber: 4,
    levelTitle: 'CYBER DEFENDER',
    badgeName: 'Incident Commander',
    badgeIcon: 'ShieldCheck',
    color: 'purple',
    requiredXp: 450,
    description: 'Executing rapid incident response, containment protocols, and zero-trust verification.',
    skillsUnlocked: ['Incident Response Protocol', 'Lateral Movement Defense'],
    challenges: [
      {
        id: 'c4-1',
        title: 'Compromised Password Response',
        xp: 125,
        question: 'You realize you entered your password on a phishing page 5 minutes ago. What is your immediate priority?',
        options: [
          {
            text: 'Wait for your monthly bank statement to see if any charges appear.',
            isCorrect: false,
            rationale: 'Waiting gives attackers days to access personal data and drain funds.'
          },
          {
            text: 'From a separate clean device, change your password immediately, revoke all active sessions, and check for rogue MFA devices.',
            isCorrect: true,
            rationale: 'Immediately severing existing sessions and changing master credentials locks the attacker out.'
          },
          {
            text: 'Email the scammer asking them to delete your information.',
            isCorrect: false,
            rationale: 'Criminals will simply ignore the request.'
          }
        ]
      },
      {
        id: 'c4-2',
        title: 'Social Engineering Verification',
        xp: 125,
        question: 'A caller claiming to be "Campus IT" asks you to read back the 6-digit code sent to your phone. What should you do?',
        options: [
          {
            text: 'Read the code out loud so they can unlock your account.',
            isCorrect: false,
            rationale: 'That code is an OTP for logging into your account. The caller is triggering a password reset on your behalf.'
          },
          {
            text: 'Hang up immediately. Legitimate IT staff and companies will NEVER ask for one-time verification codes.',
            isCorrect: true,
            rationale: 'OTP codes are secret keys meant exclusively for you to enter into authentic prompts, never to be spoken.'
          },
          {
            text: 'Give them the first 3 digits only.',
            isCorrect: false,
            rationale: 'Never disclose authentication codes.'
          }
        ]
      }
    ]
  },
  {
    id: 'level-5',
    levelNumber: 5,
    levelTitle: 'SECURITY EXPERT',
    badgeName: 'CyberShield Elite Master',
    badgeIcon: 'Sparkles',
    color: 'emerald',
    requiredXp: 700,
    description: 'Championing digital defense, mentoring peers, and practicing zero-trust security.',
    skillsUnlocked: ['Zero-Trust Architecture', 'Security Advocacy', 'Threat Modeling'],
    challenges: [
      {
        id: 'c5-1',
        title: 'Zero-Trust Core Philosophy',
        xp: 150,
        question: 'What is the foundational principle of "Zero-Trust Architecture"?',
        options: [
          {
            text: '"Trust internal network users completely, but block external traffic."',
            isCorrect: false,
            rationale: 'Traditional perimeter models failed because attackers move laterally once inside.'
          },
          {
            text: '"Never trust, always verify. Continuously authenticate and validate every access request regardless of origin."',
            isCorrect: true,
            rationale: 'Zero Trust assumes breach and verifies identity, device health, and context at every single step.'
          },
          {
            text: '"Never use passwords at all."',
            isCorrect: false,
            rationale: 'Passkeys and MFA are components of Zero Trust, but verification is the core philosophy.'
          }
        ]
      }
    ]
  }
];
