export interface MetricDeepDive {
  source: string;
  sourceYear: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'POSITIVE IMPACT';
  rootCause: string;
  mitreMapping?: string[];
  keyInsight: string;
  countermeasures: string[];
}

export interface StatMetric {
  id: string;
  category: 'global' | 'industry' | 'vectors' | 'ransomware' | 'defense';
  value: string;
  numericTarget: number;
  suffix: string;
  prefix?: string;
  label: string;
  subtitle: string;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
  color: 'cyan' | 'purple' | 'emerald' | 'rose' | 'amber' | 'blue';
  deepDive: MetricDeepDive;
}

export interface IndustryCostItem {
  sector: string;
  avgCostMillion: number;
  costDisplay: string;
  riskRating: 'CRITICAL' | 'HIGH' | 'ELEVATED';
  primaryThreat: string;
  color: string;
}

export interface AttackVectorItem {
  name: string;
  percentage: number;
  avgBreachCost: string;
  meanTimeToIdentifyDays: number;
  description: string;
  color: string;
}

export interface TelemetryFeedEvent {
  id: string;
  timestamp: string;
  eventType: string;
  origin: string;
  targetSector: string;
  severity: 'CRIT' | 'HIGH' | 'WARN';
}

export const statisticsCategories = [
  { id: 'global', label: 'Global Overview', icon: 'Globe' },
  { id: 'industry', label: 'Industry Breach Costs', icon: 'DollarSign' },
  { id: 'vectors', label: 'Attack Vectors & Infiltration', icon: 'Crosshair' },
  { id: 'ransomware', label: 'Ransomware & Extortion', icon: 'ShieldAlert' },
  { id: 'defense', label: 'Defensive ROI & Containment', icon: 'ShieldCheck' },
] as const;

