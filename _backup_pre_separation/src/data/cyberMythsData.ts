export interface CyberMyth {
  id: string;
  statement: string;
  isFact: boolean; // true = FACT, false = MYTH
  category: string;
  shortSummary: string;
  detailedExplanation: string;
  proTip: string;
}

export const CYBER_MYTHS_DATA: CyberMyth[] = [
  {
    id: 'myth-1',
    statement: 'HTTPS and the padlock icon mean a website is completely safe to use.',
    isFact: false,
    category: 'Web & Encryption',
    shortSummary: 'HTTPS encrypts communication, but does NOT verify the honesty of the website owner.',
    detailedExplanation: 'HTTPS (TLS) ensures that traffic between your browser and the server cannot be intercepted in plaintext by someone snooping on the network. However, cybercriminals can easily obtain free, automated SSL certificates for phishing and malware sites. A phishing site with a padlock is simply an encrypted phishing site.',
    proTip: 'Always verify the actual domain name in the address bar, not just the presence of the padlock icon.'
  },
  {
    id: 'myth-2',
    statement: 'Using the same password across multiple online accounts is extremely risky.',
    isFact: true,
    category: 'Passwords & Credentials',
    shortSummary: 'A single breach on an obscure website exposes your password for all your other accounts.',
    detailedExplanation: 'When one small or poorly secured website suffers a data breach, attackers dump the leaked email and password list into automated bots. They then test that same password on banks, email providers, social media, and crypto exchanges (Credential Stuffing). Reusing passwords turns a minor breach into a catastrophic total account takeover.',
    proTip: 'Use a password manager to generate and store strong, unique 16+ character passphrases for every single service.'
  },
  {
    id: 'myth-3',
    statement: 'Only large corporations and high-profile executives get targeted by cyber attacks.',
    isFact: false,
    category: 'Threat Landscape',
    shortSummary: 'Over 80% of cyber attacks are automated and indiscriminately scan for any vulnerable device.',
    detailedExplanation: 'Threat actors deploy automated botnets, mass phishing blasts, and port scanners that search the entire IPv4 address space continuously. They do not care about your net worth; everyday personal accounts are valuable for spam relaying, identity theft, credit card laundering, and botnet computing power.',
    proTip: 'Assume every connected device is a potential target and enforce multi-factor authentication everywhere.'
  },
  {
    id: 'myth-4',
    statement: 'Enabling Multi-Factor Authentication (MFA/2FA) can block the vast majority of account takeovers.',
    isFact: true,
    category: 'Authentication',
    shortSummary: 'MFA blocks up to 99% of bulk automated credential stuffing attacks.',
    detailedExplanation: 'Multi-factor authentication requires a second piece of evidence (an authenticator app TOTP code, hardware security key, or biometric verification) before granting access. Even if an attacker steals your master password in a data breach, they cannot log into your account without physical access to your second factor.',
    proTip: 'Prefer authenticator apps (like Aegis, Google Authenticator) or FIDO2 hardware keys over SMS text codes where possible.'
  },
  {
    id: 'myth-5',
    statement: 'Cybersecurity is solely the IT department’s responsibility, not everyday users.',
    isFact: false,
    category: 'Human Layer & Culture',
    shortSummary: 'Over 85% of successful enterprise breaches involve human interaction or credential theft.',
    detailedExplanation: 'The most advanced firewall in the world cannot prevent an employee from willingly typing their password into a spoofed Google login page or opening a weaponized email attachment. Every user is the first and most critical perimeter line of digital defense.',
    proTip: 'Adopt a "healthy skepticism" mindset: pause, verify the sender, and inspect links before clicking.'
  },
  {
    id: 'myth-6',
    statement: 'Mac computers and iPhones are completely immune to malware and viruses.',
    isFact: false,
    category: 'Operating Systems',
    shortSummary: 'Apple devices have robust built-in sandboxing, but are still vulnerable to malware and zero-days.',
    detailedExplanation: 'While macOS and iOS have strong sandboxing mechanisms (Gatekeeper, XProtect), sophisticated malware campaigns (e.g. Silver Sparrow, Shlayer, Pegasus spyware) specifically target Apple ecosystems. Furthermore, phishing, social engineering, and browser-based exploits bypass operating system defenses entirely.',
    proTip: 'Keep macOS and iOS updated immediately when security patches are released, and never install unverified profiles.'
  },
  {
    id: 'myth-7',
    statement: 'Incognito / Private Browsing mode protects your activity from hackers on public Wi-Fi.',
    isFact: false,
    category: 'Privacy & Networks',
    shortSummary: 'Incognito only stops your local browser from saving cookies and search history on your computer.',
    detailedExplanation: 'Incognito mode prevents local roommates or family members from seeing what websites you visited after you close the tab. It does NOT encrypt your network traffic, hide your IP address from websites, or prevent Wi-Fi eavesdroppers from observing domain lookups (DNS queries).',
    proTip: 'Use a trusted VPN or encrypted DNS (DoH/DoT) when connecting to untrusted public airport or coffee shop Wi-Fi networks.'
  },
  {
    id: 'myth-8',
    statement: 'Simply receiving a suspicious email causes no harm as long as you do NOT click links or open attachments.',
    isFact: true,
    category: 'Email Security',
    shortSummary: 'Just viewing plain text in modern email clients is safe; harm occurs when you interact with payloads.',
    detailedExplanation: 'Modern email clients render text in secure sandboxes. Merely seeing an email in your inbox will not infect your computer. Danger only occurs if you click hyperlinks to phishing pages, download executable attachments/macros, or reply with private credentials.',
    proTip: 'When you spot a suspicious email, do not click anything. Simply mark it as "Phishing / Junk" and delete it.'
  }
];
