export interface SecurityQuestion {
  id: string;
  category: string;
  question: string;
  description: string;
  options: {
    label: string;
    points: number;
    description: string;
  }[];
  recommendationIfLow: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export const securityQuestions: SecurityQuestion[] = [
  {
    id: 'mfa',
    category: 'Authentication',
    question: 'How do you secure your primary accounts (Email, Bank, Social Media)?',
    description: 'Multi-factor authentication creates a vital security barrier even if your password leaks.',
    options: [
      { label: 'Hardware Security Key (Yubikey / Passkeys)', points: 25, description: 'Phishing-resistant cryptographic hardware protection' },
      { label: 'Authenticator App (TOTP like Aegis, Google Auth)', points: 20, description: 'Time-based rotating codes generated locally on your phone' },
      { label: 'SMS / Text Message Verification', points: 10, description: 'Better than nothing, but vulnerable to SIM swapping' },
      { label: 'Password Only (No 2FA/MFA)', points: 0, description: 'High vulnerability to credential stuffing' }
    ],
    recommendationIfLow: 'Immediately enable Multi-Factor Authentication (MFA) using an Authenticator app or Passkeys on your primary email and banking accounts.',
    priority: 'CRITICAL'
  },
  {
    id: 'passwords',
    category: 'Password Hygiene',
    question: 'How do you create and manage your passwords across different services?',
    description: 'Password reuse is one of the most exploited vulnerabilities on the internet.',
    options: [
      { label: 'Dedicated Password Manager (Unique 16+ char random passwords)', points: 25, description: 'Each account has a completely unique, complex password' },
      { label: 'Different passwords for important accounts, memory for others', points: 15, description: 'Partial separation, but memory limits lead to pattern reuse' },
      { label: 'Slight variations of 1 or 2 favorite passwords', points: 5, description: 'Easy for automated password sprayers to guess' },
      { label: 'The same password everywhere', points: 0, description: 'A single breach gives attackers access to your entire digital life' }
    ],
    recommendationIfLow: 'Install a secure password manager (e.g. Bitwarden) and generate unique, complex passwords for every single website.',
    priority: 'CRITICAL'
  },
  {
    id: 'updates',
    category: 'Patch Management',
    question: 'When do you install operating system and application updates?',
    description: 'Software patches fix zero-day vulnerabilities and remote code execution exploits.',
    options: [
      { label: 'Automatically as soon as updates are published', points: 15, description: 'Protects you from active zero-day exploit campaigns' },
      { label: 'Within a week when prompted', points: 10, description: 'Good, but leaves a small window of vulnerability' },
      { label: 'Only once every few months or when forced', points: 4, description: 'Leaves system open to well-known exploits' },
      { label: 'I disable or continuously delay updates', points: 0, description: 'Severe security risk from known unpatched bugs' }
    ],
    recommendationIfLow: 'Enable Automatic Updates in Windows/macOS and browser settings to seal security vulnerabilities promptly.',
    priority: 'HIGH'
  },
  {
    id: 'backups',
    category: 'Data Resilience',
    question: 'What is your current backup strategy for critical files and project data?',
    description: 'Backups provide absolute immunity against ransomware extortion and hardware failure.',
    options: [
      { label: 'Automated 3-2-1 rule (Cloud + Encrypted Offline Hard Drive)', points: 15, description: 'Comprehensive protection against ransomware and physical loss' },
      { label: 'Cloud storage only (Google Drive, OneDrive, iCloud)', points: 10, description: 'Protected from hardware loss, but can be synced to ransomware' },
      { label: 'Occasional manual copy to a USB thumb drive', points: 5, description: 'Infrequent and vulnerable to physical corruption' },
      { label: 'No backups at all', points: 0, description: 'Total data loss risk from a single malware infection' }
    ],
    recommendationIfLow: 'Adopt the 3-2-1 backup strategy: 3 copies of data, 2 different media types, 1 isolated offline or cloud copy.',
    priority: 'HIGH'
  },
  {
    id: 'wifi',
    category: 'Network Privacy',
    question: 'How do you handle connecting to public Wi-Fi networks (Airports, Cafes, College)?',
    description: 'Untrusted public networks allow nearby attackers to intercept unencrypted traffic.',
    options: [
      { label: 'Always connect through a trusted VPN & avoid sensitive transactions', points: 10, description: 'All network traffic is encrypted through a secure tunnel' },
      { label: 'Use cellular mobile data hotspot instead of public Wi-Fi', points: 8, description: 'Safer than shared open networks' },
      { label: 'Connect to public Wi-Fi without VPN, relying only on HTTPS', points: 4, description: 'Moderate risk of DNS sniffing or rogue portals' },
      { label: 'Connect to any free open Wi-Fi network available', points: 0, description: 'High risk of Man-in-the-Middle eavesdropping' }
    ],
    recommendationIfLow: 'Use an encrypted VPN or mobile hotspot when connecting to open public Wi-Fi networks in public places.',
    priority: 'MEDIUM'
  },
  {
    id: 'email_hygiene',
    category: 'Phishing Awareness',
    question: 'How do you respond when receiving an urgent email with a link or attachment?',
    description: 'Attackers manufacture emotional urgency to make victims click without thinking.',
    options: [
      { label: 'Verify sender address, hover links, and navigate to official site manually', points: 10, description: 'Proactive defense against spear-phishing' },
      { label: 'Check the sender name and read carefully before clicking', points: 6, description: 'Good, but display names can be easily spoofed' },
      { label: 'Click if the email looks professional and logo matches', points: 2, description: 'Attackers easily copy official brand graphics' },
      { label: 'Click immediately if it says account suspended or prize won', points: 0, description: 'Extremely vulnerable to phishing traps' }
    ],
    recommendationIfLow: 'Always inspect the actual domain header and never click urgent links directly—type the verified URL manually.',
    priority: 'HIGH'
  }
];