export const globalStatMetrics: StatMetric[] = [
  {
    id: 'human-error',
    category: 'global',
    value: '95%',
    numericTarget: 95,
    suffix: '%',
    label: 'Human Factor in Breaches',
    subtitle: 'Incidents where human deception, spear phishing, or misconfiguration was the root cause.',
    trend: '+4% vs prior year',
    trendDirection: 'up',
    color: 'rose',
    deepDive: {
      source: 'IBM Security / WEF Global Risks Report',
      sourceYear: '2024 Edition',
      severity: 'CRITICAL',
      rootCause: 'Social engineering leverages cognitive fatigue, emotional urgency, and authority impersonation rather than exploiting hard cryptographic flaws.',
      mitreMapping: ['T1566 - Phishing', 'T1204 - User Execution', 'T1598 - Phishing for Information'],
      keyInsight: 'Even with $10M+ in next-gen firewalls, a single employee entering credentials into a spoofed SSO portal bypasses outer perimeter defenses.',
      countermeasures: [
        'Enforce FIDO2 WebAuthn phishing-resistant hardware keys',
        'Deploy automated email link rewrites and sandbox detonation',
        'Implement monthly gamified micro-training simulations',
        'Establish dual-authorization workflows for wire transfers and credential updates'
      ]
    }
  },
  {
    id: 'records-exposed',
    category: 'global',
    value: '4.2B+',
    numericTarget: 4.2,
    suffix: 'B+',
    label: 'Records Compromised Annually',
    subtitle: 'Personally identifiable credentials, financial records, and medical data exposed in major leaks.',
    trend: '+18% year-over-year',
    trendDirection: 'up',
    color: 'purple',
    deepDive: {
      source: 'Identity Theft Resource Center (ITRC) & DBIR',
      sourceYear: '2024 Data',
      severity: 'CRITICAL',
      rootCause: 'Unsecured Elasticsearch clusters, cloud bucket misconfigurations, and third-party supplier supply chain leaks dump massive datasets onto dark web forums.',
      mitreMapping: ['T1530 - Data from Cloud Storage', 'T1552 - Unsecured Credentials'],
      keyInsight: 'Compromised records fuel credential stuffing botnets that hit consumer banking and SaaS logins at scale.',
      countermeasures: [
        'Mandate automated Cloud Security Posture Management (CSPM)',
        'Rotate API tokens and enforce zero public read access to cloud buckets',
        'Implement continuous dark-web leak monitoring for corporate domains',
        'Encrypt data-at-rest with customer-managed keys (CMK)'
      ]
    }
  },
  {
    id: 'attack-frequency',
    category: 'global',
    value: '39s',
    numericTarget: 39,
    suffix: 's',
    label: 'Attack Inception Cadence',
    subtitle: 'An automated malicious scanning or brute-force attempt occurs every 39 seconds globally.',
    trend: 'Continuous botnet velocity',
    trendDirection: 'neutral',
    color: 'cyan',
    deepDive: {
      source: 'Clark School of Engineering / University of Maryland Study',
      sourceYear: 'Telemetry Benchmark',
      severity: 'HIGH',
      rootCause: 'Automated threat reconnaissance tools (Shodan, masscan, Mirai variants) continuously sweep IPv4 and IPv6 ranges for open ports and default passwords.',
      mitreMapping: ['T1595 - Active Scanning', 'T1110 - Brute Force'],
      keyInsight: 'Attackers don\'t target specific small companies manually first; automated crawlers find vulnerable systems and sell access to ransomware syndicates.',
      countermeasures: [
        'Hide administrative portals (RDP, SSH, admin panels) behind Zero-Trust VPNs',
        'Enforce rate-limiting and geographic perimeter firewall blocks',
        'Disable default administrator usernames and deploy IP fail2ban blocks',
        'Keep external-facing services patched within 24-48 hours of CVE disclosure'
      ]
    }
  },
  {
    id: 'avg-breach-cost',
    category: 'global',
    value: '$4.88M',
    numericTarget: 4.88,
    prefix: '$',
    suffix: 'M',
    label: 'Global Average Breach Cost',
    subtitle: 'All-time high average cost encompassing forensic cleanup, legal penalties, and customer churn.',
    trend: '+10% surge over 2023',
    trendDirection: 'up',
    color: 'amber',
    deepDive: {
      source: 'IBM Cost of a Data Breach Report',
      sourceYear: '2024 Global Benchmark',
      severity: 'CRITICAL',
      rootCause: 'Prolonged dwell time, cloud complexity, regulatory compliance fines (GDPR, CCPA, HIPAA), and extensive reputational damage amplify expenses.',
      mitreMapping: ['T1486 - Data Encrypted for Impact', 'T1048 - Exfiltration Over Alternative Protocol'],
      keyInsight: 'The single biggest factor inflating costs is dwell time: breaches taking over 200 days to contain cost 34% more than rapid-response incidents.',
      countermeasures: [
        'Build and test Incident Response Playbooks semi-annually',
        'Deploy Managed Detection & Response (MDR) with 24/7 SOC coverage',
        'Maintain cyber insurance policies with clear forensic retainer agreements',
        'Isolate sensitive customer data into segmented micro-trust zones'
      ]
    }
  },
  {
    id: 'dwell-time',
    category: 'global',
    value: '277 Days',
    numericTarget: 277,
    suffix: ' Days',
    label: 'Mean Time to Identify & Contain',
    subtitle: 'Average time adversaries silently linger inside victim networks before detection and eviction.',
    trend: '-7 days vs 2022',
    trendDirection: 'down',
    color: 'blue',
    deepDive: {
      source: 'Ponemon Institute & Mandiant M-Trends',
      sourceYear: '2024 Intelligence',
      severity: 'HIGH',
      rootCause: 'Living-off-the-land (LotL) techniques where attackers use legitimate admin tools (PowerShell, WMI, PsExec) without generating traditional signature alerts.',
      mitreMapping: ['T1059 - Command and Scripting Interpreter', 'T1078 - Valid Accounts'],
      keyInsight: 'Attackers spend months mapping directory structures, identifying immutable backups, and staging sensitive data prior to detonation.',
      countermeasures: [
        'Deploy behavioral EDR/XDR with anomalous process tree detection',
        'Monitor lateral movement using honeypots and canary tokens',
        'Audit privileged service account logons and unusual off-hours activity',
        'Implement strict application allowlisting in server clusters'
      ]
    }
  },
  {
    id: 'new-malware',
    category: 'global',
    value: '560K+',
    numericTarget: 560,
    suffix: 'K+',
    label: 'New Threats Discovered Daily',
    subtitle: 'Polymorphic malware strains, trojans, infostealers, and malicious payloads detected each 24h.',
    trend: '+12% polymorphism increase',
    trendDirection: 'up',
    color: 'emerald',
    deepDive: {
      source: 'AV-TEST Institute & VirusTotal Telemetry',
      sourceYear: '2024 Live Aggregation',
      severity: 'HIGH',
      rootCause: 'Automated malware cryptors, AI-assisted code obfuscators, and Malware-as-a-Service (MaaS) platforms continuously compile unique hash variants.',
      mitreMapping: ['T1027 - Obfuscated Files or Information', 'T1204.002 - Malicious File'],
      keyInsight: 'Traditional signature-based antivirus cannot catch newly compiled zero-day strains without behavioral sandboxing and heuristic heuristics.',
      countermeasures: [
        'Block macro execution in downloaded office documents',
        'Utilize cloud detonation sandboxes on email gateways',
        'Enforce AppLocker / Windows Defender Application Control (WDAC)',
        'Inspect outbound command-and-control (C2) beacon traffic via DNS firewall'
      ]
    }
  }
];

