export interface AttackComparisonItem {
  threat: string;
  threatDescription: string;
  threatVector: string;
  primaryDefense: string;
  defenseMechanism: string;
  effectiveness: number;
  category: string;
}

export const comparisonData: AttackComparisonItem[] = [
  {
    threat: 'Phishing & Smishing',
    threatDescription: 'Deceptive emails and spoofed login pages attempting credential theft.',
    threatVector: 'Deceptive links, lookalike domains, urgent emotional manipulation.',
    primaryDefense: 'Domain Inspection + FIDO2 Hardware MFA',
    defenseMechanism: 'FIDO2 cryptographic keys cannot be replayed on fake phishing websites.',
    effectiveness: 99,
    category: 'Social'
  },
  {
    threat: 'Ransomware',
    threatDescription: 'Malware encrypting critical storage volumes and demanding cryptocurrency.',
    threatVector: 'Phishing attachments, unpatched RDP ports, compromised software.',
    primaryDefense: 'Air-Gapped Backups + Network Segmentation + EDR',
    defenseMechanism: 'Immutable offline backups allow complete disaster recovery without paying ransoms.',
    effectiveness: 96,
    category: 'Malware'
  },
  {
    threat: 'SQL Injection (SQLi)',
    threatDescription: 'Manipulating SQL queries to dump or alter backend databases.',
    threatVector: 'Unsanitized user inputs in web forms, query parameters, or search bars.',
    primaryDefense: 'Parameterized Queries (Prepared Statements)',
    defenseMechanism: 'Separates code instructions from data values, rendering input syntax harmless.',
    effectiveness: 99,
    category: 'Web'
  },
  {
    threat: 'Credential Stuffing',
    threatDescription: 'Automated replay of breached username/password pairs across websites.',
    threatVector: 'Password reuse across multiple services, leaked database dumps.',
    primaryDefense: 'Password Manager + Multi-Factor Authentication',
    defenseMechanism: 'Unique 16+ character passwords ensure breach of one site never compromises others.',
    effectiveness: 98,
    category: 'Identity'
  },
  {
    threat: 'DDoS Floods',
    threatDescription: 'Coordinated botnet traffic knocking web servers offline.',
    threatVector: 'Volumetric UDP amplification, HTTP request floods, SYN saturation.',
    primaryDefense: 'Anycast CDN + Edge Traffic Scrubbing + Rate Limiting',
    defenseMechanism: 'Absorbs multi-terabit traffic spikes across global edge nodes before reaching origin.',
    effectiveness: 94,
    category: 'Network'
  },
  {
    threat: 'Man-in-the-Middle (MitM)',
    threatDescription: 'Eavesdropping on unencrypted communication across rogue Wi-Fi.',
    threatVector: 'Unsecured public Wi-Fi, ARP spoofing, fake SSL certificates.',
    primaryDefense: 'Encrypted VPN + HTTPS Strict Transport Security (HSTS)',
    defenseMechanism: 'End-to-end cryptographic encryption prevents eavesdroppers from reading packet payload.',
    effectiveness: 97,
    category: 'Network'
  },
  {
    threat: 'Cross-Site Scripting (XSS)',
    threatDescription: 'Injecting malicious JavaScript to steal session tokens inside browsers.',
    threatVector: 'Unsanitized user input rendered dynamically into DOM.',
    primaryDefense: 'Context-Aware Output Encoding + Content Security Policy (CSP)',
    defenseMechanism: 'CSP header blocks unauthorized external scripts and inline JS execution.',
    effectiveness: 95,
    category: 'Web'
  },
  {
    threat: 'Zero-Day Exploits',
    threatDescription: 'Targeting unknown software bugs before patches exist.',
    threatVector: 'Memory corruption bugs, unauthenticated remote execution logic flaws.',
    primaryDefense: 'Behavioral EDR + Application Sandboxing + Rapid Patching',
    defenseMechanism: 'Blocks suspicious behavior (e.g. Word launching PowerShell) regardless of known signature.',
    effectiveness: 90,
    category: 'Endpoint'
  }
];
