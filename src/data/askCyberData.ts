export interface AskCyberEntry {
  keywords: string[];
  title: string;
  response: string;
  actionChecklist: string[];
  relatedTopicHref?: string;
}

export const ASK_CYBER_KNOWLEDGE: AskCyberEntry[] = [
  {
    keywords: ['instagram', 'social media', 'hacked', 'protect account', 'account takeover'],
    title: 'Hardening Social Media & Instagram Security',
    response: 'To secure your Instagram and social media accounts against unauthorized takeovers, enforce multi-factor authentication, audit connected apps, and verify recovery contacts.',
    actionChecklist: [
      'Enable Two-Factor Authentication via an Authenticator App (Google Authenticator/Aegis), not just SMS.',
      'Navigate to Settings > Security > Login Activity and log out of unrecognized devices.',
      'Audit Settings > Apps and Websites to remove outdated 3rd-party integrations.',
      'Never click direct message links offering "Blue Verification Badges" or threatening "Copyright Deletion".'
    ],
    relatedTopicHref: '#threat-analyzer'
  },
  {
    keywords: ['phishing', 'what is phishing', 'fake email', 'scam email', 'smishing'],
    title: 'Understanding & Defending Against Phishing',
    response: 'Phishing is the practice of sending fraudulent communications that appear to come from a reputable source (e.g. your bank, college, or employer) to steal passwords or credit cards.',
    actionChecklist: [
      'Always check the sender domain after the @ symbol (e.g., support@chase.com vs support@chase-bank-verify.xyz).',
      'Beware of artificial urgency phrases ("account locked in 2 hours").',
      'Hover over links before clicking to preview the real destination domain.',
      'Use a password manager that refuses to autofill on lookalike websites.'
    ],
    relatedTopicHref: '#spot-the-attack'
  },
  {
    keywords: ['suspicious message', 'check message', 'strange text', 'sms', 'whatsapp message'],
    title: 'Triage Checklist for Suspicious Messages',
    response: 'When evaluating an unexpected message, treat unverified urgency, reward claims, and requests for one-time codes as immediate red flags.',
    actionChecklist: [
      'Did you initiate the conversation, or is this message unsolicited?',
      'Does the message ask you to click a link to "verify identity" or "prevent suspension"?',
      'Does it request an SMS OTP code, gift card purchase, or urgent wire transfer?',
      'Use the CyberShield Message Analyzer to scan the text heuristics.'
    ],
    relatedTopicHref: '#threat-analyzer'
  },
  {
    keywords: ['mfa', '2fa', 'two factor', 'multi factor', 'authenticator'],
    title: 'Why Multi-Factor Authentication (MFA) is Vital',
    response: 'MFA adds an extra layer of defense beyond your password. Even if an attacker steals your master password in a third-party data breach, they cannot log in without your second factor.',
    actionChecklist: [
      'Prefer Authenticator Apps (TOTP) or FIDO2 Hardware Keys over SMS text codes.',
      'Store your 2FA backup recovery codes in an encrypted password manager vault.',
      'Enable MFA on your primary email first, as email is used to reset all other passwords.'
    ],
    relatedTopicHref: '#cyber-readiness'
  },
  {
    keywords: ['clicked link', 'suspicious link', 'clicked scam', 'accidentally clicked'],
    title: 'Immediate Actions After Clicking a Suspicious Link',
    response: 'If you clicked a suspicious link, do not panic. Closing the tab without submitting passwords or downloading files usually neutralizes the threat.',
    actionChecklist: [
      'Close the tab immediately. Do NOT enter any passwords, credit cards, or personal data.',
      'Clear your browser cache and cookies for that specific site.',
      'If you typed a password, immediately navigate to the real website from another tab and change your password.',
      'Revoke active sessions in your account security settings.'
    ],
    relatedTopicHref: '#decisions'
  },
  {
    keywords: ['password', 'strong password', 'passphrase', 'password manager'],
    title: 'Creating Uncrackable Passwords',
    response: 'Length beats complexity! A 4-word random passphrase like "correct-horse-battery-staple" has vastly more cryptographic entropy than a short complex string like "P@ss123!".',
    actionChecklist: [
      'Use passphrases of 16+ characters combining 3-4 unrelated words.',
      'Never reuse passwords across different platforms.',
      'Use a trusted password manager (Bitwarden, 1Password) to generate and store credentials.'
    ],
    relatedTopicHref: '#journey'
  },
  {
    keywords: ['ransomware', 'encrypted files', 'bitcoin ransom', 'locked screen'],
    title: 'Ransomware Extortion Prevention & Recovery',
    response: 'Ransomware encrypts your files and demands cryptocurrency payments. The gold standard of defense is maintaining immutable offline 3-2-1 backups.',
    actionChecklist: [
      'Disconnect infected machines from Wi-Fi/Ethernet immediately to stop lateral spread.',
      'Never pay the ransom; payment does not guarantee decryption and funds criminal enterprises.',
      'Maintain regular cold backups on an external drive unplugged from your computer.'
    ],
    relatedTopicHref: '#attack-simulator'
  },
  {
    keywords: ['public wifi', 'coffee shop wifi', 'airport wifi', 'vpn', 'open wifi'],
    title: 'Public Wi-Fi Hygiene & Protection',
    response: 'Public Wi-Fi networks are unencrypted and prone to eavesdropping and rogue Evil Twin hotspots.',
    actionChecklist: [
      'Always enable an encrypted VPN or use your cellular phone hotspot.',
      'Do NOT log into sensitive banking or email accounts on public coffee shop Wi-Fi without a VPN.',
      'Turn off automatic Wi-Fi connection in your device settings.'
    ],
    relatedTopicHref: '#myths-facts'
  },
  {
    keywords: ['zero day', 'vulnerability', 'exploit', 'security patch'],
    title: 'What is a Zero-Day Vulnerability?',
    response: 'A zero-day is a security flaw unknown to the software developer, meaning zero days have passed since a fix was created, leaving systems exposed until patched.',
    actionChecklist: [
      'Enable automatic OS and browser updates to receive patches immediately upon release.',
      'Run applications with standard user privileges instead of Administrator mode.',
      'Use modern browser sandboxing to isolate untrusted web code execution.'
    ],
    relatedTopicHref: '#threat-database'
  }
];

export const getSmartResponse = (query: string): AskCyberEntry => {
  const normalized = query.toLowerCase().trim();

  // Keyword match scoring
  let bestMatch: AskCyberEntry = ASK_CYBER_KNOWLEDGE[0];
  let maxScore = -1;

  for (const entry of ASK_CYBER_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length; // weight longer keyword matches higher
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestMatch = entry;
    }
  }

  // Fallback if no keywords matched
  if (maxScore <= 0) {
    return {
      keywords: [],
      title: 'CyberShield General Defensive Guidance',
      response: `Regarding "${query}": CyberShield recommends following the core principles of defensive security: verify links before clicking, never share OTP codes, enforce Multi-Factor Authentication, and maintain unique passwords across all accounts.`,
      actionChecklist: [
        'Inspect suspicious URLs with our Threat Analyzer before interacting.',
        'Never disclose passwords or one-time verification codes.',
        'Use a password manager to eliminate credential reuse.',
        'Keep devices updated to patch known vulnerabilities.'
      ],
      relatedTopicHref: '#threat-analyzer'
    };
  }

  return bestMatch;
};