export const industryCostsData: IndustryCostItem[] = [
  {
    sector: 'Healthcare & Clinical Services',
    avgCostMillion: 10.93,
    costDisplay: '$10.93M',
    riskRating: 'CRITICAL',
    primaryThreat: 'Ransomware extortion targeting life-support systems & protected patient health info (PHI)',
    color: '#ef4444'
  },
  {
    sector: 'Financial Services & Banking',
    avgCostMillion: 5.90,
    costDisplay: '$5.90M',
    riskRating: 'CRITICAL',
    primaryThreat: 'SWIFT wire fraud, credential stuffing against retail banking apps, and API token hijacking',
    color: '#f59e0b'
  },
  {
    sector: 'Pharmaceutical & Life Sciences',
    avgCostMillion: 5.01,
    costDisplay: '$5.01M',
    riskRating: 'HIGH',
    primaryThreat: 'State-sponsored espionage targeting drug formulas, clinical trials, and proprietary patents',
    color: '#a855f7'
  },
  {
    sector: 'Technology & Cloud SaaS',
    avgCostMillion: 4.66,
    costDisplay: '$4.66M',
    riskRating: 'HIGH',
    primaryThreat: 'Supply-chain dependency poisoning, source code leakage, and IAM role escalation',
    color: '#38bdf8'
  },
  {
    sector: 'Energy & Critical Infrastructure',
    avgCostMillion: 4.78,
    costDisplay: '$4.78M',
    riskRating: 'HIGH',
    primaryThreat: 'OT/SCADA industrial controller sabotage, unsegmented legacy PLCs, and grid disruption',
    color: '#3b82f6'
  },
  {
    sector: 'Higher Education & Universities',
    avgCostMillion: 3.65,
    costDisplay: '$3.65M',
    riskRating: 'ELEVATED',
    primaryThreat: 'Open network vulnerabilities, student credential theft, and decentralized IT server sprawling',
    color: '#10b981'
  },
  {
    sector: 'Retail & E-Commerce',
    avgCostMillion: 3.28,
    costDisplay: '$3.28M',
    riskRating: 'ELEVATED',
    primaryThreat: 'Magecart digital credit-card skimming scripts, loyalty account takeover, and POS malware',
    color: '#ec4899'
  }
];

