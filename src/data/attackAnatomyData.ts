export interface AttackAnatomyModel {
  id: string;
  name: string;
  category: string;
  entryPoint: {
    title: string;
    vector: string;
    description: string;
  };
  targetAsset: {
    title: string;
    asset: string;
    description: string;
  };
  systemImpact: {
    title: string;
    consequence: string;
    description: string;
  };
  defensiveIntervention: {
    layer: string;
    action: string;
  };
}

export const ATTACK_ANATOMY_MODELS: AttackAnatomyModel[] = [
  {
    id: 'phishing-anatomy',
    name: 'Credential Phishing Attack',
    category: 'Social Engineering & Web Spoofing',
    entryPoint: {
      title: 'ENTRY POINT',
      vector: 'Deceptive Email / SMS Lure',
      description: 'Lookalike email arrives with urgency ("Account Suspended in 24h") containing a link to a cloned login portal.'
    },
    targetAsset: {
      title: 'TARGET ASSET',
      asset: 'User Credentials & Session Tokens',
      description: 'Victim enters master username, password, and SMS OTP directly into attacker\'s harvesting script.'
    },
    systemImpact: {
      title: 'SYSTEM IMPACT',
      consequence: 'Account Takeover & Data Exfiltration',
      description: 'Attacker logs into genuine cloud mailboxes, steals private documents, and pivots to internal corporate systems.'
    },
    defensiveIntervention: {
      layer: 'Hardware MFA (FIDO2) + Password Manager',
      action: 'FIDO2 security keys refuse authentication on cloned domains, completely stopping the attack at the entry point.'
    }
  },
  {
    id: 'ransomware-anatomy',
    name: 'Ransomware Extortion Chain',
    category: 'Malware & Cryptovirology',
    entryPoint: {
      title: 'ENTRY POINT',
      vector: 'Macro Attachment or Open RDP Port',
      description: 'Infiltration occurs via weaponized ZIP attachment or brute-forcing an exposed Remote Desktop port.'
    },
    targetAsset: {
      title: 'TARGET ASSET',
      asset: 'Local Drives & Shared Network Storage',
      description: 'Malware escalates privileges to Domain Admin, scans network shared drives, and disables Volume Shadow Copies.'
    },
    systemImpact: {
      title: 'SYSTEM IMPACT',
      consequence: 'Irreversible AES-256 File Encryption',
      description: 'High-speed encryption locks documents across all connected drives and displays cryptocurrency extortion notes.'
    },
    defensiveIntervention: {
      layer: 'Air-Gapped Immutable Backups + EDR',
      action: 'Endpoint Detection isolates the infected node; files are restored from offline air-gapped snapshots without paying ransom.'
    }
  },
  {
    id: 'sql-injection-anatomy',
    name: 'SQL Database Injection (SQLi)',
    category: 'Web Application Vulnerability',
    entryPoint: {
      title: 'ENTRY POINT',
      vector: 'Unsanitized Input Field (`\' OR 1=1--`)',
      description: 'Attacker injects raw SQL syntax into a web search box or login form that lacks input sanitization.'
    },
    targetAsset: {
      title: 'TARGET ASSET',
      asset: 'Backend Database Tables (MySQL / PostgreSQL)',
      description: 'The database server parses the input as executable commands rather than plain text data.'
    },
    systemImpact: {
      title: 'SYSTEM IMPACT',
      consequence: 'Full Database Dump & Administrative Bypass',
      description: 'Millions of customer records, password hashes, and credit card numbers are dumped directly to the attacker.'
    },
    defensiveIntervention: {
      layer: 'Parameterized Queries (Prepared Statements)',
      action: 'Parameterized database queries treat user input strictly as data values, neutralizing all SQL code execution.'
    }
  }
];
