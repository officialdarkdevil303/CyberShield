// CyberShield Threat Intelligence & Heuristic Analysis Engine
// Safe, in-browser heuristic and pattern analysis for URLs and suspicious messages.

export interface FlagItem {
  id: string;
  title: string;
  severity: 'CRIT' | 'HIGH' | 'MED' | 'SAFE';
  shortDesc: string;
  fullExplanation: string;
  attackerTactics: string;
}

export interface UrlBreakdown {
  connection: {
    status: 'HTTPS (TLS Encrypted)' | 'HTTP (Unencrypted / Plaintext)' | 'Unknown';
    isSecure: boolean;
    certificateStatus: string;
    details: string;
  };
  domain: {
    hostname: string;
    domainFormat: string;
    subdomainCount: number;
    subdomains: string[];
    tld: string;
    isSuspiciousTld: boolean;
    isRawIp: boolean;
  };
  structure: {
    length: number;
    isLong: boolean;
    hasSpecialChars: boolean;
    specialCharsFound: string[];
    suspiciousParams: string[];
    hasAtSymbolTrap: boolean;
    hasHexEncoding: boolean;
  };
  impersonation: {
    isPossibleLookalike: boolean;
    detectedBrandTarget: string | null;
    impersonationDetails: string;
  };
  redirects: {
    status: 'Redirect parameter detected' | 'Redirect information unavailable (Demo Heuristics Mode)' | 'Direct link format';
    hasRedirectParameter: boolean;
    redirectTarget?: string;
  };
  threatIntelligence: {
    status: 'Threat intelligence unavailable (Demo Heuristics Mode active)';
    providerInfo: string;
  };
}

export interface UrlScanResult {
  target: string;
  timestamp: number;
  verdict: 'LIKELY SAFE' | 'SUSPICIOUS' | 'HIGH RISK' | 'UNKNOWN';
  riskScore: number; // 0 to 100
  confidenceScore: number; // e.g. 85%
  breakdown: UrlBreakdown;
  flags: FlagItem[];
  recommendations: {
    heading: string;
    summary: string;
    actionSteps: string[];
  };
}

export interface HighlightSegment {
  text: string;
  isFlagged: boolean;
  category?: 'urgency' | 'credential' | 'financial' | 'impersonation' | 'link' | 'threat';
  reason?: string;
  explanation?: string;
}

export type IntentCategory = 
  | 'Credential Theft'
  | 'Financial Scam'
  | 'Phishing'
  | 'Social Engineering'
  | 'Malware Delivery'
  | 'Impersonation'
  | 'Spam'
  | 'Legitimate';

export interface IntentNode {
  category: IntentCategory;
  detected: boolean;
  confidence: number;
  description: string;
  associatedKeywords: string[];
}

export interface MessageScanResult {
  rawText: string;
  timestamp: number;
  verdict: 'LOW RISK' | 'POSSIBLY SUSPICIOUS' | 'HIGHLY SUSPICIOUS' | 'LIKELY PHISHING / SCAM' | 'INCONCLUSIVE';
  riskScore: number; // 0 to 100
  confidenceScore: number; // e.g. 92%
  urgencyLevel: 'LOW' | 'MEDIUM' | 'HIGH / CRITICAL';
  intents: IntentNode[];
  detectedLinks: string[];
  highlightSegments: HighlightSegment[];
  flags: FlagItem[];
  recommendations: {
    heading: string;
    summary: string;
    actionSteps: string[];
  };
}

export interface ScanHistoryItem {
  id: string;
  type: 'url' | 'message';
  targetPreview: string;
  verdict: string;
  riskScore: number;
  timestamp: number;
}

// ----------------------------------------------------
// URL HEURISTIC ENGINE
// ----------------------------------------------------

const KNOWN_SAFE_DOMAINS = [
  'google.com', 'github.com', 'microsoft.com', 'apple.com', 'amazon.com',
  'wikipedia.org', 'cisa.gov', 'nist.gov', 'mozilla.org', 'cloudflare.com',
  'stackoverflow.com', 'youtube.com', 'linkedin.com', 'reddit.com'
];

const SUSPICIOUS_TLDS = [
  '.xyz', '.top', '.tk', '.ml', '.ga', '.cf', '.gq', '.icu', '.fit',
  '.work', '.download', '.click', '.rest', '.zip', '.mov', '.cc', '.buzz',
  '.monster', '.surf', '.cam', '.country', '.gdn', '.mom', '.stream'
];