export const attackVectorsData: AttackVectorItem[] = [
  {
    name: 'Phishing & Social Engineering',
    percentage: 36,
    avgBreachCost: '$4.76M',
    meanTimeToIdentifyDays: 295,
    description: 'Spear phishing, executive BEC (Business Email Compromise), SMS spoofing, and QR code quishing.',
    color: '#ef4444'
  },
  {
    name: 'Stolen or Compromised Credentials',
    percentage: 29,
    avgBreachCost: '$4.92M',
    meanTimeToIdentifyDays: 328,
    description: 'Password reuse, infostealer malware logs (RedLine, Lumma), and dark web credential dumps.',
    color: '#f59e0b'
  },
  {
    name: 'Cloud Infrastructure Misconfiguration',
    percentage: 15,
    avgBreachCost: '$4.41M',
    meanTimeToIdentifyDays: 251,
    description: 'Publicly exposed S3 buckets, overly permissive IAM wildcards, and unrotated developer access keys.',
    color: '#38bdf8'
  },
  {
    name: 'Known Software Vulnerabilities (CVE Exploits)',
    percentage: 14,
    avgBreachCost: '$4.58M',
    meanTimeToIdentifyDays: 242,
    description: 'Unpatched public-facing web servers, VPN firmware flaws, and zero-day zero-click exploit kits.',
    color: '#a855f7'
  },
  {
    name: 'Malicious or Negligent Insider Threats',
    percentage: 6,
    avgBreachCost: '$5.08M',
    meanTimeToIdentifyDays: 308,
    description: 'Disgruntled employees exfiltrating customer records, privilege abuse, or contractor oversight.',
    color: '#ec4899'
  }
];

export const ransomwareStatsData: StatMetric[] = [
  {
    id: 'orgs-hit',
    category: 'ransomware',
    value: '72%',
    numericTarget: 72,
    suffix: '%',
    label: 'Organizations Attacked by Ransomware',
    subtitle: 'Proportion of global organizations experiencing at least one attempted or executed ransomware attack.',
    trend: 'Record peak in double-extortion',
    trendDirection: 'up',
    color: 'rose',
    deepDive: {
      source: 'Sophos State of Ransomware Report',
      sourceYear: '2024 Global Survey',
      severity: 'CRITICAL',
      rootCause: 'Ransomware-as-a-Service (RaaS) affiliate models allow non-technical criminals to rent LockBit and BlackCat payloads.',
      mitreMapping: ['T1486 - Data Encrypted for Impact', 'T1490 - Inhibit System Recovery'],
      keyInsight: 'Attackers intentionally delete volume shadow copies (`vssadmin delete shadows`) before triggering encryption.',
      countermeasures: [
        'Enforce immutable 3-2-1 air-gapped offsite backup repositories',
        'Restrict local admin rights on all user workstations',
        'Block execution of scripting interpreters from temp directories',
        'Establish tested disaster recovery cold-site spin-up procedures'
      ]
    }
  },
  {
    id: 'avg-ransom',
    category: 'ransomware',
    value: '$1.54M',
    numericTarget: 1.54,
    prefix: '$',
    suffix: 'M',
    label: 'Average Ransom Demand Paid',
    subtitle: 'Average financial payout demanded by extortion syndicates, excluding business interruption losses.',
    trend: '+85% increase since 2023',
    trendDirection: 'up',
    color: 'amber',
    deepDive: {
      source: 'Chainalysis Crypto Crime Report',
      sourceYear: '2024 Telemetry',
      severity: 'CRITICAL',
      rootCause: 'Syndicates audit exfiltrated cyber insurance policies to match their ransom demands exactly to policy payout limits.',
      mitreMapping: ['T1486 - Data Encrypted for Impact'],
      keyInsight: 'Paying does not guarantee decryption keys will work: 46% of paying victims still suffered permanent data corruption.',
      countermeasures: [
        'Adopt zero-trust architecture to prevent lateral file server spread',
        'Do not store cyber insurance policy documents on unencrypted shares',
        'Report all incidents to local law enforcement (CISA, FBI Cyber Division)',
        'Maintain tested decrypter validation procedures'
      ]
    }
  },
  {
    id: 'downtime-days',
    category: 'ransomware',
    value: '21 Days',
    numericTarget: 21,
    suffix: ' Days',
    label: 'Average Operational Downtime',
    subtitle: 'Total duration required to safely wipe, restore, verify, and bring core services back online.',
    trend: 'Extended recovery verification',
    trendDirection: 'neutral',
    color: 'purple',
    deepDive: {
      source: 'Coveware Quarterly Ransomware Report',
      sourceYear: '2024 Industry Average',
      severity: 'HIGH',
      rootCause: 'Rebuilding domain controllers, sanitizing Active Directory, and validating backup integrity require meticulous forensic hygiene.',
      mitreMapping: ['T1489 - Service Stop'],
      keyInsight: 'Downtime costs (lost sales, brand damage, idle wages) frequently exceed the requested ransom amount by 10x.',
      countermeasures: [
        'Conduct bi-annual ransomware disaster recovery simulation drills',
        'Maintain bare-metal infrastructure re-imaging automation scripts',
        'Segment industrial SCADA networks strictly from corporate office LANs',
        'Establish alternate out-of-band communication channels for executive teams'
      ]
    }
  },
  {
    id: 'dual-extortion',
    category: 'ransomware',
    value: '84%',
    numericTarget: 84,
    suffix: '%',
    label: 'Dual Extortion Data Theft Rate',
    subtitle: 'Ransomware incidents where data was stolen and threatened with public leak before files were encrypted.',
    trend: 'Standard operating procedure',
    trendDirection: 'up',
    color: 'cyan',
    deepDive: {
      source: 'Unit 42 Threat Intelligence / Palo Alto',
      sourceYear: '2024 Threat Report',
      severity: 'CRITICAL',
      rootCause: 'Having good backups no longer neutralizes extortion because attackers threaten to publish proprietary customer secrets and IP.',
      mitreMapping: ['T1567 - Exfiltration Over Web Service', 'T1048 - Exfiltration Over Alternative Protocol'],
      keyInsight: 'Exfiltration tools like Rclone and MEGA are staged weeks before encryption bombs are triggered.',
      countermeasures: [
        'Implement strict Data Loss Prevention (DLP) for large outbound transfers',
        'Block unauthorized cloud storage uploading domains across company firewalls',
        'Tokenize and pseudonymize sensitive customer databases',
        'Monitor anomalous high-volume read activity on file shares'
      ]
    }
  }
];

