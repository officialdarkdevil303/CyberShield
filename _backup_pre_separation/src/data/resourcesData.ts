export interface ResourceItem {
  id: string;
  title: string;
  category: 'Frameworks & Standards' | 'Free Security Tools' | 'Threat Intelligence' | 'Cyber Careers & Certs';
  description: string;
  authoritativeSource: string;
  linkText: string;
  url: string;
  icon: string;
  badge: string;
}

export const resourcesData: ResourceItem[] = [
  {
    id: 'res-cisa',
    title: 'CISA Cybersecurity Basics & Shields Up',
    category: 'Frameworks & Standards',
    description: 'National guidelines and tactical steps for individuals and organizations to defend against modern cyber threats.',
    authoritativeSource: 'Cybersecurity & Infrastructure Security Agency (CISA)',
    linkText: 'Explore CISA Guidelines',
    url: 'https://www.cisa.gov/cybersecurity-resources',
    icon: 'ShieldCheck',
    badge: 'Official Standard'
  },
  {
    id: 'res-owasp',
    title: 'OWASP Top 10 Web Application Vulnerabilities',
    category: 'Frameworks & Standards',
    description: 'The definitive awareness document for developers and security professionals representing the most critical web risks.',
    authoritativeSource: 'Open Worldwide Application Security Project (OWASP)',
    linkText: 'View OWASP Top 10',
    url: 'https://owasp.org/www-project-top-ten/',
    icon: 'Code2',
    badge: 'Developer Essential'
  },
  {
    id: 'res-nist',
    title: 'NIST Cybersecurity Framework (CSF 2.0)',
    category: 'Frameworks & Standards',
    description: 'Industry-standard framework across Govern, Identify, Protect, Detect, Respond, and Recover pillars.',
    authoritativeSource: 'National Institute of Standards & Technology (NIST)',
    linkText: 'Read NIST CSF 2.0',
    url: 'https://www.nist.gov/cyberframework',
    icon: 'Layers',
    badge: 'Global Benchmark'
  },
  {
    id: 'res-bitwarden',
    title: 'Bitwarden Open-Source Vault',
    category: 'Free Security Tools',
    description: 'End-to-end encrypted zero-knowledge password manager available freely across all desktop and mobile operating systems.',
    authoritativeSource: 'Bitwarden Security Vault',
    linkText: 'Learn About Bitwarden',
    url: 'https://bitwarden.com',
    icon: 'Key',
    badge: 'Free Software'
  },
  {
    id: 'res-virustotal',
    title: 'VirusTotal Multi-Engine File & URL Scanner',
    category: 'Threat Intelligence',
    description: 'Analyze suspicious files, URLs, domains, and IP addresses using 70+ antivirus engines and sandbox tools.',
    authoritativeSource: 'Google Chronicle / VirusTotal',
    linkText: 'Open VirusTotal Scanner',
    url: 'https://www.virustotal.com',
    icon: 'Search',
    badge: 'Threat Intel'
  },
  {
    id: 'res-haveibeenpwned',
    title: 'HaveIBeenPwned Breach Notification Check',
    category: 'Free Security Tools',
    description: 'Free public service created by security director Troy Hunt to verify if personal emails or credentials have been exposed in public breaches.',
    authoritativeSource: 'Troy Hunt / HIBP Database',
    linkText: 'Check Your Email Address',
    url: 'https://haveibeenpwned.com',
    icon: 'AlertTriangle',
    badge: 'Breach Database'
  },
  {
    id: 'res-tryhackme',
    title: 'TryHackMe & HackTheBox Security Labs',
    category: 'Cyber Careers & Certs',
    description: 'Hands-on interactive virtual security labs for learning defensive blue team fundamentals and ethical security analysis.',
    authoritativeSource: 'Gamified Security Labs',
    linkText: 'Explore Learning Labs',
    url: 'https://tryhackme.com',
    icon: 'Terminal',
    badge: 'Interactive Labs'
  },
  {
    id: 'res-certs',
    title: 'Cybersecurity Certification Pathways',
    category: 'Cyber Careers & Certs',
    description: 'Roadmap for foundational industry certifications: CompTIA Security+, CEH, Certified Blue Team Level 1 (BTL1), and CISSP.',
    authoritativeSource: 'CompTIA / Security Certification Roadmap',
    linkText: 'View Career Pathways',
    url: 'https://pauljerimy.com/security-certification-roadmap/',
    icon: 'Award',
    badge: 'Career Roadmap'
  }
];
