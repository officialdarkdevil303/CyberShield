export interface CyberMirrorQuestion {
  id: string;
  category: 'ACCOUNT' | 'PHISHING' | 'PRIVACY' | 'DEVICE';
  label: string;
  question: string;
  options: {
    text: string;
    points: number; // 0 = high risk, 10 = low risk
    attackerInsight: string;
  }[];
}

export interface ExposureDimension {
  category: 'ACCOUNT SECURITY' | 'PHISHING AWARENESS' | 'PRIVACY HABITS' | 'DEVICE SECURITY';
  score: number; // 0 to 100
  riskLevel: 'LOW EXPOSURE' | 'MODERATE EXPOSURE' | 'HIGH EXPOSURE';
  attackerPerspective: string;
  defenseAction: string;
}

export const CYBER_MIRROR_QUESTIONS: CyberMirrorQuestion[] = [
  {
    id: 'cm-1',
    category: 'ACCOUNT',
    label: 'Password Reuse',
    question: 'Do you reuse the same password or variations of it across multiple accounts?',
    options: [
      {
        text: 'Never. Every service has a unique, generated passphrase stored in a password manager.',
        points: 10,
        attackerInsight: 'Credential dumps are useless against this target because breach data cannot be credential-stuffed elsewhere.'
      },
      {
        text: 'I have 2-3 standard passwords that I alternate depending on how important the website is.',
        points: 4,
        attackerInsight: 'If I compromise an obscure forum or gaming site they signed up for 3 years ago, I can easily brute-force their primary accounts.'
      },
      {
        text: 'Yes, I use the exact same master password for almost everything so I don\'t forget it.',
        points: 0,
        attackerInsight: 'One single data breach anywhere hands me the master keys to their banking, email, cloud storage, and social identity.'
      }
    ]
  },
  {
    id: 'cm-2',
    category: 'ACCOUNT',
    label: 'Multi-Factor Authentication',
    question: 'Do you enforce Multi-Factor Authentication (MFA/2FA) on your critical accounts?',
    options: [
      {
        text: 'Yes, using Authenticator Apps (TOTP) or Hardware Keys (YubiKey) on all supported accounts.',
        points: 10,
        attackerInsight: 'Even if I steal their password via phishing, automated bots cannot bypass the hardware or rotating TOTP tokens.'
      },
      {
        text: 'Only when required by my bank, using SMS verification text codes.',
        points: 5,
        attackerInsight: 'SMS 2FA can be intercepted via SIM swapping or real-time reverse proxy phishing pages.'
      },
      {
        text: 'No, I find 2FA prompts annoying and disable them whenever possible.',
        points: 0,
        attackerInsight: 'Trivial single-factor account takeover. All I need is one successful password guess or credential leak.'
      }
    ]
  },
  {
    id: 'cm-3',
    category: 'PHISHING',
    label: 'Link Clicking Habits',
    question: 'When receiving an urgent email/SMS claiming your account will be suspended:',
    options: [
      {
        text: 'I never click links in unexpected messages. I independently open the official website in a separate tab.',
        points: 10,
        attackerInsight: 'Immune to spoofed urgency. Phishing campaigns targeting this user will register zero clicks.'
      },
      {
        text: 'I inspect the sender address and link preview before clicking.',
        points: 6,
        attackerInsight: 'Vulnerable to sophisticated lookalike domains (e.g. `paypa1-support.com`) or subdomains that mimic genuine URLs.'
      },
      {
        text: 'I click immediately to resolve the issue before my account gets locked.',
        points: 0,
        attackerInsight: 'High-conversion target. Urgency panic triggers bypass their critical judgment every time.'
      }
    ]
  },
  {
    id: 'cm-4',
    category: 'PRIVACY',
    label: 'Public Wi-Fi & Shared Networks',
    question: 'How do you handle public Wi-Fi at airports, cafes, and hotels?',
    options: [
      {
        text: 'I always enable a trusted encrypted VPN or use my personal phone hotspot.',
        points: 10,
        attackerInsight: 'All traffic in transit is wrapped in AES-256 encrypted tunnels. Local Wi-Fi sniffing and ARP poisoning yield only noise.'
      },
      {
        text: 'I connect to public Wi-Fi but only visit websites that have HTTPS (padlock icon).',
        points: 5,
        attackerInsight: 'I can still observe unencrypted DNS queries and potentially launch SSL stripping or captive portal credential traps.'
      },
      {
        text: 'I connect to any open, free Wi-Fi network and log into my accounts freely.',
        points: 0,
        attackerInsight: 'Easy victim for "Evil Twin" fake rogue access points set up to capture credentials and session cookies.'
      }
    ]
  },
  {
    id: 'cm-5',
    category: 'DEVICE',
    label: 'Software & Device Updates',
    question: 'How quickly do you install operating system and browser security updates?',
    options: [
      {
        text: 'Automatic updates are turned ON; I restart and apply patches within 24 hours.',
        points: 10,
        attackerInsight: 'Known zero-days and 1-day public exploits are neutralized before I can weaponize them against their device.'
      },
      {
        text: 'I delay updates for a few weeks until my laptop forces me to restart.',
        points: 5,
        attackerInsight: 'A 2-4 week window of exposure gives me ample time to exploit published N-day browser and OS vulnerabilities.'
      },
      {
        text: 'I postpone updates indefinitely or turned off auto-updates.',
        points: 0,
        attackerInsight: 'Their device runs unpatched software with dozens of publicly documented remote code execution flaws.'
      }
    ]
  },
  {
    id: 'cm-6',
    category: 'PRIVACY',
    label: 'Social Footprint & Public Oversharing',
    question: 'What details do you share on public social media (birth date, pet names, location, employer)?',
    options: [
      {
        text: 'My profiles are private; I never post real birth dates, travel plans, or security question answers.',
        points: 10,
        attackerInsight: 'OSINT reconnaissance reveals almost nothing. No ammunition for spear-phishing or password reset security questions.'
      },
      {
        text: 'I have public profiles with basic details (job title, city, college), but no financial or sensitive data.',
        points: 5,
        attackerInsight: 'Sufficient reconnaissance data to craft customized spear-phishing lures referencing their colleagues and university.'
      },
      {
        text: 'I share daily updates, boarding passes, birthday celebrations, and family pet photos publicly.',
        points: 0,
        attackerInsight: 'Goldmine for social engineering. I know their mother’s name, pet names, birthdate, and upcoming vacation dates.'
      }
    ]
  }
];