export const defenseRoiData: StatMetric[] = [
  {
    id: 'ai-savings',
    category: 'defense',
    value: '$2.22M',
    numericTarget: 2.22,
    prefix: '$',
    suffix: 'M',
    label: 'Cost Saved with Security AI & Automation',
    subtitle: 'Difference in average breach costs between organizations with advanced AI defenses vs those without.',
    trend: 'Proven high defensive efficiency',
    trendDirection: 'down',
    color: 'emerald',
    deepDive: {
      source: 'IBM Cost of Data Breach Study',
      sourceYear: '2024 Metrics',
      severity: 'POSITIVE IMPACT',
      rootCause: 'AI-driven SIEM/SOAR platforms auto-isolate compromised endpoints and correlate telemetry in seconds rather than human hours.',
      mitreMapping: ['M1037 - Filter Network Traffic', 'M1049 - Antivirus/Antimalware'],
      keyInsight: 'Organizations with extensive AI security automation identified and contained breaches 99 days faster.',
      countermeasures: [
        'Implement automated SOAR playbooks for immediate token revocation',
        'Deploy machine-learning anomaly detection on user access baselines',
        'Integrate threat intelligence feeds directly into firewall drop lists',
        'Enable automated quarantine for suspicious email attachments'
      ]
    }
  },
  {
    id: 'mfa-block-rate',
    category: 'defense',
    value: '99.2%',
    numericTarget: 99.2,
    suffix: '%',
    label: 'Account Takeovers Blocked by MFA',
    subtitle: 'Effectiveness of Multi-Factor Authentication in stopping automated credential stuffing & spray attacks.',
    trend: 'Industry standard gold-standard',
    trendDirection: 'neutral',
    color: 'cyan',
    deepDive: {
      source: 'Microsoft Security Intelligence & CISA Guidance',
      sourceYear: '2024 Telemetry',
      severity: 'POSITIVE IMPACT',
      rootCause: 'Even when passwords leak in third-party dumps, possession of the second cryptographic verification token prevents account takeover.',
      mitreMapping: ['M1032 - Multi-Factor Authentication'],
      keyInsight: 'Phishing-resistant MFA (FIDO2 / WebAuthn) completely defeats modern adversary-in-the-middle (AiTM) reverse proxy phishing.',
      countermeasures: [
        'Deprecate insecure SMS and voice OTP in favor of TOTP or FIDO2 keys',
        'Enforce MFA for 100% of employees, contractors, and admin accounts',
        'Implement conditional access policies requiring trusted compliant devices',
        'Enable number-matching push notifications to stop MFA fatigue spam'
      ]
    }
  },
  {
    id: 'ir-dwell-reduction',
    category: 'defense',
    value: '-108 Days',
    numericTarget: 108,
    prefix: '-',
    suffix: ' Days',
    label: 'Faster Containment with Tested IR Plan',
    subtitle: 'Reduction in attacker dwell time achieved when organizations maintain and drill incident response teams.',
    trend: 'Dramatically lower business impact',
    trendDirection: 'down',
    color: 'blue',
    deepDive: {
      source: 'SANS Institute & Mandiant Incident Response',
      sourceYear: '2024 Benchmarking',
      severity: 'POSITIVE IMPACT',
      rootCause: 'Pre-established authority chains and pre-scripted containment procedures eliminate organizational panic and legal hesitation during an intrusion.',
      mitreMapping: ['M1050 - Incident Management'],
      keyInsight: 'Teams that practice tabletop cyber crisis scenarios respond smoothly without pulling cables or destroying forensic evidence.',
      countermeasures: [
        'Conduct quarterly executive and technical tabletop cyber attack drills',
        'Maintain pre-signed third-party digital forensics retainers',
        'Create out-of-band communication trees (Signal, dedicated conference lines)',
        'Document and practice immutable backup recovery procedures'
      ]
    }
  },
  {
    id: 'patch-efficiency',
    category: 'defense',
    value: '88%',
    numericTarget: 88,
    suffix: '%',
    label: 'Exploits Prevented by Timely Patching',
    subtitle: 'Vast majority of exploited vulnerabilities were known CVEs with security patches released over 30 days prior.',
    trend: 'Essential cyber hygiene pillar',
    trendDirection: 'neutral',
    color: 'purple',
    deepDive: {
      source: 'CISA Known Exploited Vulnerabilities (KEV) Catalog',
      sourceYear: '2024 Catalog Analytics',
      severity: 'POSITIVE IMPACT',
      rootCause: 'Threat actors reverse-engineer security patches published by vendors and weaponize exploits against unpatched public systems within 48 hours.',
      mitreMapping: ['M1051 - Update Software', 'T1190 - Exploit Public-Facing Application'],
      keyInsight: 'Automated vulnerability scanning combined with automated patch rings eliminates nearly 9 in 10 external perimeter attack opportunities.',
      countermeasures: [
        'Subscribe to the CISA Known Exploited Vulnerabilities (KEV) alert feed',
        'Enforce maximum 14-day SLA for critical Internet-facing vulnerabilities',
        'Automate OS and browser endpoint patch deployments across the fleet',
        'Decommission legacy unsupported servers and software stacks'
      ]
    }
  }
];

