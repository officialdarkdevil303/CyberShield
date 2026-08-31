export interface ThreatEntry {
  id: string;
  name: string;
  category: 'WEB' | 'EMAIL' | 'NETWORK' | 'ACCOUNT' | 'SOCIAL';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  shortDefinition: string;
  howItOccurs: string;
  warningSigns: string[];
  potentialImpact: string[];
  prevention: string[];
  whatToDoIfAffected: string[];
}

export const THREAT_DATABASE_ENTRIES: ThreatEntry[] = [
  {
    id: 'phishing',
    name: 'Phishing & Deceptive Lures',
    category: 'EMAIL',
    severity: 'CRITICAL',
    shortDefinition: 'Deceptive electronic communications crafted to manipulate recipients into handing over sensitive passwords, financial info, or installing malware.',
    howItOccurs: 'Attackers spoof reputable organizations (banks, universities, payroll) and use synthetic urgency ("Account Locked") to force quick interaction with cloned landing pages.',
    warningSigns: [
      'Mismatched sender domain address vs official brand',
      'Generic greetings ("Dear Customer") with urgent deadlines',
      'Requests for passwords, OTPs, or credit card updates',
      'Shortened or obscured hyperlinks'
    ],
    potentialImpact: [
      'Total personal or corporate account takeover',
      'Unauthorized financial transfers and identity theft',
      'Initial breach foothold into internal enterprise networks'
    ],
    prevention: [
      'Always verify URLs in the address bar before typing credentials',
      'Use a password manager that refuses to auto-fill on lookalike domains',
      'Enforce hardware FIDO2 or app-based multi-factor authentication'
    ],
    whatToDoIfAffected: [
      'Immediately change password from a known secure device',
      'Revoke all active logins and app sessions in security settings',
      'Notify your bank or organization’s security team right away'
    ]
  },
  {
    id: 'ransomware',
    name: 'Ransomware Cryptovirology',
    category: 'NETWORK',
    severity: 'CRITICAL',
    shortDefinition: 'Extortion malware that encrypts high-value user documents and system drives, demanding cryptocurrency ransom for the decryption keys.',
    howItOccurs: 'Infiltrates via phishing email attachments with weaponized macros, exposed RDP ports with weak passwords, or unpatched perimeter VPN vulnerabilities.',
    warningSigns: [
      'Files suddenly changing extensions to `.locked` or `.crypto`',
      'Unusual spike in hard drive and CPU utilization',
      'Ransom notes (TXT or HTML) appearing on desktop backgrounds'
    ],
    potentialImpact: [
      'Complete loss of personal photos, projects, and business data',
      'Protracted operational downtime and extortion threats',
      'Double extortion: Threat of publishing confidential files publicly'
    ],
    prevention: [
      'Maintain immutable 3-2-1 air-gapped backups (offline cold storage)',
      'Disable Office macros from external internet sources by default',
      'Keep OS and endpoint antivirus definitions updated continuously'
    ],
    whatToDoIfAffected: [
      'Disconnect machine immediately from Wi-Fi and Ethernet cables',
      'Do not pay the ransom; payment never guarantees decryption',
      'Restore entire system from clean, offline immutable backup images'
    ]
  },
  {
    id: 'sql-injection',
    name: 'SQL Injection (SQLi)',
    category: 'WEB',
    severity: 'HIGH',
    shortDefinition: 'Web vulnerability where malicious SQL commands are injected into input fields to manipulate backend databases directly.',
    howItOccurs: 'Occurs when developers concatenate raw user input into dynamic database queries without parameterized queries or prepared statements.',
    warningSigns: [
      'Database error messages leaking table schemas on web forms',
      'Search bars or login boxes behaving strangely when entering quotes (`\'`)'
    ],
    potentialImpact: [
      'Full database exfiltration (millions of plaintext user passwords leaked)',
      'Arbitrary administrative account creation and database deletion',
      'Potential command execution on the underlying database server'
    ],
    prevention: [
      'Always use Parameterized Queries / Prepared Statements (e.g. PDO, ORMs)',
      'Apply Principle of Least Privilege to database user permissions',
      'Deploy Web Application Firewalls (WAF) to inspect query payloads'
    ],
    whatToDoIfAffected: [
      'Patch the vulnerable endpoint query code immediately using prepared statements',
      'Audit database access logs to determine scope of exfiltrated data',
      'Force master password resets for all potentially impacted users'
    ]
  },
  {
    id: 'credential-stuffing',
    name: 'Credential Stuffing & ATO',
    category: 'ACCOUNT',
    severity: 'HIGH',
    shortDefinition: 'Automated testing of billions of breached username/password pairs across hundreds of websites using botnets.',
    howItOccurs: 'Attackers exploit the widespread human habit of reusing the same password on multiple websites. When site A leaks credentials, bots test them on site B.',
    warningSigns: [
      'Login notification emails from unfamiliar cities or devices',
      'Unexpected password reset emails',
      'Sudden unauthorized purchases or points redemption'
    ],
    potentialImpact: [
      'Unauthorized access to shopping, banking, and gaming accounts',
      'Theft of stored credit cards and gift card loyalty points',
      'Identity theft and fraudulent secondary purchases'
    ],
    prevention: [
      'Never reuse passwords across different platforms',
      'Use a password manager to maintain 100% unique passwords everywhere',
      'Enable Multi-Factor Authentication on every important service'
    ],
    whatToDoIfAffected: [
      'Change master password immediately on the breached account',
      'Audit all other websites where you might have reused that same password',
      'Enable 2FA across all connected email and financial accounts'
    ]
  },
  {
    id: 'social-engineering',
    name: 'Social Engineering & Pretexting',
    category: 'SOCIAL',
    severity: 'HIGH',
    shortDefinition: 'Psychological manipulation exploiting human empathy, fear, greed, or respect for authority to bypass technical security controls.',
    howItOccurs: 'Scammers research targets on LinkedIn/social media, then call or message posing as executives, IT technicians, or legal authorities demanding urgent help.',
    warningSigns: [
      'Pressure to bypass standard corporate approval procedures',
      'Requests to keep the conversation strictly confidential',
      'Demands for gift card payments, wire transfers, or read-back OTP codes'
    ],
    potentialImpact: [
      'Catastrophic multi-million dollar wire transfer fraud (BEC)',
      'Accidental disclosure of internal API keys or trade secrets',
      'Bypassing hardware access security gates'
    ],
    prevention: [
      'Enforce secondary verification via verified phone channels for funds transfer',
      'Establish a no-penalty culture for employees who pause and verify requests',
      'Regular interactive social engineering awareness drills'
    ],
    whatToDoIfAffected: [
      'Contact financial institutions immediately to freeze wire transfers',
      'Alert corporate incident response team and file an IC3/law enforcement report',
      'Document all communication channels, phone numbers, and headers used'
    ]
  },
  {
    id: 'ddos',
    name: 'Distributed Denial of Service (DDoS)',
    category: 'NETWORK',
    severity: 'HIGH',
    shortDefinition: 'Coordinated attack overwhelming a targeted web server or network with a tidal wave of bogus internet traffic from compromised botnets.',
    howItOccurs: 'Botmasters command thousands of infected IoT devices and servers to simultaneously send UDP/SYN packets or complex HTTP requests to exhaust server CPU and bandwidth.',
    warningSigns: [
      'Website suddenly becomes inaccessible or throws "HTTP 502/504 Bad Gateway"',
      'Severe packet loss and bandwidth spikes on firewall interfaces',
      'Database connection pools exhausting instantly'
    ],
    potentialImpact: [
      'Prolonged website downtime and lost customer revenue',
      'Reputational damage and broken service-level agreements (SLAs)',
      'Decoy tactic used to distract SOC teams while a separate breach occurs'
    ],
    prevention: [
      'Route traffic through Anycast cloud mitigation networks (Cloudflare, AWS Shield)',
      'Configure automated Layer 7 rate limiting and IP reputation filtering',
      'Implement auto-scaling infrastructure and load balancers'
    ],
    whatToDoIfAffected: [
      'Activate emergency DDoS scrubbing proxy routing via your CDN provider',
      'Filter malformed request headers or target URI endpoints at the WAF level',
      'Engage upstream ISP to drop traffic at the upstream border router (BGP Blackhole)'
    ]
  },
  {
    id: 'zero-day',
    name: 'Zero-Day Vulnerabilities',
    category: 'WEB',
    severity: 'CRITICAL',
    shortDefinition: 'A software security flaw that is unknown to the vendor, meaning zero days have passed since a fix was created, leaving systems exposed to exploitation.',
    howItOccurs: 'Advanced attackers or security researchers discover an unpatched memory safety bug or logic flaw in popular software (browsers, operating systems) and craft exploit code.',
    warningSigns: [
      'Unexplained system crashes or memory corruption anomalies',
      'Security vendor advisory alerts recommending emergency mitigations'
    ],
    potentialImpact: [
      'Remote Code Execution (RCE) without requiring user authentication',
      'Stealthy long-term espionage and persistence inside enterprise networks',
      'Widespread industry-wide supply chain vulnerability'
    ],
    prevention: [
      'Enable automated operating system and browser updates to patch flaws as soon as discovered',
      'Run applications in sandboxed, non-administrator standard user environments',
      'Deploy behavioral EDR that detects exploitation techniques rather than signatures'
    ],
    whatToDoIfAffected: [
      'Apply official vendor out-of-band security emergency patches immediately',
      'Temporarily disable the vulnerable feature or service if a patch is not yet available',
      'Audit endpoint forensic logs for suspicious process spawn trees'
    ]
  },
  {
    id: 'mitm',
    name: 'Man-in-the-Middle (MitM) Attacks',
    category: 'NETWORK',
    severity: 'MEDIUM',
    shortDefinition: 'An attack where the perpetrator secretly intercepts and relays communications between two parties who believe they are directly communicating with each other.',
    howItOccurs: 'Attackers create rogue Wi-Fi access points ("Evil Twin") in public venues or execute ARP poisoning on local unencrypted local area networks.',
    warningSigns: [
      'Browser displays severe SSL/TLS certificate mismatch warnings',
      'Connecting to public Wi-Fi networks that require no password or captive verification',
      'Unusually sluggish network connectivity with redirected URLs'
    ],
    potentialImpact: [
      'Interception of plaintext usernames, passwords, and session cookies',
      'Injection of malicious javascript advertisements or download prompts',
      'Altering transactions and emails in transit'
    ],
    prevention: [
      'Never ignore browser SSL/TLS certificate warnings',
      'Use a trusted encrypted VPN when connecting to public coffee shop Wi-Fi',
      'Enforce HTTP Strict Transport Security (HSTS) on web applications'
    ],
    whatToDoIfAffected: [
      'Disconnect from the untrusted network immediately',
      'Clear browser cache and session cookies',
      'Change any passwords entered while on the compromised network from a cellular connection'
    ]
  }
];
