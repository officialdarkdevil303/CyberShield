export interface AttackStage {
  id: string;
  name: 'TARGET' | 'ENTRY POINT' | 'INITIAL ACCESS' | 'SYSTEM IMPACT' | 'DEFENSE';
  title: string;
  description: string;
  technicalMechanism: string;
  warningSigns: string[];
  countermeasure: string;
}

export interface AttackSimulation {
  id: string;
  name: string;
  category: string;
  badgeColor: 'rose' | 'purple' | 'amber' | 'cyan';
  icon: string;
  summary: string;
  difficultyToDefend: 'MODERATE' | 'HIGH' | 'CRITICAL';
  stages: AttackStage[];
}

export const ATTACK_SIMULATIONS: AttackSimulation[] = [
  {
    id: 'phishing',
    name: 'Credential Phishing',
    category: 'Social Engineering & Web',
    badgeColor: 'rose',
    icon: 'Fish',
    summary: 'A deceptive communication mimicking a trusted bank or employer to harvest user login credentials.',
    difficultyToDefend: 'MODERATE',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Target Profiling & Reconnaissance',
        description: 'Attackers identify employee email patterns or consumer bank customer bases via public domain lookups.',
        technicalMechanism: 'Scrapes OSINT sources, corporate directory formats (first.last@company.com), and common SaaS portals.',
        warningSigns: ['Unsolicited communications from external domains', 'Generic greetings or mismatched recipient names'],
        countermeasure: 'Email gateway filtering, SPF/DKIM/DMARC records, and reduced public employee email visibility.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Deceptive Lure Delivery',
        description: 'An urgent SMS or email arrives claiming "Account Suspended: Immediate Verification Required".',
        technicalMechanism: 'Uses typosquatted domains (e.g. `paypa1-security.xyz`) and artificial urgency triggers to bypass rational skepticism.',
        warningSigns: ['Sense of extreme urgency ("within 4 hours")', 'Lookalike spelling in sender email address', 'Mismatched button link URL'],
        countermeasure: 'Hover over hyperlinks to preview destination URL; never click unverified links in urgent messages.'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Credential Harvesting Page',
        description: 'The victim clicks the link and arrives at a pixel-perfect replica of their authentic login portal.',
        technicalMechanism: 'Cloned HTML/CSS login form with backend script that immediately captures username, password, and SMS OTP tokens in real time.',
        warningSigns: ['Browser URL bar lacks official domain', 'Password manager refuses to auto-fill (domain mismatch)', 'Suspicious TLD (.xyz, .top)'],
        countermeasure: 'Hardware FIDO2 / WebAuthn MFA keys (cryptographically bound to legitimate origin domains, neutralizing cloned sites).'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'Unauthorized Account Session',
        description: 'Attacker leverages captured credentials to log into authentic services and access private records or funds.',
        technicalMechanism: 'Replays stolen session cookies or credentials via automated proxies to establish persistence and exfiltrate data.',
        warningSigns: ['New login alerts from unfamiliar IP addresses/locations', 'Unexpected password reset notifications', 'Unrecognized mailbox forwarding rules'],
        countermeasure: 'Continuous adaptive risk-based authentication, conditional access policies, and automated session revocation upon anomaly detection.'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Rapid Containment & Remediation',
        description: 'Security protocols isolate compromised account, reset credentials, and purge malicious mailbox rules.',
        technicalMechanism: 'Revokes all active OAuth refresh tokens, enforces master password reset, and audits session logs for data access scope.',
        warningSigns: ['Residual forwarding rules in mailbox settings', 'Connected 3rd-party app permissions'],
        countermeasure: 'Immediate credential rotation from a known clean device, multi-factor authentication re-enrollment, and security audit log review.'
      }
    ]
  },
  {
    id: 'ransomware',
    name: 'Ransomware Extortion',
    category: 'Malware & Cryptography',
    badgeColor: 'rose',
    icon: 'Lock',
    summary: 'Malicious software that encrypts business-critical files and demands cryptocurrency payment for decryption keys.',
    difficultyToDefend: 'CRITICAL',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Initial Vulnerability Scanning',
        description: 'Attackers scan IP ranges for exposed Remote Desktop (RDP) ports, unpatched VPN appliances, or weak perimeter credentials.',
        technicalMechanism: 'Automated mass-scanning tools (e.g. Shodan, Masscan) detect vulnerable open ports (3389, 443) and outdated firmware.',
        warningSigns: ['Spike in failed remote login attempts on firewalls', 'Port probing alerts in network intrusion detection logs'],
        countermeasure: 'Disable public RDP exposure, mandate VPN with MFA, and apply automated patch management to all perimeter gateways.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Malicious Payload Ingress',
        description: 'Payload is delivered via weaponized email document (macro), unpatched perimeter exploit, or pirated software installer.',
        technicalMechanism: 'Executes obfuscated PowerShell or VBScript scripts in-memory to evade signature-based antivirus scanning.',
        warningSigns: ['Office document prompting user to "Enable Macros / Content"', 'Unexpected background PowerShell process execution'],
        countermeasure: 'Block untrusted macros via Group Policy, enable Endpoint Detection & Response (EDR) behavioral monitoring.'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Lateral Movement & Privilege Escalation',
        description: 'The malware harvests local memory credentials to compromise domain administrator accounts across the network.',
        technicalMechanism: 'Utilizes tools like Mimikatz or Pass-the-Hash techniques to escalate privileges and map accessible network shared drives.',
        warningSigns: ['Unusual administrative tool execution', 'Lateral SMB traffic between unrelated internal workstations'],
        countermeasure: 'Network micro-segmentation, Least Privilege Access controls, and LAPS (Local Administrator Password Solution).'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'High-Speed File Encryption & Extortion Note',
        description: 'Files across local drives and network shares are encrypted with AES-256 / RSA-4096 algorithms, appending custom extensions.',
        technicalMechanism: 'Deletes Volume Shadow Copies (`vssadmin delete shadows`), terminates backup services, and displays ransom ransom.txt.',
        warningSigns: ['Sudden spike in CPU and disk write activity', 'File extensions renaming rapidly (e.g. `.locked`)', 'Volume shadow copy deletion commands'],
        countermeasure: 'Immutable, air-gapped offsite backup snapshots (3-2-1 backup rule) that cannot be altered or encrypted by network actors.'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Isolation & Bare-Metal Backup Restoration',
        description: 'Infected endpoints are isolated from network, malware artifacts purged, and data restored from clean immutable backups.',
        technicalMechanism: 'Network quarantine via EDR sensor, forensic timeline extraction, re-imaging of compromised OS, and verified snapshot rollback.',
        warningSigns: ['Dormant persistence scripts or backdoors on adjacent machines'],
        countermeasure: 'Regular tested backup restoration drills, zero-trust network segmentation, and incident response runbook execution.'
      }
    ]
  },
  {
    id: 'password_attack',
    name: 'Credential Stuffing & Brute Force',
    category: 'Authentication & Identity',
    badgeColor: 'amber',
    icon: 'Key',
    summary: 'Automated bots testing millions of leaked username/password combos across different web platforms.',
    difficultyToDefend: 'MODERATE',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Compilation of Leaked Credential Dumps',
        description: 'Attackers acquire billions of leaked email/password combinations published from third-party data breaches on underground forums.',
        technicalMechanism: 'Parses "combo lists" (`email:password` formats) originating from old unhashed or poorly hashed database breaches.',
        warningSigns: ['Notifications from services like HaveIBeenPwned that your email was in a breach'],
        countermeasure: 'Never reuse passwords across multiple sites; use a password manager to generate unique 16+ character passphrases.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Distributed Botnet Proxy Infrastructure',
        description: 'Attackers route automated login attempts through thousands of rotating residential IP addresses to bypass basic rate limits.',
        technicalMechanism: 'Configures credential stuffing suites (e.g. OpenBullet, Sentry MBA) with rotating proxy pools targeting `/api/login` endpoints.',
        warningSigns: ['High volume of distributed login failures across distinct IP ranges in server access logs'],
        countermeasure: 'Web Application Firewall (WAF) bot management, CAPTCHA challenges, and IP reputation filtering.'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Successful Password Match',
        description: 'When a user has reused their breached password on a new site, the automated bot registers a successful login.',
        technicalMechanism: 'API returns HTTP 200 OK with valid authorization bearer token or session cookie.',
        warningSigns: ['SMS or email alert: "Login from unfamiliar device or browser"', 'MFA push prompt when you did not attempt to log in'],
        countermeasure: 'Mandatory Multi-Factor Authentication (MFA); even with a matching password, the attacker cannot complete the second factor.'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'Account Takeover (ATO) & Value Extraction',
        description: 'Attacker accesses saved payment cards, gift card balances, loyalty points, or changes account recovery email.',
        technicalMechanism: 'Automated scripts immediately drain stored wallet balances, export personal contact records, or lock out the real owner.',
        warningSigns: ['Unrecognized purchases or transfer receipts', 'Password change confirmation emails not requested by you'],
        countermeasure: 'Step-up authentication required for high-risk actions (changing email, transferring funds, viewing raw card numbers).'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Credential Invalidation & Account Recovery',
        description: 'Platform detects anomalous account access, locks the profile, and forces multi-factor identity re-verification.',
        technicalMechanism: 'Automated risk engine flags impossible travel velocity, invalidates current session tokens, and prompts out-of-band identity check.',
        warningSigns: ['Security notifications requesting self-service unlock'],
        countermeasure: 'Enable biometric or hardware-backed 2FA, use unique passphrases, and check breach notification tools regularly.'
      }
    ]
  },
  {
    id: 'social_engineering',
    name: 'Social Engineering & Impersonation',
    category: 'Human Psychology & Manipulation',
    badgeColor: 'purple',
    icon: 'Users',
    summary: 'Psychological manipulation tricking individuals into handing over confidential information or authorizing fraudulent transactions.',
    difficultyToDefend: 'HIGH',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Target Profiling & Hierarchy Mapping',
        description: 'Scammers research corporate organizational charts on LinkedIn to identify executives, accountants, or HR personnel.',
        technicalMechanism: 'Identifies reporting relationships, vacation schedules from social posts, and vendor payment relationship patterns.',
        warningSigns: ['Public social media posts detailing internal office projects or upcoming travel'],
        countermeasure: 'Security awareness training regarding personal digital footprint and company social media disclosure policies.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Authority Pretext & Fabricated Crisis',
        description: 'Scammer contacts victim posing as the CEO, IT Helpdesk, or legal counsel demanding immediate action.',
        technicalMechanism: 'Uses spoofed caller ID (vishing), deceptive email display names, or deepfake audio clone of executive voice.',
        warningSigns: ['Insistence on secrecy or bypassing standard approval procedures', 'Extreme urgency ("close this confidential deal today")'],
        countermeasure: 'Strict verification protocols: Always verify unusual payment requests via a known internal secondary channel.'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Psychological Compliance',
        description: 'Victim feels intimidated by executive authority or worried about penalties, agreeing to assist with the request.',
        technicalMechanism: 'Exploits cognitive biases: Authority bias, fear of negative consequences, and desire to be helpful.',
        warningSigns: ['Request to buy gift cards, wire funds to unfamiliar accounts, or read back SMS verification codes'],
        countermeasure: 'A security culture where employees are praised, not penalized, for pausing and questioning suspicious executive requests.'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'Fraudulent Transfer or Credential Disclosure',
        description: 'Victim executes an unauthorized wire transfer or provides single-sign-on credentials to the scammer.',
        technicalMechanism: 'Funds are wired to mule accounts and instantly converted to untraceable cryptocurrency or offshore accounts.',
        warningSigns: ['Immediate loss of funds, unexpected bank transaction alerts, unauthorized account login records'],
        countermeasure: 'Dual-authorization requirement for all wire transfers above established thresholds; dual-custody approval workflows.'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Incident Escalation & Financial Recall',
        description: 'Organization contacts banking partner within the "golden hour" to initiate wire fraud recall procedures.',
        technicalMechanism: 'Notifies bank fraud desk, contacts law enforcement (IC3 / FBI), revokes compromised user access, and updates defense filters.',
        warningSigns: ['Follow-up calls from same scammer attempting secondary extraction'],
        countermeasure: 'Comprehensive institutional phishing and social-engineering simulations, clear escalation pathways, and verification checklists.'
      }
    ]
  },
  {
    id: 'ddos',
    name: 'Distributed Denial of Service (DDoS)',
    category: 'Network & Availability',
    badgeColor: 'cyan',
    icon: 'Radio',
    summary: 'Overwhelming a web server or network with a massive flood of coordinated traffic from compromised IoT botnets.',
    difficultyToDefend: 'HIGH',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Botnet Assembly & Asset Reconnaissance',
        description: 'Attackers compromise thousands of vulnerable smart home devices (cameras, routers) with default passwords to build a botnet army.',
        technicalMechanism: 'Scans public internet with malware (e.g. Mirai) that attempts default credentials (`admin:admin`) on IoT Telnet/SSH ports.',
        warningSigns: ['Unsecured smart devices with factory default passwords connected directly to the internet'],
        countermeasure: 'Change default credentials on all IoT hardware, update router firmware, and isolate smart devices on dedicated VLANs.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Command & Control (C2) Signal Execution',
        description: 'Botmaster sends a single command instructing all 50,000+ zombie devices to flood the target website simultaneously.',
        technicalMechanism: 'Uses IRC, HTTP, or peer-to-peer C2 channels to dispatch attack vector commands (SYN flood, UDP amplification, HTTP flood).',
        warningSigns: ['Sudden spike in outbound traffic from compromised local IoT hardware'],
        countermeasure: 'Network egress filtering and DNS sinkholing of known command-and-control server domains.'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Network Bandwidth Saturation',
        description: 'Massive volume of spoofed packets (hundreds of Gigabits/sec) saturates the target internet connection pipes.',
        technicalMechanism: 'UDP amplification exploits misconfigured DNS/NTP servers to reflect and multiply attack volume by up to 50x.',
        warningSigns: ['Target router CPU maxes at 100%', 'Packet loss climbs above 90%', 'Server stops responding to external pings'],
        countermeasure: 'Anycast DNS routing and multi-Terabit cloud DDoS mitigation scrubbing centers (e.g. Cloudflare, AWS Shield).'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'Application & Server Outage',
        description: 'Legitimate customers cannot access the website; web servers crash under resource exhaustion.',
        technicalMechanism: 'HTTP Layer 7 floods exhaust database connection pools and web server worker threads, throwing HTTP 502/504 errors.',
        warningSigns: ['Website displays "Connection Timed Out" or "Gateway Timeout"', 'Services become completely unreachable'],
        countermeasure: 'Layer 7 rate limiting, Web Application Firewall challenge pages (JS / CAPTCHA challenge), and auto-scaling server infrastructure.'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Traffic Scrubbing & Automated Mitigation',
        description: 'DDoS mitigation cloud detects abnormal traffic patterns, scrubs malicious packets, and forwards only legitimate requests.',
        technicalMechanism: 'BGP Anycast routing diverts flood across global points of presence; algorithmic packet inspection drops malformed headers.',
        warningSigns: ['Temporary latency spike during traffic diversion'],
        countermeasure: 'Always route public web traffic through a reputable CDN/DDoS mitigation provider with unmetered attack absorption capacity.'
      }
    ]
  },
  {
    id: 'malware',
    name: 'Trojan / Spyware Infection',
    category: 'Endpoint & Device Security',
    badgeColor: 'rose',
    icon: 'Bug',
    summary: 'Covert malicious software disguised as legitimate utilities that silently logs keystrokes, steals files, and accesses webcams.',
    difficultyToDefend: 'HIGH',
    stages: [
      {
        id: 'stage-1',
        name: 'TARGET',
        title: 'Trojan Bundling & Masquerading',
        description: 'Attackers disguise malware as a popular free game crack, video converter, PDF utility, or torrent download.',
        technicalMechanism: 'Bundles payload inside legitimate installer using wrappers; signs executable with stolen or self-generated digital certificate.',
        warningSigns: ['Software downloaded from unverified third-party forum or torrent site', 'Installer asks for administrator permissions'],
        countermeasure: 'Download software exclusively from official vendor repositories and verified app stores; verify digital signatures.'
      },
      {
        id: 'stage-2',
        name: 'ENTRY POINT',
        title: 'Execution & Security Disabling',
        description: 'User launches installer; malware executes silently in background while displaying a decoy loading screen.',
        technicalMechanism: 'Adds registry exclusions to Windows Defender, alters firewall rules, and creates scheduled tasks for persistence.',
        warningSigns: ['Antivirus software turns off unexpectedly', 'Browser settings or default search engine changes without permission'],
        countermeasure: 'Run user accounts without administrator privileges (Standard User); enforce User Account Control (UAC).'
      },
      {
        id: 'stage-3',
        name: 'INITIAL ACCESS',
        title: 'Persistence & Keylogger Hooking',
        description: 'Malware hooks into the operating system keyboard API to record every key pressed, including passwords and banking details.',
        technicalMechanism: 'Installs low-level Windows API hooks (`SetWindowsHookEx`) to intercept keystrokes and take periodic screen captures.',
        warningSigns: ['High background disk/network activity when computer is idle', 'Webcam indicator light turns on unexpectedly'],
        countermeasure: 'Modern EDR / anti-malware tools that monitor behavioral API hooking and memory injection in real time.'
      },
      {
        id: 'stage-4',
        name: 'SYSTEM IMPACT',
        title: 'Covert Data Exfiltration to C2 Server',
        description: 'Stolen passwords, browser session cookies, documents, and screen captures are encrypted and uploaded to the attacker.',
        technicalMechanism: 'Exfiltrates compressed archive via encrypted HTTPS/DNS tunneling to avoid perimeter firewall inspection.',
        warningSigns: ['Unexplained outbound network connections to unfamiliar foreign IP addresses', 'Account logins from strange locations'],
        countermeasure: 'Strict outbound firewall rules, DNS monitoring for anomalous domain query spikes, and password managers.'
      },
      {
        id: 'stage-5',
        name: 'DEFENSE',
        title: 'Malware Quarantine & Full System Cleanse',
        description: 'Anti-malware software detects behavioral signatures, terminates malicious processes, and purges registry persistence keys.',
        technicalMechanism: 'Kills rogue process handles, deletes startup registry entries, and restores modified host file and firewall policies.',
        warningSigns: ['System stability issues during cleanup'],
        countermeasure: 'Boot into Safe Mode for deep offline anti-rootkit scanning, rotate all saved passwords from a separate clean device.'
      }
    ]
  }
];
