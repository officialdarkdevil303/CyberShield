export interface IncidentStep {
  stepNumber: number;
  title: string;
  phase: 'CONTAINMENT' | 'ERADICATION' | 'RECOVERY' | 'POST-INCIDENT';
  summary: string;
  actions: string[];
  warningNote?: string;
  icon: string;
}

export const incidentSteps: IncidentStep[] = [
  {
    stepNumber: 1,
    title: 'Isolate & Disconnect Compromised Devices',
    phase: 'CONTAINMENT',
    summary: 'Immediately halt active malware communication and prevent lateral spread across the local network.',
    actions: [
      'Unplug physical Ethernet network cables immediately.',
      'Turn off Wi-Fi and Bluetooth on the affected computer or phone.',
      'Do NOT immediately power down the machine if volatile RAM forensic memory analysis is required by incident response teams, but keep it strictly offline.'
    ],
    warningNote: 'Never attempt to access other networked computers from an infected machine.',
    icon: 'Unplug'
  },
  {
    stepNumber: 2,
    title: 'Secure Accounts from a Clean Device',
    phase: 'CONTAINMENT',
    summary: 'Prevent unauthorized access and lock down all primary online accounts using a known clean device.',
    actions: [
      'Use a separate, verified clean computer or smartphone (not the infected system).',
      'Sign in to your primary email, banking, and critical accounts.',
      'Review active sessions and click "Sign Out of All Other Sessions / Devices".'
    ],
    icon: 'ShieldOff'
  },
  {
    stepNumber: 3,
    title: 'Reset Passwords Across All Services',
    phase: 'ERADICATION',
    summary: 'Change all passwords starting with the most critical account: your master email address.',
    actions: [
      'Generate a brand new, strong random passphrase for your primary email inbox.',
      'Reset passwords for your password manager, cloud accounts, financial portals, and university SSO.',
      'Ensure every single password is brand new and never recycled from past accounts.'
    ],
    icon: 'KeyRound'
  },
  {
    stepNumber: 4,
    title: 'Enforce Phishing-Resistant MFA',
    phase: 'ERADICATION',
    summary: 'Re-verify and harden multi-factor authentication tokens across your accounts.',
    actions: [
      'Check existing registered MFA devices for unauthorized phone numbers or apps.',
      'Generate fresh backup emergency recovery codes and store them securely offline.',
      'Switch to hardware security keys or authenticator apps (TOTP).'
    ],
    icon: 'CheckCircle2'
  },
  {
    stepNumber: 5,
    title: 'Preserve Relevant Forensic Evidence',
    phase: 'CONTAINMENT',
    summary: 'Document the compromise to assist IT security teams, law enforcement, or insurance claims.',
    actions: [
      'Take photos or screenshots of ransom notes, error alerts, and suspicious email headers.',
      'Export the exact phishing email as an .eml or .msg file if possible.',
      'Record timestamps of when the suspicious activity was first noticed.'
    ],
    warningNote: 'Do not delete suspicious files before forensic copies have been safely documented.',
    icon: 'FileSearch'
  },
  {
    stepNumber: 6,
    title: 'Report Incident to Security Teams / Authorities',
    phase: 'POST-INCIDENT',
    summary: 'Notify relevant stakeholders, university IT security, or national reporting portals.',
    actions: [
      'Report work/student breaches to your corporate IT Helpdesk or University SOC.',
      'Report financial fraud to your bank\'s fraud department within 24 hours.',
      'File reports with national bodies (e.g. IC3.gov in USA, CERT-In, or local cyber crime portal).'
    ],
    warningNote: 'Serious financial fraud or identity theft must be reported to law enforcement immediately.',
    icon: 'AlertOctagon'
  },
  {
    stepNumber: 7,
    title: 'Full System Scan & Clean Recovery',
    phase: 'RECOVERY',
    summary: 'Eradicate malware remnants and restore files from verified clean offline backups.',
    actions: [
      'Perform a bootable offline malware scan using Microsoft Defender Offline or Malwarebytes.',
      'If ransomware or rootkit was detected, perform a complete clean OS reinstall (format drive).',
      'Restore verified clean data from your pre-incident offline backup archive.'
    ],
    icon: 'RefreshCw'
  },
  {
    stepNumber: 8,
    title: 'Monitor Accounts & Credit Reports',
    phase: 'POST-INCIDENT',
    summary: 'Maintain heightened vigilance over credit reports and account activity for 6–12 months.',
    actions: [
      'Place a fraud alert or credit freeze with credit bureaus (Equifax, Experian, TransUnion).',
      'Set up instant transaction notifications for all credit/debit card activity.',
      'Audit email forwarding rules to verify attackers didn\'t create hidden email forwarding filters.'
    ],
    icon: 'Eye'
  }
];
