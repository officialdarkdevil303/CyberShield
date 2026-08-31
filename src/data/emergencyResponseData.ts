export interface EmergencyRunbook {
  id: string;
  situation: string;
  category: string;
  iconName: string;
  color: 'rose' | 'amber' | 'cyan' | 'purple';
  dontPanicSummary: string;
  firstStep: {
    action: string;
    details: string;
  };
  nextStep: {
    action: string;
    details: string;
  };
  whenToGetHelp: {
    condition: string;
    action: string;
  };
}

export const EMERGENCY_RUNBOOKS: EmergencyRunbook[] = [
  {
    id: 'em-1',
    situation: 'I clicked a suspicious link in an SMS or email.',
    category: 'Accidental Link Interaction',
    iconName: 'ExternalLink',
    color: 'amber',
    dontPanicSummary: 'Simply clicking a link in a modern, updated browser rarely executes malware automatically unless you downloaded a file or entered credentials.',
    firstStep: {
      action: 'Close the browser tab immediately and DO NOT enter any information.',
      details: 'Do not type usernames, passwords, phone numbers, or credit card digits. Close the tab immediately.'
    },
    nextStep: {
      action: 'Clear recent browser cache & cookies for that website.',
      details: 'Navigate to Browser Settings > Privacy & Security > Clear Browsing Data (last 1 hour) to purge any session tracking tokens.'
    },
    whenToGetHelp: {
      condition: 'If an unexpected file began downloading automatically after you opened the link.',
      action: 'Do NOT open the downloaded file. Delete it from your Downloads folder and run a full system anti-malware scan.'
    }
  },
  {
    id: 'em-2',
    situation: 'I entered my password on a suspicious website.',
    category: 'Credential Phishing Event',
    iconName: 'Key',
    color: 'rose',
    dontPanicSummary: 'Take a breath and act quickly. Fast action within minutes will lock the attacker out before they can log into your accounts.',
    firstStep: {
      action: 'Immediately change your password from a known trusted device.',
      details: 'Open a new tab, navigate directly to the legitimate official website (e.g. gmail.com, chase.com), and update your master password.'
    },
    nextStep: {
      action: 'Click "Sign Out of All Active Sessions" in Security Settings.',
      details: 'This invalidates any session cookies or tokens the attacker may have generated with your stolen password.'
    },
    whenToGetHelp: {
      condition: 'If the attacker already changed your recovery email or phone number and locked you out.',
      action: 'Use the official account recovery form immediately, contact the platform\'s official support, and notify your financial institution if bank accounts are linked.'
    }
  },
  {
    id: 'em-3',
    situation: 'My social media account was hacked or taken over.',
    category: 'Account Takeover (ATO)',
    iconName: 'Users',
    color: 'purple',
    dontPanicSummary: 'Social media takeovers are common and reversible. Most platforms have automated identity verification recovery workflows.',
    firstStep: {
      action: 'Initiate official account recovery via the app login screen.',
      details: 'Click "Need more help?" or "Forgot Password?" and request an SMS or email reset to your original registered recovery contact.'
    },
    nextStep: {
      action: 'Warn your friends and followers via another channel.',
      details: 'Post a quick message via WhatsApp or alternate account letting friends know your profile is compromised and to ignore crypto/gift card requests.'
    },
    whenToGetHelp: {
      condition: 'If the hacker enabled their own 2FA authenticator app on your account.',
      action: 'Submit a video selfie / government ID identity verification ticket through Instagram/Facebook/X official account restoration centers.'
    }
  },
  {
    id: 'em-4',
    situation: 'I downloaded a suspicious file or opened a strange attachment.',
    category: 'Malware & Trojan Exposure',
    iconName: 'FileWarning',
    color: 'rose',
    dontPanicSummary: 'If you have not executed (double-clicked) the file, the payload is dormant on your hard drive and can be purged safely.',
    firstStep: {
      action: 'Disconnect your device from Wi-Fi and unplug Ethernet cables immediately.',
      details: 'Isolating your device from the internet prevents malware from communicating with Command & Control (C2) servers or exfiltrating files.'
    },
    nextStep: {
      action: 'Run a deep offline anti-malware scan using Windows Defender or Malwarebytes.',
      details: 'Delete the suspicious file from your Downloads folder and empty the Recycle Bin before initiating the scan.'
    },
    whenToGetHelp: {
      condition: 'If your screen locks, files get renamed with strange extensions (e.g. `.locked`), or popups demand Bitcoin.',
      action: 'Turn off the computer immediately. This is ransomware. Contact a certified cybersecurity professional and restore from offline backups.'
    }
  },
  {
    id: 'em-5',
    situation: 'I received a suspicious OTP or 2FA verification prompt I did not request.',
    category: 'Credential Stuffing / Vishing',
    iconName: 'ShieldAlert',
    color: 'cyan',
    dontPanicSummary: 'This means an attacker knows your password, but the Multi-Factor Authentication successfully blocked them from logging in!',
    firstStep: {
      action: 'NEVER disclose the code to anyone and DENY any MFA push notification prompts.',
      details: 'Do not approve unexpected prompts. If someone calls claiming to be IT support asking for the code, hang up immediately.'
    },
    nextStep: {
      action: 'Change your password immediately on that specific account.',
      details: 'Since the attacker triggered the OTP prompt, your current password is compromised and must be rotated to a fresh, unique passphrase.'
    },
    whenToGetHelp: {
      condition: 'If you receive dozens of OTPs in rapid succession (MFA Bombing / Fatigue Attack).',
      action: 'Do not click "Approve". Open your account settings directly, change your master password, and switch to a hardware security key if supported.'
    }
  },
  {
    id: 'em-6',
    situation: 'My device is behaving strangely (high fan speed, popups, webcam light).',
    category: 'Endpoint Anomaly',
    iconName: 'Smartphone',
    color: 'amber',
    dontPanicSummary: 'Sudden high CPU usage or fan activity is often caused by a rogue browser background process or cryptominer script.',
    firstStep: {
      action: 'Open Task Manager (Ctrl+Shift+Esc) / Activity Monitor to inspect active processes.',
      details: 'Look for unfamiliar background processes utilizing 90%+ CPU or GPU and terminate them.'
    },
    nextStep: {
      action: 'Audit installed browser extensions and uninstall unfamiliar add-ons.',
      details: 'Many malicious popups originate from rogue browser extensions installed unknowingly. Remove anything you did not explicitly install.'
    },
    whenToGetHelp: {
      condition: 'If the webcam indicator light stays illuminated when no video apps are open.',
      action: 'Cover your webcam with a physical shutter, disconnect from the network, and perform an offline rootkit/spyware cleanse.'
    }
  }
];
