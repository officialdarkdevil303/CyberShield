export interface AttackDetail {
  id: string;
  name: string;
  category: 'Social' | 'Malware' | 'Web' | 'Network' | 'Identity';
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  riskColor: string;
  shortDesc: string;
  detailedExplanation: string;
  howItWorks: string[];
  commonTargets: string[];
  realWorldImpact: string;
  preventionTip: string;
  preventionChecklist: string[];
  indicators: string[];
  icon: string;
}

export const attacksData: AttackDetail[] = [
  {
    id: 'phishing',
    name: 'Phishing Attacks',
    category: 'Social',
    riskLevel: 'CRITICAL',
    riskColor: 'rose',
    shortDesc: 'Deceptive messages and spoofed emails that trick victims into revealing sensitive credentials or downloading malicious payloads.',
    detailedExplanation: 'Phishing is the most widespread entry vector in cyber attacks. Attackers craft fraudulent emails, SMS messages (Smishing), or voice calls (Vishing) impersonating legitimate organizations such as banks, cloud providers, or internal IT departments to siphon credentials or session tokens.',
    howItWorks: [
      'Attacker registers lookalike domains (e.g. paypa1.com or company-portal-auth.com).',
      'Sends crafted deceptive emails conveying urgency, authority, or panic.',
      'Victim clicks a spoofed link leading to a fraudulent credential harvesting portal.',
      'Attacker captures passwords, OTPs, or deploys session hijacking payloads.'
    ],
    commonTargets: ['Corporate Employees', 'University Students', 'Online Banking Users', 'Healthcare Staff'],
    realWorldImpact: 'Responsible for over 85% of initial organizational breaches and billions in business email compromise losses worldwide.',
    preventionTip: 'Always verify sender email domain headers, use hardware-bound MFA (FIDO2/WebAuthn), and avoid clicking unsolicited links.',
    preventionChecklist: [
      'Inspect the full sender email header, not just the display name.',
      'Never input credentials on pages reached via email links—navigate directly via bookmark.',
      'Enforce phishing-resistant Multi-Factor Authentication (Security Keys/Passkeys).',
      'Use browser anti-phishing filters and automated email security gateways (DMARC/SPF/DKIM).'
    ],
    indicators: ['Urgent demands for action within 24 hours', 'Mismatched domain names', 'Generic greetings', 'Suspicious attachment extensions (.html, .iso, .exe)'],
    icon: 'MailWarning'
  },
  {
    id: 'malware',
    name: 'Malware & Trojans',
    category: 'Malware',
    riskLevel: 'CRITICAL',
    riskColor: 'rose',
    shortDesc: 'Malicious software designed to infiltrate, damage, or gain unauthorized access to computer systems and endpoints.',
    detailedExplanation: 'Malware is an umbrella term encompassing Trojans, worms, rootkits, and fileless code. Attackers distribute malware via infected downloads, compromised website scripts (drive-by downloads), or trojanized email attachments to establish persistent command-and-control access.',
    howItWorks: [
      'User downloads a trojanized file (e.g., pirated software, fake PDF, fake update installer).',
      'Malicious code executes in user or kernel space, bypassing weak perimeter controls.',
      'Malware creates persistence via registry keys, cron jobs, or scheduled services.',
      'Establishes outbound beaconing to an attacker-controlled Command & Control (C2) server.'
    ],
    commonTargets: ['Personal PCs & Laptops', 'Enterprise Endpoints', 'Point of Sale Terminals', 'Smartphones'],
    realWorldImpact: 'Massive data exfiltration, system corruption, botnet recruitment, and credential harvesting.',
    preventionTip: 'Deploy modern Next-Gen Antivirus (EDR), keep your operating system updated, and only run verified software.',
    preventionChecklist: [
      'Install reputable Endpoint Detection & Response (EDR) or antivirus tools.',
      'Enable automatic OS and software security patches.',
      'Refrain from downloading pirated software, cracked executables, or torrents.',
      'Use sandboxes to inspect suspicious executable files before running them.'
    ],
    indicators: ['Sudden system slowdown or high CPU usage', 'Unexpected background processes', 'Disabled antivirus services', 'Unauthorized browser redirects'],
    icon: 'Bug'
  },
  {
    id: 'ransomware',
    name: 'Ransomware',
    category: 'Malware',
    riskLevel: 'CRITICAL',
    riskColor: 'rose',
    shortDesc: 'Weaponized malware that encrypts files and holds critical operational data hostage for exorbitant cryptocurrency ransoms.',
    detailedExplanation: 'Ransomware actors infiltrate networks, elevate privileges, exfiltrate sensitive files (double extortion), and deploy military-grade encryption (e.g., AES-256 + RSA) across entire corporate file systems, demanding ransom in exchange for a decryption key.',
    howItWorks: [
      'Initial breach through compromised RDP credentials, phishing, or unpatched VPN vulnerabilities.',
      'Lateral movement across the local network to locate high-value databases and backup servers.',
      'Exfiltration of confidential data to blackmail extortion sites.',
      'Simultaneous encryption of all shared drives and display of ransom notes.'
    ],
    commonTargets: ['Hospitals & Healthcare', 'Critical Municipalities', 'School Districts & Universities', 'Financial Institutions'],
    realWorldImpact: 'Halts operational infrastructure, forces millions in recovery expenses, and endangers lives in healthcare environments.',
    preventionTip: 'Maintain immutable offline 3-2-1 backups and enforce strict network segmentation.',
    preventionChecklist: [
      'Implement the 3-2-1 backup strategy (3 copies, 2 media types, 1 immutable offline copy).',
      'Segment enterprise networks to restrict lateral movement between departments.',
      'Disable unnecessary remote access protocols like public-facing RDP.',
      'Regularly rehearse full system disaster recovery and restoration procedures.'
    ],
    indicators: ['Mass file renaming with weird extensions (.locked, .enc)', 'Ransom note text files on desktop', 'Inaccessible local network drives', 'High disk I/O and CPU spikes'],
    icon: 'Lock'
  },
  {
    id: 'sqli',
    name: 'SQL Injection (SQLi)',
    category: 'Web',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Exploitation of unsanitized database queries allowing attackers to view, modify, or delete sensitive backend database records.',
    detailedExplanation: 'SQL Injection occurs when untrusted user input is directly concatenated into a dynamic database query string. Attackers can bypass authentication forms, extract entire user databases, alter records, or even execute arbitrary operating system commands.',
    howItWorks: [
      'Web application accepts user input (e.g. login username field) without parameterized binding.',
      'Attacker submits crafted SQL syntax like "\' OR \'1\'=\'1" or UNION SELECT statements.',
      'The database engine executes the injected logic alongside the original query.',
      'Application returns confidential database records or grants administrative access.'
    ],
    commonTargets: ['E-commerce Databases', 'Web Authentication Portals', 'Student & Employee Portals', 'CRM & ERP Systems'],
    realWorldImpact: 'Massive leaks of millions of plain-text passwords, credit card numbers, and proprietary intellectual property.',
    preventionTip: 'Always use Parameterized Queries (Prepared Statements) or an ORM; never concatenate raw user input.',
    preventionChecklist: [
      'Use Prepared Statements and Parameterized Queries for all SQL database transactions.',
      'Apply Principle of Least Privilege to database connection user accounts.',
      'Deploy a Web Application Firewall (WAF) to detect common SQL injection patterns.',
      'Implement rigorous server-side input validation and type checking.'
    ],
    indicators: ['Unusual SQL syntax in web application query parameters', 'Unexpected database error messages on UI', 'High rate of 500 internal server errors'],
    icon: 'Database'
  },
  {
    id: 'ddos',
    name: 'DDoS (Distributed Denial of Service)',
    category: 'Network',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Overwhelming target servers or networks with massive floods of malicious traffic from coordinated botnets to knock them offline.',
    detailedExplanation: 'A DDoS attack utilizes a distributed army of compromised devices (botnets—ranging from hacked routers to IoT cameras) to flood target servers with volumetric traffic (UDP/NTP reflection) or exhaustion attacks (SYN floods, HTTP floods) until the service crashes.',
    howItWorks: [
      'Attacker commands a global botnet of infected IoT devices and servers.',
      'Simultaneously bombards target IP addresses with multi-gigabit traffic spikes.',
      'Network bandwidth and server memory become fully exhausted.',
      'Legitimate visitors are unable to access the web service or application.'
    ],
    commonTargets: ['Online Gaming Platforms', 'Government Web Portals', 'Financial & Payment Gateways', 'News Outlets'],
    realWorldImpact: 'Service downtime, millions of dollars in lost revenue, brand reputation loss, and distraction from secondary breaches.',
    preventionTip: 'Route traffic through Anycast DDoS mitigation services and configure automated rate limiting.',
    preventionChecklist: [
      'Use DDoS protection proxies and CDN networks (Cloudflare, AWS Shield, Akamai).',
      'Implement strict rate-limiting and SYN flood cookies on edge firewalls.',
      'Ensure scalable cloud server elasticity to absorb sudden traffic surges.',
      'Create redundant failover routing across multi-region infrastructure.'
    ],
    indicators: ['Sudden massive spike in inbound traffic from foreign IP pools', 'Extremely high server latency or 504 Gateway Timeout errors', 'Unresponsive DNS services'],
    icon: 'ServerCrash'
  },
  {
    id: 'mitm',
    name: 'Man-in-the-Middle (MitM)',
    category: 'Network',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Interception and eavesdropping of data transmissions between two communicating parties on insecure or rogue networks.',
    detailedExplanation: 'In a Man-in-the-Middle attack, the adversary secretly intercepts and relays communications between two parties who believe they are directly communicating with each other. This is prevalent on unsecured public Wi-Fi hotspots, through ARP spoofing, or DNS poisoning.',
    howItWorks: [
      'Attacker sets up an open rogue Wi-Fi access point (e.g. "Free_Airport_WiFi").',
      'Victim connects and transmits unencrypted or improperly validated network traffic.',
      'Attacker captures session cookies, login tokens, or injects malicious tracking scripts.',
      'Victim data is recorded without any visual warning on the device.'
    ],
    commonTargets: ['Public Wi-Fi Users at Cafes/Airports', 'Mobile App API Traffic', 'Unencrypted IoT Devices', 'Corporate Remote Workers'],
    realWorldImpact: 'Theft of active session cookies, financial account hijacking, and corporate data leakage.',
    preventionTip: 'Enforce HTTPS everywhere, use DNS-over-HTTPS, and always connect via an encrypted VPN on public networks.',
    preventionChecklist: [
      'Always utilize an encrypted VPN whenever connecting to public or untrusted Wi-Fi.',
      'Enforce HTTPS and HTTP Strict Transport Security (HSTS) on all web endpoints.',
      'Reject and never bypass invalid SSL/TLS certificate warnings on browsers.',
      'Disable automatic Wi-Fi connection and Bluetooth discovery on mobile devices.'
    ],
    indicators: ['Browser warnings regarding untrusted SSL/TLS certificates', 'Unexpected redirects to HTTP versions of websites', 'Duplicate Wi-Fi SSID names'],
    icon: 'Radio'
  },
  {
    id: 'passwords',
    name: 'Password Attacks & Spraying',
    category: 'Identity',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Techniques including dictionary attacks, credential stuffing, and password spraying used to compromise weak or reused credentials.',
    detailedExplanation: 'Password attacks target the human habit of password reuse. Attackers download leaked credential databases from previous breaches and systematically test them across thousands of other services (Credential Stuffing), or test a single common password against thousands of usernames (Password Spraying).',
    howItWorks: [
      'Attacker acquires leaked email/password dumps from previous breaches on dark web forums.',
      'Automated bots test these credentials across popular portals (Office 365, Banking, Social Media).',
      'Or attempts common passwords (e.g., "Company2024!") against entire corporate user lists.',
      'Gains access where users reused their passwords across accounts.'
    ],
    commonTargets: ['Corporate SSO Portals', 'Email Inboxes', 'Social Media Accounts', 'Cloud Infrastructure'],
    realWorldImpact: 'Full account takeover, unauthorized financial transfers, and impersonation of executives.',
    preventionTip: 'Use a password manager to generate unique 16+ character passwords and enforce MFA everywhere.',
    preventionChecklist: [
      'Never reuse passwords across different online services or accounts.',
      'Utilize a reputable password manager (Bitwarden, 1Password) for random generated keys.',
      'Enforce account lockout policies and intelligent CAPTCHA after consecutive failed logins.',
      'Check email addresses on breach notification platforms (HaveIBeenPwned).'
    ],
    indicators: ['Notification of login from unrecognized geographic location', 'Multiple failed login attempt emails', 'Sudden account lockout warnings'],
    icon: 'Key'
  },
  {
    id: 'socialeng',
    name: 'Social Engineering',
    category: 'Social',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Psychological manipulation of individuals into divulging confidential information or executing unauthorized actions.',
    detailedExplanation: 'Social engineering targets human psychology rather than software vulnerabilities. Attackers use pretexting (impersonating police, IT technicians, or executives), baiting (leaving infected USB drives in lobbies), and quid pro quo to bypass physical and digital security controls.',
    howItWorks: [
      'Attacker researches victims on LinkedIn and social media to understand organizational structure.',
      'Initiates contact via phone or chat pretending to be an IT admin or executive under pressure.',
      'Fabricates an urgent crisis requiring the victim to bypass standard verification protocols.',
      'Convinces the victim to share an MFA code, wire money, or provide remote screen access.'
    ],
    commonTargets: ['Help Desk & Support Agents', 'Executive Assistants', 'HR & Finance Teams', 'College Freshmen'],
    realWorldImpact: 'Bypasses millions of dollars in technological defenses through simple phone calls and manipulation.',
    preventionTip: 'Establish strict multi-channel verification policies and foster a security culture where questioning authority is encouraged.',
    preventionChecklist: [
      'Always verify unusual or urgent financial requests through an independent, secondary communication channel.',
      'Never reveal passwords, MFA codes, or internal secrets over the phone.',
      'Never plug in unknown USB flash drives found in public places.',
      'Train employees and students to identify high-pressure psychological persuasion tactics.'
    ],
    indicators: ['Extreme urgency or insistence on bypassing standard procedures', 'Emotional appeals, intimidation, or flattery from unknown contacts', 'Unsolicited offers of technical help'],
    icon: 'Users'
  },
  {
    id: 'zeroday',
    name: 'Zero-Day Exploits',
    category: 'Web',
    riskLevel: 'CRITICAL',
    riskColor: 'rose',
    shortDesc: 'Attacks targeting software vulnerabilities unknown to the vendor and for which no official patch yet exists.',
    detailedExplanation: 'A Zero-Day vulnerability is an undiscovered software bug. Because developers have had zero days to fix it, attackers who discover it can craft exploits that bypass conventional signature-based security tools until the vendor releases an emergency security update.',
    howItWorks: [
      'Advanced threat actors or researchers discover an unpatched memory or logic flaw in popular software.',
      'Attackers develop custom exploit code to achieve remote code execution without user warning.',
      'The exploit is deployed in targeted operations against high-value systems.',
      'The vulnerability remains effective until security analysts isolate the behavior and the vendor patches it.'
    ],
    commonTargets: ['Operating Systems (Windows, iOS, Linux)', 'Web Browsers (Chrome, Safari)', 'VPN Appliances', 'Hypervisors'],
    realWorldImpact: 'Stealthy espionage, full device control without user interaction (zero-click exploits), and infrastructure compromise.',
    preventionTip: 'Apply defense-in-depth, behavioral threat detection, and install security patches immediately upon release.',
    preventionChecklist: [
      'Enable automated updates across all operating systems and software applications.',
      'Utilize behavioral heuristics and AI-based anomaly detection rather than static signatures.',
      'Implement strict application whitelisting and sandboxing.',
      'Minimize attack surface by uninstalling unnecessary software and legacy services.'
    ],
    indicators: ['Unexplained system crashes or kernel panics', 'Unusual network connections initiated by trusted applications', 'Behavioral alerts from EDR agents'],
    icon: 'ShieldAlert'
  },
  {
    id: 'spyware',
    name: 'Spyware & Keyloggers',
    category: 'Malware',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Stealthy software that monitors user activities, logs keystrokes, records microphones/cameras, and exfiltrates private data.',
    detailedExplanation: 'Spyware operates silently in the background without user consent. It captures every keyboard stroke (recording passwords and credit cards as they are typed), takes periodic screen captures, and transmits sensitive personal information back to the attacker.',
    howItWorks: [
      'Infiltrates devices disguised as utility apps, browser extensions, or bundled software.',
      'Hooks into operating system input APIs to capture low-level keyboard interrupts.',
      'Monitors clipboard contents for copied passwords, cryptocurrency addresses, and tokens.',
      'Uploads encrypted telemetry logs to remote servers at scheduled intervals.'
    ],
    commonTargets: ['Personal Smartphones', 'Workstations', 'Crypto Wallet Owners', 'Journalists & Activists'],
    realWorldImpact: 'Severe invasion of privacy, loss of confidential communications, and financial wallet drain.',
    preventionTip: 'Regularly audit app permissions, review browser extensions, and run deep endpoint security scans.',
    preventionChecklist: [
      'Audit and remove unused or untrusted browser extensions.',
      'Review smartphone permissions for microphone, camera, and accessibility access.',
      'Use virtual on-screen keyboards for sensitive transactions if physical machine integrity is uncertain.',
      'Keep mobile operating systems updated to modern versions with camera/mic indicators.'
    ],
    indicators: ['Camera indicator light turning on unexpectedly', 'Rapid battery drain on smartphones', 'High background data consumption', 'Keyboard input lag'],
    icon: 'Eye'
  },
  {
    id: 'bruteforce',
    name: 'Brute Force & Dictionary Attacks',
    category: 'Identity',
    riskLevel: 'MEDIUM',
    riskColor: 'cyan',
    shortDesc: 'Automated trial-and-error attempts to guess passwords, encryption keys, or hidden URLs through sheer computational repetition.',
    detailedExplanation: 'Brute force attacks use automated scripts to try millions of possible character combinations until the correct password is found. With modern GPU clusters, short or predictable passwords can be cracked in seconds unless rate limiting and lockout safeguards are active.',
    howItWorks: [
      'Attacker identifies an unprotected login endpoint or encrypted archive.',
      'Launches automated tools (e.g. Hashcat, Hydra) testing millions of password hashes per second.',
      'Cycles through dictionaries of commonly used passwords, substitutions, and rule-based variations.',
      'Cracks the password if it lacks sufficient entropy.'
    ],
    commonTargets: ['SSH & RDP Remote Access Ports', 'WordPress Admin Logins', 'Password-Protected Zip Archives', 'API Endpoints'],
    realWorldImpact: 'Unauthorized server access, ransomware deployment on exposed servers, and database tampering.',
    preventionTip: 'Implement account lockouts, IP rate-limiting, CAPTCHAs, and use long passphrases (16+ chars).',
    preventionChecklist: [
      'Enforce progressive rate-limiting and temporary account lockouts after 5 failed attempts.',
      'Use passphrases with at least 15+ characters to make computational cracking mathematically infeasible.',
      'Deploy Cloudflare or fail2ban to automatically block repeated failed IP addresses.',
      'Disable password-based SSH authentication in favor of cryptographic SSH keys.'
    ],
    indicators: ['Log files flooded with hundreds of rapid authentication failures', 'High CPU utilization on authentication services', 'Lockout alerts triggered on admin accounts'],
    icon: 'Cpu'
  },
  {
    id: 'xss',
    name: 'Cross-Site Scripting (XSS)',
    category: 'Web',
    riskLevel: 'HIGH',
    riskColor: 'amber',
    shortDesc: 'Injection of malicious client-side scripts into trusted websites, executing inside the victim\'s browser session.',
    detailedExplanation: 'XSS occurs when a web application includes unvalidated and unescaped user input within its rendered HTML pages. When another user views the page, the injected JavaScript executes within their browser context, stealing session cookies, auth tokens, or rewriting the page content.',
    howItWorks: [
      'Attacker submits malicious JavaScript code into a public comment section, forum, or profile bio.',
      'The server stores this script in the database without sanitization (Stored XSS).',
      'When legitimate users load the forum thread, their browser parses and executes the injected script.',
      'The script reads document.cookie and sends the user\'s active session token to the attacker.'
    ],
    commonTargets: ['Social Media Platforms', 'Discussion Forums', 'Webmail Clients', 'Customer Portals'],
    realWorldImpact: 'Session hijacking, account takeover without knowing passwords, and defacement of web applications.',
    preventionTip: 'Contextually encode all user-supplied data before rendering, and implement a strict Content Security Policy (CSP).',
    preventionChecklist: [
      'Contextually encode all dynamic user input (HTML entity encoding, JavaScript escaping).',
      'Deploy a strict Content Security Policy (CSP) header prohibiting inline script execution.',
      'Store sensitive session cookies with the HttpOnly flag to prevent JavaScript access.',
      'Use modern frontend frameworks (React, Angular) that automatically escape HTML by default.'
    ],
    indicators: ['Unexpected JavaScript popup alerts on web forms', 'Unauthorized actions executed from user profile', 'CSP violation error logs in browser console'],
    icon: 'Code2'
  }
];
