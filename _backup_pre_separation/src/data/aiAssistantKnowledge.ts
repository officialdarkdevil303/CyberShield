export interface AssistantContextAction {
  label: string;
  actionType: 'NAVIGATE' | 'SIMULATOR' | 'THREAT' | 'CHALLENGE';
  targetHref: string;
  description: string;
}

export interface AssistantResponse {
  title: string;
  summary: string;
  keyPoints: string[];
  recommendedActions: AssistantContextAction[];
}

export const ASSISTANT_KNOWLEDGE_BASE: { keywords: string[]; data: AssistantResponse }[] = [
  {
    keywords: ['phishing', 'fake email', 'fraud text', 'smishing', 'quishing', 'suspicious email'],
    data: {
      title: 'Deceptive Phishing Lures',
      summary: 'Phishing is a social engineering attack where adversaries craft deceptive emails, SMS messages, or QR codes pretending to be trusted organizations (banks, colleges, SaaS providers) to harvest user passwords or credit card numbers.',
      keyPoints: [
        'Inspect the domain name strictly after the @ symbol (e.g. `security@chase.com` vs `support@chase-auth-service.xyz`).',
        'Beware of artificial panic triggers ("Your account will be terminated in 2 hours").',
        'Hardware WebAuthn / FIDO2 security keys cannot be phished by cloned websites.'
      ],
      recommendedActions: [
        { label: 'Try Phishing Game', actionType: 'CHALLENGE', targetHref: '#spot-the-attack', description: 'Test your instincts on real-world email & SMS scenarios.' },
        { label: 'Scan a Suspicious Link', actionType: 'NAVIGATE', targetHref: '#threat-analyzer', description: 'Evaluate a URL using CyberShield heuristic scanner.' },
        { label: 'Study Phishing Dossier', actionType: 'THREAT', targetHref: '#threat-database', description: 'Deep-dive into technical entry vectors and mitigations.' }
      ]
    }
  },
  {
    keywords: ['ransomware', 'encrypted files', 'crypto ransom', 'bitcoin extortion', 'locked files'],
    data: {
      title: 'Ransomware Extortion & Encryption Chains',
      summary: 'Ransomware is malicious software that covertly encrypts business-critical files and drives using high-grade algorithms (AES-256 / RSA-4096), demanding cryptocurrency payment for decryption keys.',
      keyPoints: [
        'Initial access typically happens via weaponized email attachments, exposed RDP ports, or unpatched VPN appliances.',
        'Never pay the ransom; payment finances cybercriminal groups and fails to guarantee decryption.',
        'Air-gapped 3-2-1 immutable offline backups provide 100% recovery without paying extortion.'
      ],
      recommendedActions: [
        { label: 'Start Ransomware Simulator', actionType: 'SIMULATOR', targetHref: '#attack-simulator', description: 'Safely observe the 5-stage ransomware kill-chain.' },
        { label: 'View Emergency Runbook', actionType: 'NAVIGATE', targetHref: '#emergency-response', description: 'What to do immediately if ransomware strikes.' }
      ]
    }
  },
  {
    keywords: ['brute-force', 'brute force', 'password attack', 'credential stuffing', 'dictionary attack', 'crack password'],
    data: {
      title: 'Brute-Force & Credential Stuffing Attacks',
      summary: 'Brute-force attacks use automated cracking tools to systematically test millions of possible password combinations or billions of leaked credentials from third-party data breaches.',
      keyPoints: [
        'Length beats complexity: A 4-word passphrase has vastly more entropy than a short 8-char complex password.',
        'Never reuse passwords across multiple platforms; a single breach exposes all accounts.',
        'Multi-Factor Authentication (MFA) neutralizes brute force even if the password matches.'
      ],
      recommendedActions: [
        { label: 'Try Password Entropy Puzzle', actionType: 'CHALLENGE', targetHref: '#cyber-escape', description: 'Escape room challenge testing cryptographic strength.' },
        { label: 'Audit Your Password Habits', actionType: 'NAVIGATE', targetHref: '#cyber-mirror', description: 'See what an adversary notices about your password hygiene.' }
      ]
    }
  },
  {
    keywords: ['suspicious link', 'check link', 'url scan', 'malicious url', 'typosquatting', 'fake website'],
    data: {
      title: 'Identifying & Inspecting Suspicious Links',
      summary: 'Malicious links exploit lookalike domain spellings (typosquatting), deceptive subdomains, and temporary top-level domains (.xyz, .top) to direct users to harvesting portals.',
      keyPoints: [
        'Look at the root domain directly preceding the final slash (e.g. `paypal.com.account-verify.xyz` goes to `account-verify.xyz`, not PayPal).',
        'Check whether the protocol uses unencrypted HTTP instead of HTTPS.',
        'Do not click shortened URLs (bit.ly, tinyurl) in unsolicited messages without expanding them first.'
      ],
      recommendedActions: [
        { label: 'Open Threat Analyzer', actionType: 'NAVIGATE', targetHref: '#threat-analyzer', description: 'Scan any URL with the CyberShield heuristic analyzer.' },
        { label: 'Beat 30-Second Threat Test', actionType: 'CHALLENGE', targetHref: '#security-test-30s', description: 'Find suspicious link red flags against a live clock.' }
      ]
    }
  },
  {
    keywords: ['social engineering', 'vishing', 'pretexting', 'impersonation', 'otp scam', 'fake support'],
    data: {
      title: 'Social Engineering & Psychological Manipulation',
      summary: 'Social engineering exploits human emotions—fear, authority, greed, or helpfulness—to trick people into handing over confidential passwords, OTPs, or authorizing unauthorized wire transfers.',
      keyPoints: [
        'Real tech support (Microsoft, Apple, Google) will never cold-call you about viruses.',
        'One-Time Passwords (OTPs) are meant exclusively for you; never speak or text an OTP to anyone.',
        'Always verify unusual wire transfer requests via a known secondary phone number.'
      ],
      recommendedActions: [
        { label: 'Explore Red Flag Wall', actionType: 'NAVIGATE', targetHref: '#red-flags', description: 'Decode the psychological manipulation tricks behind urgent messages.' },
        { label: 'Study Verification Runbooks', actionType: 'NAVIGATE', targetHref: '#trust-verify', description: 'Learn how to verify bank, college, and job requests safely.' }
      ]
    }
  },
  {
    keywords: ['protect account', 'account security', 'mfa', '2fa', 'security tips', 'harden security'],
    data: {
      title: 'Comprehensive Account Protection Guide',
      summary: 'Hardening personal and corporate accounts requires layered defense: unique master passphrases, app-based or hardware Multi-Factor Authentication, and regular session audits.',
      keyPoints: [
        'Turn on Multi-Factor Authentication on your primary email first, as email resets all other passwords.',
        'Store your passphrases in an encrypted password manager (Bitwarden, 1Password).',
        'Regularly review connected third-party OAuth apps and active session locations.'
      ],
      recommendedActions: [
        { label: 'Build Your Cyber Armor', actionType: 'CHALLENGE', targetHref: '#cyber-armor', description: 'Equip all 6 protective defense layers.' },
        { label: 'Take Cyber Readiness Audit', actionType: 'NAVIGATE', targetHref: '#cyber-readiness', description: 'Audit your 6-dimension security profile.' }
      ]
    }
  },
  {
    keywords: ['zero-day', 'zero day', 'vulnerability', 'exploit', 'security patch'],
    data: {
      title: 'Zero-Day Flaws & Vulnerability Management',
      summary: 'A zero-day is a software vulnerability that is unknown to the software developer, leaving zero days for developers to build and release a fix before potential exploitation in the wild.',
      keyPoints: [
        'Once a patch is released, attackers reverse-engineer it to target unpatched machines (N-day exploits).',
        'Enable automatic OS and browser updates to patch critical memory safety flaws within 24 hours.',
        'Run user accounts with standard privileges rather than Administrator permissions.'
      ],
      recommendedActions: [
        { label: 'Explore Threat Database', actionType: 'THREAT', targetHref: '#threat-database', description: 'Search zero-day vulnerabilities and mitigation protocols.' },
        { label: 'View Threat Watch News', actionType: 'NAVIGATE', targetHref: '#threat-watch', description: 'Review emerging zero-day advisories.' }
      ]
    }
  }
];

