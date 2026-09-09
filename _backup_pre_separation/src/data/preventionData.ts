export interface PreventionPillar {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  icon: string;
  accentColor: string;
  description: string;
  practicalTips: string[];
  recommendedTools: { name: string; type: string; free: boolean }[];
  impactScore: number;
}

export const preventionPillars: PreventionPillar[] = [
  {
    id: 'passwords',
    title: 'Strong Passwords & Passphrases',
    subtitle: 'Generate high-entropy credentials',
    tag: 'Identity Defense',
    icon: 'KeyRound',
    accentColor: 'cyan',
    description: 'A strong password is your first line of digital defense. Replace short, predictable words with long random passphrases (16+ characters) and never reuse passwords across multiple services.',
    practicalTips: [
      'Use passphrases consisting of 4–5 random words (e.g. "correct-horse-battery-staple").',
      'Never reuse the same master password across personal, university, or financial accounts.',
      'Adopt a certified password manager to store and auto-fill cryptographic passwords.',
      'Check HaveIBeenPwned periodically to verify if your email was involved in a public data breach.'
    ],
    recommendedTools: [
      { name: 'Bitwarden', type: 'Open-Source Password Manager', free: true },
      { name: '1Password', type: 'Enterprise Password Manager', free: false },
      { name: 'KeePassXC', type: 'Offline Encrypted Vault', free: true }
    ],
    impactScore: 98
  },
  {
    id: 'mfa',
    title: 'Multi-Factor Authentication (MFA)',
    subtitle: 'Enforce layered identity validation',
    tag: 'Access Control',
    icon: 'ShieldCheck',
    accentColor: 'emerald',
    description: 'MFA adds a critical second verification layer (something you know + something you have). Even if your password is leaked, attackers cannot compromise your account without the second factor.',
    practicalTips: [
      'Enable MFA on every single account that offers it (Email, Banking, Socials, GitHub).',
      'Prioritize Authenticator Apps (TOTP) or Hardware Security Keys (FIDO2) over SMS-based OTPs.',
      'Transition to Passkeys (WebAuthn) for biometric, phishing-resistant authentication.',
      'Save your one-time emergency backup recovery codes in a secure, encrypted offline vault.'
    ],
    recommendedTools: [
      { name: 'Yubikey / FIDO2', type: 'Hardware Security Key', free: false },
      { name: 'Aegis / Ente Auth', type: 'Encrypted TOTP Authenticator', free: true },
      { name: 'Google Authenticator', type: 'Mobile 2FA App', free: true }
    ],
    impactScore: 99
  },
  {
    id: 'updates',
    title: 'Software & Patch Management',
    subtitle: 'Eliminate known security flaws',
    tag: 'Vulnerability Defense',
    icon: 'RefreshCw',
    accentColor: 'blue',
    description: 'Over 80% of successful exploits leverage known vulnerabilities with existing software patches. Regularly updating your OS, browsers, and applications closes these attack vectors.',
    practicalTips: [
      'Turn on Automatic Updates for Windows, macOS, iOS, Android, and web browsers.',
      'Regularly update browser extensions and immediately remove obsolete plugins.',
      'Keep your Wi-Fi home router firmware updated to patch remote exploit bugs.',
      'Restart your computer weekly to complete the installation of pending kernel security updates.'
    ],
    recommendedTools: [
      { name: 'Windows Update / macOS Updater', type: 'OS Patch Manager', free: true },
      { name: 'Patch My PC', type: 'Third-party App Updater', free: true },
      { name: 'Dependabot / Snyk', type: 'Code Dependency Scanner', free: true }
    ],
    impactScore: 95
  },
  {
    id: 'phishing-defense',
    title: 'Phishing & Email Verification',
    subtitle: 'Recognize social deception tactics',
    tag: 'Human Firewall',
    icon: 'MailCheck',
    accentColor: 'purple',
    description: 'Cultivate healthy skepticism toward unexpected messages. Attackers engineer synthetic urgency to trigger hasty emotional decisions.',
    practicalTips: [
      'Verify the actual sender email address domain (look closely for typos like @g00gle.com).',
      'Hover over hyperlinks to inspect the true destination URL before clicking.',
      'Never provide one-time passwords (OTPs) or PINs to anyone claiming to be support over the phone.',
      'When in doubt, open a new browser tab and navigate directly to the verified official website.'
    ],
    recommendedTools: [
      { name: 'VirusTotal URL Scanner', type: 'Multi-engine URL Scanner', free: true },
      { name: 'PhishTank', type: 'Community Anti-Phishing Database', free: true },
      { name: 'uBlock Origin', type: 'Ad & Malicious Domain Blocker', free: true }
    ],
    impactScore: 96
  },
  {
    id: 'wifi-vpn',
    title: 'Secure Wi-Fi & Network Privacy',
    subtitle: 'Shield unencrypted traffic streams',
    tag: 'Network Defense',
    icon: 'Wifi',
    accentColor: 'cyan',
    description: 'Public networks in coffee shops, libraries, and airports leave unencrypted data exposed to eavesdroppers. Securing your home router and using trusted VPNs protects communication.',
    practicalTips: [
      'Use strong WPA3 or WPA2-AES encryption on your home Wi-Fi and change the default admin password.',
      'Always activate an encrypted VPN when connecting to public airport, cafe, or hotel Wi-Fi.',
      'Disable automatic Wi-Fi joining and Bluetooth discovery when traveling.',
      'Configure Encrypted DNS (DNS-over-HTTPS / DoH) on your devices like Cloudflare 1.1.1.1 or Quad9.'
    ],
    recommendedTools: [
      { name: 'ProtonVPN / Mullvad', type: 'Privacy-audited VPN', free: true },
      { name: 'Cloudflare 1.1.1.1', type: 'Encrypted DNS Resolver', free: true },
      { name: 'Quad9 DNS (9.9.9.9)', type: 'Threat-blocking DNS', free: true }
    ],
    impactScore: 92
  },
  {
    id: 'backups',
    title: 'Automated 3-2-1 Data Backups',
    subtitle: 'Immunity against ransomware & disk loss',
    tag: 'Resilience',
    icon: 'HardDrive',
    accentColor: 'emerald',
    description: 'The definitive antidote to ransomware extortion is having reliable, clean backups. Follow the golden 3-2-1 rule to guarantee your data survives any disaster.',
    practicalTips: [
      'Maintain 3 copies of your critical data (1 primary, 2 backups).',
      'Store backups on 2 different media types (e.g. Local External NVMe + Secure Cloud).',
      'Keep 1 copy off-site or in an immutable, air-gapped offline drive disconnected from your network.',
      'Test your data recovery restoration process at least twice a year to confirm files are intact.'
    ],
    recommendedTools: [
      { name: 'Duplicati / BorgBackup', type: 'Encrypted Backup Tool', free: true },
      { name: 'Backblaze / Synology C2', type: 'Cloud Backup Solution', free: false },
      { name: 'Veeam Backup Community', type: 'Endpoint Backup Solution', free: true }
    ],
    impactScore: 97
  },
  {
    id: 'endpoint-security',
    title: 'Antivirus & Endpoint Security',
    subtitle: 'Real-time behavioral telemetry',
    tag: 'Host Defense',
    icon: 'Cpu',
    accentColor: 'blue',
    description: 'Modern antivirus software does more than scan files; it utilizes behavioral heuristics, sandboxing, and memory inspection to block zero-day exploits and ransomware before execution.',
    practicalTips: [
      'Keep built-in defenses like Microsoft Defender or Apple XProtect fully enabled and active.',
      'Perform periodic full system scans, especially after downloading files from third-party sources.',
      'Enable Ransomware Protection and Controlled Folder Access on Windows.',
      'Never disable your antivirus to install untrusted cracked applications or games.'
    ],
    recommendedTools: [
      { name: 'Microsoft Defender', type: 'Built-in Windows Endpoint Security', free: true },
      { name: 'Malwarebytes Free', type: 'On-demand Malware Scanner', free: true },
      { name: 'Bitdefender / Sophos', type: 'Next-Gen Endpoint Antivirus', free: false }
    ],
    impactScore: 94
  },
  {
    id: 'least-privilege',
    title: 'Principle of Least Privilege (PoLP)',
    subtitle: 'Minimize blast radius & account permissions',
    tag: 'Architecture',
    icon: 'UserCheck',
    accentColor: 'purple',
    description: 'Users and applications should only be granted the bare minimum permissions required to perform their tasks. Running as a standard user prevents accidental whole-system infections.',
    practicalTips: [
      'Use a standard non-administrator user account for day-to-day computing and web browsing.',
      'Only elevate to Administrator privileges (UAC prompt) when strictly necessary for trusted software.',
      'Regularly audit and revoke third-party app access to your Google, Microsoft, and Apple accounts.',
      'Enforce role-based access control (RBAC) in team and university project repositories.'
    ],
    recommendedTools: [
      { name: 'Windows User Account Control (UAC)', type: 'Built-in Elevation Control', free: true },
      { name: 'Google Account Permissions Audit', type: 'OAuth Token Manager', free: true },
      { name: 'GitHub Branch Protection Rules', type: 'Code Access Control', free: true }
    ],
    impactScore: 91
  },
  {
    id: 'security-awareness',
    title: 'Continuous Security Awareness',
    subtitle: 'Stay ahead of emerging attack vectors',
    tag: 'Knowledge',
    icon: 'GraduationCap',
    accentColor: 'cyan',
    description: 'Cyber threats evolve at lightning speed with generative AI and automated exploit toolkits. Staying informed empowers you to recognize novel deception tactics.',
    practicalTips: [
      'Follow reputable cybersecurity news feeds (Krebs on Security, BleepingComputer, Dark Reading).',
      'Participate in interactive cybersecurity challenges (TryHackMe, OverTheWire, CTFs).',
      'Share cybersecurity awareness and best practices with non-technical friends and family.',
      'Report identified phishing attempts to your university or workplace IT security team.'
    ],
    recommendedTools: [
      { name: 'BleepingComputer.com', type: 'Cyber Threat News Hub', free: true },
      { name: 'CISA Alerts (cisa.gov)', type: 'National Cybersecurity Advisories', free: true },
      { name: 'TryHackMe / HackTheBox', type: 'Gamified Security Training', free: true }
    ],
    impactScore: 93
  }
];