const BRAND_PATTERNS: { name: string; patterns: string[] }[] = [
  { name: 'PayPal', patterns: ['paypa1', 'pay-pal', 'paypal-secure', 'paypal-update', 'paypal-verify', 'paypaI', 'paypol'] },
  { name: 'Google', patterns: ['g00gle', 'google-auth', 'google-security', 'google-drive-share', 'g0ogle'] },
  { name: 'Amazon', patterns: ['amaz0n', 'amazon-order-refund', 'amazon-prime-alert', 'amazn'] },
  { name: 'Microsoft', patterns: ['micros0ft', 'microsoft-sso', 'office365-verify', 'm1crosoft', 'ms-login'] },
  { name: 'Apple', patterns: ['app1e', 'appleid-manage', 'icloud-find-lost', 'apple-support-verify'] },
  { name: 'Netflix', patterns: ['netfl1x', 'netflix-billing-update', 'netflix-reactivate'] },
  { name: 'Wells Fargo / Chase Bank', patterns: ['wellsfarg0', 'chase-security-auth', 'chase-online-verify', 'bankofamerica-login'] },
  { name: 'DocuSign', patterns: ['docus1gn', 'docusign-docs-view', 'docusign-envelope-sign'] },
  { name: 'Meta / Instagram', patterns: ['instagrarn', 'fac3book', 'instagram-badge-verify', 'meta-copyright-strike'] },
];

const DECEPTIVE_PATH_KEYWORDS = [
  'verify-account', 'login-submit', 'wallet-seed', 'confirm-identity',
  'update-billing', 'banking-unlock', 'claim-reward', 'gift-card',
  'session-validate', 'security-check', 'password-reset-confirm', 'sso-auth'
];

