export interface ThreatMetric {
  name: string;
  level: 'ELEVATED' | 'HIGH' | 'CRITICAL' | 'MODERATE';
  percentage: number;
  color: string;
  change24h: string;
  activeVectors: string;
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  type: string;
  source: string;
  target: string;
  action: 'BLOCKED' | 'INTERCEPTED' | 'MITIGATED' | 'ISOLATED';
  severity: 'LOW' | 'MED' | 'HIGH' | 'CRIT';
}

export const threatMetrics: ThreatMetric[] = [
  {
    name: 'Phishing Campaigns',
    level: 'CRITICAL',
    percentage: 89,
    color: 'rose',
    change24h: '+14.2%',
    activeVectors: 'Generative AI Spearphishing, QR-Code Phishing (Quishing)'
  },
  {
    name: 'Malware & Infostealers',
    level: 'HIGH',
    percentage: 76,
    color: 'amber',
    change24h: '+8.7%',
    activeVectors: 'Browser Cookie Stealers, Fake Software Installers'
  },
  {
    name: 'Ransomware Operations',
    level: 'CRITICAL',
    percentage: 92,
    color: 'rose',
    change24h: '+21.5%',
    activeVectors: 'Double Extortion, Unpatched Edge VPN Exploits'
  },
  {
    name: 'DDoS & Botnet Floods',
    level: 'HIGH',
    percentage: 71,
    color: 'blue',
    change24h: '-3.1%',
    activeVectors: 'Volumetric UDP Reflection, Mirai-variant IoT Botnets'
  },
  {
    name: 'Credential Stuffing',
    level: 'ELEVATED',
    percentage: 84,
    color: 'purple',
    change24h: '+6.4%',
    activeVectors: 'Automated Dark-Web Breach Replay, SSO Brute Force'
  },
  {
    name: 'Zero-Day Vulnerabilities',
    level: 'HIGH',
    percentage: 68,
    color: 'cyan',
    change24h: '+12.0%',
    activeVectors: 'Unauthenticated Remote Code Execution in Web Gateways'
  }
];

export const sampleTelemetryLogs: TelemetryLog[] = [
  { id: 'LOG-991', timestamp: '13:49:12', type: 'Phishing Gateway', source: '185.220.101.5', target: 'SSO Auth Portal', action: 'BLOCKED', severity: 'CRIT' },
  { id: 'LOG-992', timestamp: '13:49:05', type: 'SQLi Probe', source: '45.154.255.89', target: '/api/v1/users', action: 'MITIGATED', severity: 'HIGH' },
  { id: 'LOG-993', timestamp: '13:48:58', type: 'Credential Stuffing', source: '194.26.29.112', target: 'IMAP Service', action: 'BLOCKED', severity: 'HIGH' },
  { id: 'LOG-994', timestamp: '13:48:42', type: 'Ransomware Sandbox', source: 'Suspicious Attachment', target: 'Endpoint #419', action: 'ISOLATED', severity: 'CRIT' },
  { id: 'LOG-995', timestamp: '13:48:29', type: 'Volumetric SYN Flood', source: 'Distributed Botnet', target: 'Edge Gateway', action: 'MITIGATED', severity: 'HIGH' },
  { id: 'LOG-996', timestamp: '13:48:11', type: 'Port Sweep Scan', source: '103.145.12.8', target: 'Port 22 / SSH', action: 'BLOCKED', severity: 'MED' },
  { id: 'LOG-997', timestamp: '13:47:50', type: 'XSS Script Injection', source: '91.240.118.24', target: 'Feedback Form', action: 'INTERCEPTED', severity: 'MED' },
];
