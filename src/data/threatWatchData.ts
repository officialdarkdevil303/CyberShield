export interface ThreatWatchArticle {
  id: string;
  category: 'PHISHING TRENDS' | 'VULNERABILITY' | 'DATA BREACH' | 'DEFENSIVE UPDATE';
  badgeColor: 'rose' | 'amber' | 'cyan' | 'purple';
  title: string;
  timestamp: string;
  summary: string;
  keyTakeaway: string;
  defenseAction: string;
}

export const THREAT_WATCH_DATA: ThreatWatchArticle[] = [
  {
    id: 'tw-1',
    category: 'PHISHING TRENDS',
    badgeColor: 'rose',
    title: 'Surge in QR Code Phishing ("Quishing") Targeting Mobile Devices',
    timestamp: 'August 2026 Telemetry',
    summary: 'Attackers are embedding QR codes in physical mailers and PDF invoices. Scanning on mobile bypasses corporate desktop email security filters.',
    keyTakeaway: 'QR codes conceal destination URLs from visual inspection on smartphones until rendered.',
    defenseAction: 'Always inspect the preview domain on your mobile camera app before opening any scanned QR code link.'
  },
  {
    id: 'tw-2',
    category: 'VULNERABILITY',
    badgeColor: 'amber',
    title: 'Critical Memory Safety Flaws Patched Across Major Chromium Browsers',
    timestamp: 'Zero-Day Patch Advisory',
    summary: 'Emergency browser updates released addressing V8 engine heap buffer overflow vulnerabilities actively observed in the wild.',
    keyTakeaway: 'Outdated web browsers allow malicious web pages to execute unauthorized code upon simply visiting a webpage.',
    defenseAction: 'Restart your web browsers immediately to apply the latest security version update.'
  },
  {
    id: 'tw-3',
    category: 'DATA BREACH',
    badgeColor: 'purple',
    title: 'Widespread Third-Party SaaS OAuth Token Leak Affects Enterprise Repos',
    timestamp: 'Cloud Identity Briefing',
    summary: 'Compromised third-party integration apps exposed developer API keys and cloud storage secrets stored in private repositories.',
    keyTakeaway: 'Third-party app permissions can grant silent, persistent access long after you forget about connecting them.',
    defenseAction: 'Regularly audit and revoke inactive third-party OAuth app authorizations in Google, GitHub, and Microsoft accounts.'
  },
  {
    id: 'tw-4',
    category: 'DEFENSIVE UPDATE',
    badgeColor: 'cyan',
    title: 'Industry Shift Towards Passkeys Accelerates Across Consumer Platforms',
    timestamp: 'Authentication Standard',
    summary: 'Major platforms report a 70% reduction in account lockouts and zero successful phishing attacks for accounts utilizing passkeys.',
    keyTakeaway: 'Passkeys eliminate the risk of password reuse and cannot be intercepted by cloned phishing websites.',
    defenseAction: 'Upgrade your primary email, cloud, and banking accounts to use Passkeys and biometric authentication.'
  }
];