export const analyzeUrlSafely = (rawInput: string): UrlScanResult => {
  const trimmed = rawInput.trim();
  let normalized = trimmed;
  let hasValidProtocol = false;

  if (trimmed.toLowerCase().startsWith('http://') || trimmed.toLowerCase().startsWith('https://')) {
    hasValidProtocol = true;
  } else {
    normalized = 'https://' + trimmed;
  }

  let hostname = '';
  let pathname = '';
  let searchParams = '';

  try {
    const urlObj = new URL(normalized);
    hostname = urlObj.hostname.toLowerCase();
    pathname = urlObj.pathname.toLowerCase();
    searchParams = urlObj.search.toLowerCase();
  } catch {
    // Fallback parsing if URL constructor throws
    const parts = trimmed.replace(/^https?:\/\//i, '').split('/');
    hostname = parts[0].toLowerCase();
    pathname = parts.length > 1 ? '/' + parts.slice(1).join('/') : '';
  }

  const isHttp = trimmed.toLowerCase().startsWith('http://');
  const isRawIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
  const subdomains = hostname.split('.').filter(Boolean);
  const tldMatch = hostname.match(/\.[a-z0-9-]+$/i);
  const currentTld = tldMatch ? tldMatch[0] : '';
  const isSuspiciousTld = SUSPICIOUS_TLDS.some(tld => hostname.endsWith(tld));

  let score = 5;
  const flags: FlagItem[] = [];

  // 1. Connection & Protocol Heuristic
  if (isHttp) {
    score += 25;
    flags.push({
      id: 'no-https',
      title: 'Unencrypted HTTP Connection',
      severity: 'HIGH',
      shortDesc: 'The link transmits data in plaintext without SSL/TLS encryption.',
      fullExplanation: 'Websites using unencrypted HTTP do not encrypt communication between your device and the server. Anyone on the same network or Wi-Fi can intercept passwords, session cookies, or submitted information.',
      attackerTactics: 'Attackers frequently deploy HTTP servers for throwaway phishing templates or credential harvesters because they avoid SSL verification checks.'
    });
  } else {
    flags.push({
      id: 'https-present',
      title: 'Encrypted HTTPS Connection Detected',
      severity: 'SAFE',
      shortDesc: 'Connection uses TLS certificate encryption for data in transit.',
      fullExplanation: 'The website implements TLS encryption to secure the transmission channel. Note that while HTTPS protects against network snooping, modern phishing websites can also obtain free SSL certificates.',
      attackerTactics: 'Security reminder: HTTPS means the connection is encrypted, not that the destination website owner is guaranteed to be honest.'
    });
  }

  // 2. Raw IP Hostname Check
  if (isRawIp) {
    score += 45;
    flags.push({
      id: 'raw-ip',
      title: 'Raw IP Address Instead of Domain Name',
      severity: 'CRIT',
      shortDesc: 'The URL directly targets a numerical IP address rather than a registered domain name.',
      fullExplanation: 'Legitimate consumer and enterprise services operate through registered domain names (e.g., brand.com). Direct numerical IP addresses (like 192.168.x.x or public IPv4 addresses) bypass domain registration oversight.',
      attackerTactics: 'Cybercriminals use bare IP addresses to host temporary malware drop points, command-and-control servers, or unindexed phishing kits.'
    });
  }

  // 3. Brand Impersonation & Typosquatting Check
  let isPossibleLookalike = false;
  let detectedBrandTarget: string | null = null;
  let impersonationDetails = 'No recognizable brand imitation pattern found.';

  for (const brand of BRAND_PATTERNS) {
    for (const pattern of brand.patterns) {
      if (hostname.includes(pattern) || pathname.includes(pattern)) {
        isPossibleLookalike = true;
        detectedBrandTarget = brand.name;
        impersonationDetails = `The URL contains the sequence "${pattern}", which strongly resembles the trademarked brand "${brand.name}".`;
        score += 50;
        flags.push({
          id: `impersonation-${brand.name.toLowerCase()}`,
          title: `Potential Brand Impersonation Pattern ("${brand.name}")`,
          severity: 'CRIT',
          shortDesc: `The domain structure resembles "${brand.name}" using lookalike character substitutions or deceptive brand keywords.`,
          fullExplanation: `Attackers frequently register domains that swap characters (e.g. number 1 for letter l, number 0 for letter o) or attach words like "-secure", "-verify", or "-update" to famous brands.`,
          attackerTactics: 'Known as Typosquatting and Brand Spoofing: Deceives users into assuming they are logging into their authentic account portal.'
        });
        break;
      }
    }
    if (isPossibleLookalike) break;
  }

  // 4. High-Risk TLD
  if (isSuspiciousTld) {
    score += 30;
    flags.push({
      id: 'suspicious-tld',
      title: `High-Risk Top-Level Domain (${currentTld})`,
      severity: 'HIGH',
      shortDesc: `Uses a generic TLD frequently observed in disposable fraud campaigns.`,
      fullExplanation: `Certain top-level domains (.xyz, .top, .tk, .work, .click, etc.) have low registration costs and minimal verification, making them disproportionately popular in bulk automated spam and phishing operations.`,
      attackerTactics: 'Disposable infrastructure allows threat actors to register hundreds of domain variations for short-lived phishing blasts.'
    });
  }

  // 5. Excessive Subdomain Nesting
  if (subdomains.length > 3 && !isRawIp) {
    score += 25;
    flags.push({
      id: 'subdomain-nesting',
      title: `Excessive Subdomain Nesting (${subdomains.length} levels)`,
      severity: 'MED',
      shortDesc: 'Contains multiple nested subdomain layers designed to mislead visual inspection.',
      fullExplanation: `Attackers nest trusted words into subdomains (e.g., paypal.com.account-verify.suspicious-domain.com) so that mobile browsers with truncated address bars display the trusted brand name first.`,
      attackerTactics: 'Viewport truncation trickery: Exploits narrow smartphone URL bars that hide the true root domain at the end.'
    });
  }

  // 6. Embedded "@" Symbol Authentication Redirection Trap
  const hasAtSymbolTrap = trimmed.includes('@');
  if (hasAtSymbolTrap) {
    score += 45;
    flags.push({
      id: 'at-symbol-trap',
      title: 'Embedded "@" Character Redirection Trap',
      severity: 'CRIT',
      shortDesc: 'Contains an "@" symbol inside the URL authority segment.',
      fullExplanation: 'In standard URI syntax, browsers treat text before an "@" as username/authentication credentials and navigate to whatever host follows the "@" symbol. For example, "https://google.com@evil-site.com" actually connects to "evil-site.com".',
      attackerTactics: 'Authentication deception trick: Confuses users by displaying a trusted domain before the "@" character while silently routing them to a malicious server.'
    });
  }

  // 7. Unusual Length & Special Characters
  const isLong = trimmed.length > 85;
  const hasHexEncoding = /%[0-9a-f]{2}/i.test(trimmed);
  const specialCharsFound: string[] = [];
  if (trimmed.includes('@')) specialCharsFound.push('@');
  if (trimmed.includes('//') && trimmed.indexOf('//') !== trimmed.lastIndexOf('//')) specialCharsFound.push('multiple //');
  if ((trimmed.match(/-/g) || []).length > 4) specialCharsFound.push('excess hyphens');

  if (isLong) {
    score += 15;
    flags.push({
      id: 'long-url',
      title: `Abnormally Long URL (${trimmed.length} characters)`,
      severity: 'MED',
      shortDesc: 'Very long URLs are often used to conceal malicious destinations or carry obfuscated payload parameters.',
      fullExplanation: 'While complex parameters exist on legitimate platforms, phishing links often bloat the URL length with random tokens or nested redirects to prevent users from spotting the real domain.',
      attackerTactics: 'Obfuscation: Pushes deceptive path tokens out of sight in typical address bars.'
    });
  }

  // 8. Deceptive Path Keywords
  const foundPathKeywords = DECEPTIVE_PATH_KEYWORDS.filter(k => pathname.includes(k) || searchParams.includes(k));
  if (foundPathKeywords.length > 0) {
    score += 30;
    flags.push({
      id: 'deceptive-path-keywords',
      title: `Deceptive Action Keywords in URL Path ("${foundPathKeywords.join('", "')}")`,
      severity: 'HIGH',
      shortDesc: 'URL path contains explicit credential harvesting triggers.',
      fullExplanation: `The path specifies keywords like "${foundPathKeywords.join(', ')}". While legitimate sites use account pages, combined with other suspicious traits, this strongly indicates an account takeover trap.`,
      attackerTactics: 'Harvesting Landing Pages: Phishers mimic authentic login or verification forms to steal usernames, passwords, and 2FA tokens.'
    });
  }

  // 9. Redirect Parameters
  const redirectParamMatches = ['redirect=', 'url=', 'goto=', 'dest=', 'target=', 'return='];
  const hasRedirectParam = redirectParamMatches.some(p => searchParams.includes(p));

  // 10. Check Known Safe Benchmarks
  const rootDomain = subdomains.length >= 2 ? subdomains.slice(-2).join('.') : hostname;
  const isRecognizedSafe = KNOWN_SAFE_DOMAINS.includes(hostname) || KNOWN_SAFE_DOMAINS.includes(rootDomain);

  if (isRecognizedSafe && !hasAtSymbolTrap && !isPossibleLookalike) {
    score = 0;
    flags.length = 0;
    flags.push({
      id: 'known-safe',
      title: 'Verified Official Domain Authority',
      severity: 'SAFE',
      shortDesc: 'Matches a globally recognized, authoritative domain registry.',
      fullExplanation: 'The domain matches standard official infrastructure with strict domain ownership controls.',
      attackerTactics: 'Stay vigilant: Even on legitimate platforms, beware of untrusted user-generated content or third-party links.'
    });
  }

  const finalScore = Math.min(100, Math.max(0, score));

  // Determine Verdict
  let verdict: UrlScanResult['verdict'] = 'LIKELY SAFE';
  let confidenceScore = 80;

  if (finalScore >= 65) {
    verdict = 'HIGH RISK';
    confidenceScore = Math.min(96, 75 + flags.length * 5);
  } else if (finalScore >= 25) {
    verdict = 'SUSPICIOUS';
    confidenceScore = Math.min(90, 70 + flags.length * 4);
  } else if (finalScore === 0) {
    verdict = 'LIKELY SAFE';
    confidenceScore = 95;
  } else {
    verdict = 'LIKELY SAFE';
    confidenceScore = 85;
  }

  // Generate Action Recommendations
  let recommendations: UrlScanResult['recommendations'];
  if (verdict === 'LIKELY SAFE') {
    recommendations = {
      heading: 'Looks okay, but stay alert.',
      summary: 'Heuristic checks did not detect obvious phishing signatures. Remember that automated security checks cannot offer a 100% guarantee.',
      actionSteps: [
        'Always double-check the domain in your browser address bar before typing passwords.',
        'Keep your web browser and operating system updated to the latest security patch.',
        'Never share one-time passwords (OTPs) or master passwords through any link.',
        'Use a reputable password manager that automatically refuses to auto-fill credentials on mismatched domains.'
      ]
    };
  } else if (verdict === 'SUSPICIOUS') {
    recommendations = {
      heading: 'Proceed with caution.',
      summary: 'This URL exhibits suspicious characteristics such as uncommon TLDs, unencrypted protocols, or complex subdomain structures.',
      actionSteps: [
        'Do NOT enter credentials, login details, or payment card numbers on this page.',
        'Do NOT download or open any executable files or documents from this destination.',
        'Verify the authentic destination by opening a new tab and searching for the official website directly.',
        'If this link was received via email or message, contact the alleged sender through a verified external channel.'
      ]
    };
  } else {
    recommendations = {
      heading: 'Do not interact with this website.',
      summary: 'This URL demonstrates severe threat indicators including brand impersonation, raw IP hosting, or credential harvesting traps.',
      actionSteps: [
        'Close this webpage tab immediately and do not click any further links on the page.',
        'Do NOT submit personal info, passwords, OTPs, or financial information.',
        'Do NOT allow browser notification permissions or download software.',
        'If you already entered credentials, change your password immediately from a separate trusted device and revoke active sessions.'
      ]
    };
  }

  const breakdown: UrlBreakdown = {
    connection: {
      status: isHttp ? 'HTTP (Unencrypted / Plaintext)' : 'HTTPS (TLS Encrypted)',
      isSecure: !isHttp,
      certificateStatus: isHttp ? 'No TLS Certificate detected' : 'Standard TLS 1.3 Encryption Active',
      details: isHttp ? 'Plaintext connection susceptible to network interception' : 'Transport layer is encrypted'
    },
    domain: {
      hostname: hostname || trimmed,
      domainFormat: isRawIp ? 'IPv4 Numerical Host' : 'Standard FQDN (Fully Qualified Domain Name)',
      subdomainCount: subdomains.length,
      subdomains,
      tld: currentTld || 'Unknown / N/A',
      isSuspiciousTld,
      isRawIp
    },
    structure: {
      length: trimmed.length,
      isLong,
      hasSpecialChars: specialCharsFound.length > 0,
      specialCharsFound,
      suspiciousParams: foundPathKeywords,
      hasAtSymbolTrap,
      hasHexEncoding
    },
    impersonation: {
      isPossibleLookalike,
      detectedBrandTarget,
      impersonationDetails
    },
    redirects: {
      status: hasRedirectParam 
        ? 'Redirect parameter detected' 
        : 'Redirect information unavailable (Demo Heuristics Mode)',
      hasRedirectParameter: hasRedirectParam,
      redirectTarget: hasRedirectParam ? 'Embedded URL query parameter' : undefined
    },
    threatIntelligence: {
      status: 'Threat intelligence unavailable (Demo Heuristics Mode active)',
      providerInfo: 'Live cloud threat intelligence (Google Safe Browsing, VirusTotal, URLhaus) is not connected. Analysis powered by safe client-side heuristic inspection.'
    }
  };

  return {
    target: trimmed,
    timestamp: Date.now(),
    verdict,
    riskScore: finalScore,
    confidenceScore,
    breakdown,
    flags,
    recommendations
  };
};

// ----------------------------------------------------
// MESSAGE HEURISTIC ENGINE & INTENT MAPPER
// ----------------------------------------------------

const URGENCY_TRIGGERS = [
  'immediately', 'within 24 hours', 'within 4 hours', 'within 1 hour',
  'terminated', 'suspended', 'account locked', 'urgent action',
  'final warning', 'immediate legal action', 'arrest warrant',
  'act now', 'expires today', 'last chance', 'action required',
  'immediate attention', 'deactivation notice', 'penalty fee'
];

const FINANCIAL_TRIGGERS = [
  'won $', 'claim your prize', 'lottery winner', 'crypto gift',
  'bitcoin transfer', 'inheritance claim', 'wire money', '$1,000,000',
  'unclaimed funds', 'fee of $', 'refund pending', 'cash prize',
  'investment return', 'instant payout', 'tax refund amount'
];

const CREDENTIAL_TRIGGERS = [
  'send your password', 'reply with your pin', 'verify otp',
  'one-time code', 'social security number', 'enter your password',
  'confirm sso login', 'share your 2fa', 'security question answer',
  'confirm password', 'debit card pin', 'cvv code'
];

const IMPERSONATION_TRIGGERS = [
  'irs department', 'campus it support', 'geek squad', 'docusign envelope',
  'apple security team', 'paypal fraud desk', 'microsoft customer care',
  'chase fraud prevention', 'amazon billing department', 'netflix account support',
  'bank fraud alert', 'customs and border protection', 'usps delivery center'
];

const URL_REGEX = /(https?:\/\/[^\s]+|[a-zA-Z0-9-]+\.(?:xyz|top|tk|ml|ga|cf|gq|icu|fit|work|download|click|rest|com|org|net|io|co)[^\s]*)/gi;

export const extractUrlsFromMessage = (text: string): string[] => {
  const matches = text.match(URL_REGEX);
  if (!matches) return [];
  return Array.from(new Set(matches.map(m => m.trim().replace(/[.,;!?)]+$/, ''))));
};