export const simulatedTelemetryEvents: TelemetryFeedEvent[] = [
  {
    id: 'evt-1',
    timestamp: 'JUST NOW',
    eventType: 'DDoS SYN Flood (480 Gbps)',
    origin: 'Eastern Europe / Mirai Botnet',
    targetSector: 'Financial Gateway',
    severity: 'CRIT'
  },
  {
    id: 'evt-2',
    timestamp: '12s ago',
    eventType: 'AiTM Phishing Reverse-Proxy',
    origin: 'South Asia / Evilginx2 Node',
    targetSector: 'Higher Education Portal',
    severity: 'HIGH'
  },
  {
    id: 'evt-3',
    timestamp: '28s ago',
    eventType: 'Credential Stuffing Burst (120k req/min)',
    origin: 'Tor Exit Cluster',
    targetSector: 'Retail E-Commerce',
    severity: 'HIGH'
  },
  {
    id: 'evt-4',
    timestamp: '45s ago',
    eventType: 'DNS Tunneling Exfiltration Attempt',
    origin: 'Internal Infected Host (Cobalt Strike)',
    targetSector: 'Healthcare Clinic',
    severity: 'CRIT'
  },
  {
    id: 'evt-5',
    timestamp: '1m ago',
    eventType: 'Automated Shodan Port 3389 RDP Sweep',
    origin: 'Anonymous VPS Range',
    targetSector: 'Manufacturing OT',
    severity: 'WARN'
  }
];

