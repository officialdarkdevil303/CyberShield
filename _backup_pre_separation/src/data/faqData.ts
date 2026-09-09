export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Fundamentals',
    question: 'What exactly is a cyber attack and who is targeted?',
    answer: 'A cyber attack is any deliberate attempt by an individual or threat group to gain unauthorized access to computer systems, networks, or digital devices. Attackers target individuals, small businesses, universities, and large corporations alike. Most cyber attacks are automated and opportunistic, seeking any system with weak passwords or unpatched vulnerabilities.'
  },
  {
    id: 'faq-2',
    category: 'Phishing',
    question: 'What is phishing and how can I distinguish it from real emails?',
    answer: 'Phishing is a social engineering technique where attackers impersonate trusted entities (banks, universities, tech companies) to trick victims into revealing passwords or credit card numbers. You can spot phishing by inspecting the sender\'s actual domain name (not just the display name), checking for urgent coercive language, and avoiding clicking links directly—always navigate to official portals via your own browser bookmarks.'
  },
  {
    id: 'faq-3',
    category: 'MFA & Identity',
    question: 'Why is Multi-Factor Authentication (MFA) so important if I have a strong password?',
    answer: 'Even the strongest password can be compromised in a third-party corporate data breach, through stealthy keylogger malware, or via sophisticated phishing. MFA ensures that an attacker possessing your password still cannot log into your account without physical access to your second verification factor (like an authenticator app or hardware security key).'
  },
  {
    id: 'faq-4',
    category: 'Endpoint',
    question: 'Is having a built-in antivirus like Microsoft Defender enough to stay safe?',
    answer: 'Modern built-in antivirus (like Microsoft Defender or Apple XProtect) is very capable against known malware signatures. However, antivirus alone cannot protect you if you voluntarily give away your password on a fake phishing website or grant permissions to a malicious OAuth app. Security requires defense-in-depth: strong passwords, MFA, regular software updates, and vigilant human awareness.'
  },
  {
    id: 'faq-5',
    category: 'Mobile Security',
    question: 'How can I protect my smartphone from spyware and malicious apps?',
    answer: 'Only install apps from official stores (Google Play, Apple App Store), review requested permissions (avoid giving location/microphone access to basic calculator or game apps), avoid clicking suspicious links in SMS messages, keep your mobile operating system up to date, and enable remote device tracking and wipe capabilities in case of physical theft.'
  },
  {
    id: 'faq-6',
    category: 'Incident Response',
    question: 'What is the very first thing I should do if my account or laptop is hacked?',
    answer: 'Immediately disconnect the device from the internet (unplug Ethernet, disable Wi-Fi) to stop ongoing data exfiltration or malware spread. Next, using a separate clean device, log in to your primary email and important accounts, force "Sign Out of All Sessions", reset your passwords with strong unique phrases, and enable MFA.'
  },
  {
    id: 'faq-7',
    category: 'Ransomware',
    question: 'What is ransomware, and should organizations pay the ransom?',
    answer: 'Ransomware is malicious software that encrypts your files and holds the decryption key hostage for a cryptocurrency ransom. Security agencies (such as CISA and the FBI) strongly advise against paying ransoms because payment does not guarantee file recovery, funds criminal syndicates, and often marks the victim for repeated future extortion. The best protection is maintaining isolated, air-gapped 3-2-1 backups.'
  },
  {
    id: 'faq-8',
    category: 'Students',
    question: 'How can university students protect themselves on open campus networks?',
    answer: 'Set your operating system network profile to "Public Network" to disable automatic local file sharing. Use an encrypted VPN when accessing non-university web services over open campus Wi-Fi, lock your laptop whenever walking away from study desks, and take advantage of free student security tools like Bitwarden and GitHub Student Developer Pack.'
  }
];