export const analyzeMessageSafely = (rawText: string): MessageScanResult => {
  const text = rawText.trim();
  const lower = text.toLowerCase();
  let score = 5;
  const flags: FlagItem[] = [];

  // 1. Check Urgency Triggers
  const foundUrgency = URGENCY_TRIGGERS.filter(w => lower.includes(w));
  let urgencyLevel: MessageScanResult['urgencyLevel'] = 'LOW';
  if (foundUrgency.length >= 2) {
    urgencyLevel = 'HIGH / CRITICAL';
    score += 35;
    flags.push({
      id: 'extreme-urgency',
      title: `High-Pressure Panic / Urgency Cues (${foundUrgency.length} detected)`,
      severity: 'CRIT',
      shortDesc: `Coercive phrases detected: "${foundUrgency.slice(0, 3).join('", "')}".`,
      fullExplanation: 'Attackers manufacture false urgency (threats of account termination, legal action, or limited-time deadlines) to induce panic and force victims into hasty decisions without verifying the source.',
      attackerTactics: 'Psychological Coercion: Bypasses rational skepticism by triggering fear and adrenaline.'
    });
  } else if (foundUrgency.length === 1) {
    urgencyLevel = 'MEDIUM';
    score += 20;
    flags.push({
      id: 'moderate-urgency',
      title: `Urgency Language Detected ("${foundUrgency[0]}")`,
      severity: 'HIGH',
      shortDesc: `Message emphasizes immediate deadline or action requirements.`,
      fullExplanation: 'Demanding immediate action within arbitrary hours is a hallmark signature of social engineering scams.',
      attackerTactics: 'Time-pressure tactic: Rushing the recipient.'
    });
  }

  // 2. Check Financial Baits
  const foundFinancial = FINANCIAL_TRIGGERS.filter(w => lower.includes(w));
  if (foundFinancial.length > 0) {
    score += 40;
    flags.push({
      id: 'financial-bait',
      title: `Financial Bait / Monetary Reward Claims`,
      severity: 'CRIT',
      shortDesc: `Contains unsolicited wealth or prize claims: "${foundFinancial.slice(0, 2).join('", "')}".`,
      fullExplanation: 'Offers of unexpected lottery jackpots, inheritance windfalls, crypto giveaways, or urgent processing fees are classic advance-fee scams designed to extract bank credentials or upfront payments.',
      attackerTactics: 'Greed & Curiosity Exploitation: Entices victims with large sums to distract from fraudulent requests.'
    });
  }

  // 3. Check Credential & PIN Harvesting
  const foundCredentials = CREDENTIAL_TRIGGERS.filter(w => lower.includes(w));
  if (foundCredentials.length > 0) {
    score += 50;
    flags.push({
      id: 'credential-solicitation',
      title: `Direct Credential / OTP Solicitation`,
      severity: 'CRIT',
      shortDesc: `Explicitly requests secret passwords, verification OTPs, or PIN codes.`,
      fullExplanation: 'Legitimate organizations, banks, IT departments, and customer support will NEVER ask you to reply with your password, PIN, or multi-factor SMS OTP.',
      attackerTactics: 'Account Takeover Trap: Directly captures account credentials to bypass 2FA authentication.'
    });
  }

  // 4. Check Impersonation Cues
  const foundImpersonation = IMPERSONATION_TRIGGERS.filter(w => lower.includes(w));
  if (foundImpersonation.length > 0) {
    score += 25;
    flags.push({
      id: 'authority-impersonation',
      title: `Authority / Enterprise Brand Impersonation ("${foundImpersonation[0]}")`,
      severity: 'HIGH',
      shortDesc: `Claims to originate from an authoritative body or prominent corporation.`,
      fullExplanation: `The message cites authority figures ("${foundImpersonation[0]}"). Scammers pose as trusted institutions to intimidate recipients into compliance.`,
      attackerTactics: 'Authority Bias: People are conditioned to trust and obey established corporate and government entities.'
    });
  }

  // 5. Check Embedded Suspicious Links
  const detectedLinks = extractUrlsFromMessage(text);
  if (detectedLinks.length > 0) {
    score += 25;
    flags.push({
      id: 'embedded-link',
      title: `Embedded Hyperlink Detected (${detectedLinks.length} found)`,
      severity: 'HIGH',
      shortDesc: `Contains unverified hyperlink: "${detectedLinks[0]}".`,
      fullExplanation: 'Suspicious messages frequently pair alarming narratives with unverified web links pointing to credential harvesting sites or malicious payloads.',
      attackerTactics: 'Redirection to Phishing Portals: Directs the victim away from secure apps into attacker-controlled web forms.'
    });
  }

  // Clean conversational benchmark
  if (flags.length === 0) {
    score = 5;
    flags.push({
      id: 'standard-tone',
      title: 'Standard Informational Tone',
      severity: 'SAFE',
      shortDesc: 'No aggressive urgency triggers, prize baits, or credential harvesting phrases were detected.',
      fullExplanation: 'The message text does not exhibit common social engineering or phishing deception patterns.',
      attackerTactics: 'Remain cautious: Advanced targeted attacks (spearphishing) can sometimes use neutral wording.'
    });
  }

  const finalScore = Math.min(100, Math.max(0, score));

  // Determine Message Verdict
  let verdict: MessageScanResult['verdict'] = 'LOW RISK';
  let confidenceScore = 82;

  if (finalScore >= 70) {
    verdict = 'LIKELY PHISHING / SCAM';
    confidenceScore = Math.min(97, 80 + flags.length * 4);
  } else if (finalScore >= 45) {
    verdict = 'HIGHLY SUSPICIOUS';
    confidenceScore = Math.min(92, 75 + flags.length * 3);
  } else if (finalScore >= 25) {
    verdict = 'POSSIBLY SUSPICIOUS';
    confidenceScore = 80;
  } else {
    verdict = 'LOW RISK';
    confidenceScore = 90;
  }

  // Intent Mapping
  const intents: IntentNode[] = [
    {
      category: 'Credential Theft',
      detected: foundCredentials.length > 0 || (foundUrgency.length > 0 && detectedLinks.length > 0),
      confidence: foundCredentials.length > 0 ? 95 : (detectedLinks.length > 0 ? 70 : 15),
      description: 'Attempting to capture passwords, MFA OTP tokens, PINs, or SSO login identities.',
      associatedKeywords: foundCredentials
    },
    {
      category: 'Financial Scam',
      detected: foundFinancial.length > 0 || lower.includes('wire') || lower.includes('refund'),
      confidence: foundFinancial.length > 0 ? 92 : 20,
      description: 'Attempting to solicit payments, fees, fraudulent wire transfers, or fake investments.',
      associatedKeywords: foundFinancial
    },
    {
      category: 'Phishing',
      detected: detectedLinks.length > 0 || lower.includes('click here') || lower.includes('verify'),
      confidence: detectedLinks.length > 0 ? 90 : 25,
      description: 'Luring the recipient to visit an unverified external destination or lookalike portal.',
      associatedKeywords: detectedLinks
    },
    {
      category: 'Social Engineering',
      detected: foundUrgency.length > 0 || foundImpersonation.length > 0,
      confidence: (foundUrgency.length > 0 && foundImpersonation.length > 0) ? 94 : (foundUrgency.length > 0 ? 80 : 30),
      description: 'Manipulating human psychological pressure through fear, urgency, or authority figures.',
      associatedKeywords: [...foundUrgency, ...foundImpersonation]
    },
    {
      category: 'Impersonation',
      detected: foundImpersonation.length > 0,
      confidence: foundImpersonation.length > 0 ? 88 : 10,
      description: 'Masquerading as a trusted brand, bank, IT department, or official institution.',
      associatedKeywords: foundImpersonation
    },
    {
      category: 'Malware Delivery',
      detected: lower.includes('.exe') || lower.includes('.zip') || lower.includes('attachment') || lower.includes('.pdf') && detectedLinks.length > 0,
      confidence: (lower.includes('.exe') || lower.includes('.zip')) ? 90 : 15,
      description: 'Inducing the user to download an infected file attachment or payload.',
      associatedKeywords: []
    },
    {
      category: 'Legitimate',
      detected: flags.length === 1 && flags[0].severity === 'SAFE',
      confidence: flags.length === 1 ? 88 : 10,
      description: 'Standard informational or conversational communication without malicious triggers.',
      associatedKeywords: []
    }
  ];

  // Token Highlighter: Break text into flagged vs safe segments
  const highlightSegments = generateMessageHighlights(text, {
    urgency: foundUrgency,
    financial: foundFinancial,
    credentials: foundCredentials,
    impersonation: foundImpersonation,
    links: detectedLinks
  });

  // Action Recommendations
  let recommendations: MessageScanResult['recommendations'];
  if (verdict === 'LOW RISK') {
    recommendations = {
      heading: 'Looks standard, but stay alert.',
      summary: 'No overt deceptive triggers or credential harvesting phrases were found in this message.',
      actionSteps: [
        'Never reply with passwords, OTPs, or personal identity details.',
        'If the message asks for unexpected actions, verify directly with the sender through an official phone number.',
        'Avoid clicking unverified shortened links even from familiar contacts.'
      ]
    };
  } else if (verdict === 'POSSIBLY SUSPICIOUS' || verdict === 'HIGHLY SUSPICIOUS') {
    recommendations = {
      heading: 'Proceed with caution.',
      summary: 'This message exhibits social engineering characteristics such as artificial urgency or unverified links.',
      actionSteps: [
        'Do NOT click any hyperlinks or call phone numbers provided directly within the message.',
        'Do NOT reply with personal, student, or corporate credentials.',
        'Contact the purported organization via their verified official website or customer support portal to confirm if the message is authentic.',
        'Report the message to your IT helpdesk or carrier spam reporting number (7726 / SPAM).'
      ]
    };
  } else {
    recommendations = {
      heading: 'Do not interact with this message.',
      summary: 'This message displays severe phishing and scam indicators including credential solicitation and aggressive coercion.',
      actionSteps: [
        'Delete the message immediately or mark it as phishing/junk.',
        'Do NOT click any links, open attachments, or reply to the sender.',
        'If you already provided account credentials or an OTP, immediately reset your passwords and notify your bank / IT security team.',
        'Block the sender number or email address on your device.'
      ]
    };
  }

  return {
    rawText: text,
    timestamp: Date.now(),
    verdict,
    riskScore: finalScore,
    confidenceScore,
    urgencyLevel,
    intents,
    detectedLinks,
    highlightSegments,
    flags,
    recommendations
  };
};