export interface RiskFactor {
  id: string;
  name: string;
  weight: number;
  costMultiplier: number;
  downtimeDays: number;
  description: string;
}

export interface EntityProfile {
  id: string;
  name: string;
  baseCost: number; // in USD
  baseDowntimeDays: number;
  description: string;
}

export const entityProfiles: EntityProfile[] = [
  {
    id: 'individual',
    name: 'Student / Individual User',
    baseCost: 1850,
    baseDowntimeDays: 3,
    description: 'Personal devices, digital identity, social accounts, and personal banking.'
  },
  {
    id: 'small-business',
    name: 'Small Business / Startup (< 50 staff)',
    baseCost: 145000,
    baseDowntimeDays: 12,
    description: 'Cloud apps, payment processing, client records, and company email systems.'
  },
  {
    id: 'mid-enterprise',
    name: 'Mid-Market / Growing Organization',
    baseCost: 1420000,
    baseDowntimeDays: 18,
    description: 'Multi-cloud infrastructure, proprietary databases, and distributed remote teams.'
  },
  {
    id: 'academic',
    name: 'University / Educational Institute',
    baseCost: 3650000,
    baseDowntimeDays: 24,
    description: 'Open campus Wi-Fi, research repositories, student PII, and legacy lab servers.'
  }
];

export const riskFactors: RiskFactor[] = [
  {
    id: 'no-mfa',
    name: 'No Multi-Factor Authentication (Single Passwords)',
    weight: 28,
    costMultiplier: 1.45,
    downtimeDays: 4,
    description: 'Leaves accounts defenseless against automated credential stuffing and infostealer malware.'
  },
  {
    id: 'reused-passwords',
    name: 'Password Reuse Across Multiple Portals',
    weight: 22,
    costMultiplier: 1.35,
    downtimeDays: 3,
    description: 'A single breach on an unverified site unlocks access to all other critical accounts.'
  },
  {
    id: 'delayed-patching',
    name: 'Delayed Software & OS Updates (> 30 Days)',
    weight: 24,
    costMultiplier: 1.4,
    downtimeDays: 5,
    description: 'Known vulnerabilities are automatically scanned and exploited by commercial exploit kits.'
  },
  {
    id: 'public-wifi',
    name: 'Frequent Public Wi-Fi Usage Without VPN',
    weight: 14,
    costMultiplier: 1.2,
    downtimeDays: 2,
    description: 'Exposes unencrypted local network traffic to rogue hotspot sniffing and DNS manipulation.'
  },
  {
    id: 'no-backups',
    name: 'No Isolated / Air-Gapped Offline Backups',
    weight: 30,
    costMultiplier: 1.6,
    downtimeDays: 10,
    description: 'Ransomware infection results in catastrophic unrecoverable permanent data destruction.'
  },
  {
    id: 'no-phishing-training',
    name: 'No Phishing Awareness & Suspicious Link Testing',
    weight: 18,
    costMultiplier: 1.25,
    downtimeDays: 3,
    description: 'Staff or users readily click urgent spear-phishing lures and download malicious attachments.'
  }
];
