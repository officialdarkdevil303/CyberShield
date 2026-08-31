export interface DecisionChoice {
  id: string;
  label: string;
  text: string;
  isBestResponse: boolean;
  verdict: 'OPTIMAL DEFENSE' | 'RISKY MOVE' | 'CRITICAL MISTAKE';
  explanation: string;
  immediateRisk: string;
}

export interface DecisionScenario {
  id: string;
  title: string;
  category: string;
  situation: string;
  contextIcon: string;
  choices: DecisionChoice[];
  expertRule: string;
}

export const DECISION_SCENARIOS_DATA: DecisionScenario[] = [
  {
    id: 'scenario-1',
    title: 'Compromised Password Entry',
    category: 'Credential Phishing',
    situation: 'You just clicked an urgent SMS link about a package delivery and entered your master email password before realizing the domain was "usps-package-login.xyz". What is your immediate first step?',
    contextIcon: 'Key',
    choices: [
      {
        id: 'c1-a',
        label: 'A',
        text: 'Ignore it and wait to see if anyone tries logging in later tonight.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Automated harvesting bots scrape submitted credentials within milliseconds. Inaction gives attackers instant full access.',
        immediateRisk: 'Attacker takes over mailbox, resets connected banking and social accounts.'
      },
      {
        id: 'c1-b',
        label: 'B',
        text: 'Immediately open a separate trusted browser or device, change your password, and click "Sign out of all sessions".',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Changing your password immediately invalidates the stolen credential and revokes all active attacker session cookies.',
        immediateRisk: 'Zero risk if executed before attacker uses the captured credentials.'
      },
      {
        id: 'c1-c',
        label: 'C',
        text: 'Re-enter the password again with a typo to confuse the attacker’s database.',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'The attacker already captured your genuine password on your first submission. Re-submitting only confirms you are actively engaged.',
        immediateRisk: 'Confirms active target status.'
      },
      {
        id: 'c1-d',
        label: 'D',
        text: 'Send a reply text to the scammer asking them to delete your record.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Scammers will never honor deletion requests and will mark your phone number as a responsive, gullible target.',
        immediateRisk: 'Increased targeting for secondary fraud.'
      }
    ],
    expertRule: 'Golden Rule: Speed is everything in credential theft. Rotate credentials and revoke active sessions immediately from a known clean device.'
  },
  {
    id: 'scenario-2',
    title: 'Suspicious Email Invoice Attachment',
    category: 'Malware Ingress',
    situation: 'You receive an unexpected email from "Accounting Dept" with an attachment named "Invoice_Q3_Overdue_Payment.zip". You do not recognize the vendor. What should you do?',
    contextIcon: 'FileCode',
    choices: [
      {
        id: 'c2-a',
        label: 'A',
        text: 'Download and unzip the file to check if your name is listed on the invoice.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Unzipping and running files from unknown senders is the primary vector for ransomware and trojans.',
        immediateRisk: 'Potential in-memory malware execution and endpoint compromise.'
      },
      {
        id: 'c2-b',
        label: 'B',
        text: 'Do NOT open or download the attachment. Verify the vendor via an independent verified phone number or report it to IT security.',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Leaving untrusted archives unopened prevents malicious payload staging. Independent verification confirms legitimacy without risk.',
        immediateRisk: 'Zero risk.'
      },
      {
        id: 'c2-c',
        label: 'C',
        text: 'Forward the email to all your coworkers to ask if anyone recognizes it.',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'Forwarding weaponized attachments internally increases the risk that an unsuspecting colleague might open it.',
        immediateRisk: 'Spreads dangerous attachment across internal corporate mailboxes.'
      },
      {
        id: 'c2-d',
        label: 'D',
        text: 'Reply to the email asking "Who is this?".',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'Validates your email address as active to automated spam operators.',
        immediateRisk: 'More targeted phishing campaigns.'
      }
    ],
    expertRule: 'Golden Rule: Never open unexpected ZIP, EXE, or macro-enabled documents from unverified sources.'
  },
  {
    id: 'scenario-3',
    title: 'Lost Smartphone in Public Transit',
    category: 'Mobile & Physical Device',
    situation: 'You left your smartphone on a subway train. It has your email, banking apps, and authenticator app installed. What is your immediate action plan?',
    contextIcon: 'Smartphone',
    choices: [
      {
        id: 'c3-a',
        label: 'A',
        text: 'Log into Apple Find My or Google Find My Device from another computer and trigger "Lost Mode / Remote Erase".',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Remote wipe locks the device with a secure passcode, disables Apple Pay / Google Wallet, and erases local cryptographic keys.',
        immediateRisk: 'Prevents physical forensic access to local app tokens.'
      },
      {
        id: 'c3-b',
        label: 'B',
        text: 'Wait until tomorrow to see if someone brings it to the transit lost-and-found.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Hours of physical access allow sophisticated thieves to swap SIM cards and attempt password recovery on your accounts.',
        immediateRisk: 'SIM swapping and multi-factor authentication interception.'
      },
      {
        id: 'c3-c',
        label: 'C',
        text: 'Call your phone repeatedly until someone answers.',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'While well-intentioned, it alerts thieves that the device is valuable while leaving all internal apps unencrypted.',
        immediateRisk: 'Loss of critical response time.'
      }
    ],
    expertRule: 'Golden Rule: Treat physical device loss as an immediate credential event. Trigger Remote Lock/Wipe and contact your carrier to lock the SIM.'
  },
  {
    id: 'scenario-4',
    title: 'Flashing Ransomware Popup Screen',
    category: 'Ransomware',
    situation: 'Your screen suddenly turns red with a flashing banner: "ALL FILES HAVE BEEN ENCRYPTED! Pay 0.5 BTC within 48 hours to unlock." What is your first reaction?',
    contextIcon: 'ShieldAlert',
    choices: [
      {
        id: 'c4-a',
        label: 'A',
        text: 'Immediately disconnect the Ethernet cable and disable Wi-Fi to stop the malware from encrypting network shared drives.',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Isolating the endpoint immediately prevents the ransomware from spreading laterally across the local network and shared servers.',
        immediateRisk: 'Limits damage strictly to the isolated machine.'
      },
      {
        id: 'c4-b',
        label: 'B',
        text: 'Quickly buy Bitcoin and pay the ransom before the timer expires.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Over 40% of victims who pay never receive decryption keys, and payment finances future criminal operations.',
        immediateRisk: 'Direct financial loss with no guarantee of file recovery.'
      },
      {
        id: 'c4-c',
        label: 'C',
        text: 'Restart the computer multiple times hoping it goes away.',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'Rebooting can accelerate ransomware encryption routines that hook into OS startup sequences.',
        immediateRisk: 'Further corruption of master boot records.'
      }
    ],
    expertRule: 'Golden Rule: Sever network connectivity instantly to contain ransomware spread, then restore from immutable cold backups.'
  },
  {
    id: 'scenario-5',
    title: 'Urgent Tech Support Phone Call',
    category: 'Vishing (Voice Phishing)',
    situation: 'You receive a phone call from "Microsoft Windows Security" claiming your computer is sending viruses and asking you to install AnyDesk or TeamViewer so they can clean it. What do you do?',
    contextIcon: 'PhoneCall',
    choices: [
      {
        id: 'c5-a',
        label: 'A',
        text: 'Install the remote access software so the technician can fix the security flaw.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Remote access software gives the scammer total visual control over your computer, allowing them to install trojans and drain bank accounts.',
        immediateRisk: 'Total device takeover and financial theft.'
      },
      {
        id: 'c5-b',
        label: 'B',
        text: 'Hang up immediately. Microsoft, Apple, and Google never make unsolicited phone calls about security alerts.',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Unsolicited phone calls from "tech support" are always 100% fraudulent social engineering scams.',
        immediateRisk: 'Zero risk.'
      },
      {
        id: 'c5-c',
        label: 'C',
        text: 'Give them your credit card number to buy an antivirus license over the phone.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'Direct payment theft.',
        immediateRisk: 'Fraudulent bank charges.'
      }
    ],
    expertRule: 'Golden Rule: Legitimate OS vendors NEVER make cold outbound calls to alert users about computer viruses.'
  },
  {
    id: 'scenario-6',
    title: 'Unlabeled USB Flash Drive Found Outside',
    category: 'Physical Trojan Drop',
    situation: 'You find a sleek, unbranded 64GB USB drive lying in your office parking lot labeled "Confidential_Executive_Salaries_2026". What do you do?',
    contextIcon: 'Usb',
    choices: [
      {
        id: 'c6-a',
        label: 'A',
        text: 'Plug it into your work laptop to see who owns it so you can return it.',
        isBestResponse: false,
        verdict: 'CRITICAL MISTAKE',
        explanation: 'This is a textbook "USB Drop Attack" (Rubber Ducky). The moment you plug it in, it simulates a high-speed keyboard injecting malware.',
        immediateRisk: 'Sub-second keystroke injection of backdoors and payload execution.'
      },
      {
        id: 'c6-b',
        label: 'B',
        text: 'Hand the drive to your IT / Security department without ever plugging it into any device.',
        isBestResponse: true,
        verdict: 'OPTIMAL DEFENSE',
        explanation: 'Security teams examine dropped media inside dedicated isolated hardware sandboxes safely.',
        immediateRisk: 'Zero risk.'
      },
      {
        id: 'c6-c',
        label: 'C',
        text: 'Format the drive so you can keep a free 64GB flash drive for personal use.',
        isBestResponse: false,
        verdict: 'RISKY MOVE',
        explanation: 'Hardware-level microcontroller exploits (e.g. BadUSB) execute malicious firmware before you can even click "Format".',
        immediateRisk: 'Firmware-level hardware compromise.'
      }
    ],
    expertRule: 'Golden Rule: Curiosity kills the security perimeter. Never plug unknown USB drives or cables into any machine.'
  }
];