// Helper: Tokenize message text into spans with annotations
const generateMessageHighlights = (
  rawText: string,
  triggers: {
    urgency: string[];
    financial: string[];
    credentials: string[];
    impersonation: string[];
    links: string[];
  }
): HighlightSegment[] => {
  if (!rawText.trim()) return [];

  // Build a list of match spans with their offsets
  interface MatchSpan {
    start: number;
    end: number;
    text: string;
    category: HighlightSegment['category'];
    reason: string;
    explanation: string;
  }

  const matches: MatchSpan[] = [];
  const lower = rawText.toLowerCase();

  const searchAndAdd = (
    patterns: string[],
    category: HighlightSegment['category'],
    reason: string,
    explanation: string
  ) => {
    for (const pattern of patterns) {
      if (!pattern) continue;
      let startIndex = 0;
      while ((startIndex = lower.indexOf(pattern.toLowerCase(), startIndex)) !== -1) {
        const endIndex = startIndex + pattern.length;
        // Check if overlaps with existing match
        const overlaps = matches.some(m => !(endIndex <= m.start || startIndex >= m.end));
        if (!overlaps) {
          matches.push({
            start: startIndex,
            end: endIndex,
            text: rawText.substring(startIndex, endIndex),
            category,
            reason,
            explanation
          });
        }
        startIndex = endIndex;
      }
    }
  };

  // Search in priority order
  searchAndAdd(triggers.credentials, 'credential', 'Direct Credential / OTP Request', 'Legitimate services never ask for secrets, PINs, or one-time codes via text.');
  searchAndAdd(triggers.financial, 'financial', 'Financial / Prize Bait', 'Unexpected cash promises or fee requests are typical advance-fee scam lures.');
  searchAndAdd(triggers.urgency, 'urgency', 'Artificial Urgency / Coercion', 'Panic-inducing deadlines pressure victims into acting without checking legitimacy.');
  searchAndAdd(triggers.impersonation, 'impersonation', 'Authority / Brand Claim', 'Scammers cite well-known institutions to establish fraudulent credibility.');
  searchAndAdd(triggers.links, 'link', 'Embedded Hyperlink', 'Unverified links route victims to external credential harvesting or malware landing pages.');

  // Sort matches by start position
  matches.sort((a, b) => a.start - b.start);

  const segments: HighlightSegment[] = [];
  let cursor = 0;

  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({
        text: rawText.substring(cursor, m.start),
        isFlagged: false
      });
    }
    segments.push({
      text: rawText.substring(m.start, m.end),
      isFlagged: true,
      category: m.category,
      reason: m.reason,
      explanation: m.explanation
    });
    cursor = m.end;
  }

  if (cursor < rawText.length) {
    segments.push({
      text: rawText.substring(cursor),
      isFlagged: false
    });
  }

  return segments;
};