export const queryAssistantKnowledge = (query: string): AssistantResponse => {
  const normalized = query.toLowerCase().trim();

  let bestMatch = ASSISTANT_KNOWLEDGE_BASE[0].data;
  let maxScore = -1;

  for (const entry of ASSISTANT_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestMatch = entry.data;
    }
  }

  if (maxScore <= 0) {
    return {
      title: 'CyberShield Defensive Assistance',
      summary: `I analyzed your question regarding "${query}". CyberShield recommends adopting a layered zero-trust defense: verify unexpected communications, enforce hardware MFA, never share OTP verification codes, and inspect links before clicking.`,
      keyPoints: [
        'Never click unsolicited links claiming your account will be suspended.',
        'Use unique 16+ character passphrases stored in a password manager.',
        'Verify unusual requests using an independent, trusted secondary phone channel.'
      ],
      recommendedActions: [
        { label: 'Scan with Threat Analyzer', actionType: 'NAVIGATE', targetHref: '#threat-analyzer', description: 'Evaluate suspicious URLs or messages.' },
        { label: 'Browse Threat Encyclopedia', actionType: 'THREAT', targetHref: '#threat-database', description: 'Search comprehensive threat dossiers.' },
        { label: 'Take Security Audit', actionType: 'NAVIGATE', targetHref: '#cyber-readiness', description: 'Calculate your personalized Cyber Profile.' }
      ]
    };
  }

  return bestMatch;
};
