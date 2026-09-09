export interface SpotScenario {
  id: string;
  category: string;
  channel: 'EMAIL' | 'SMS' | 'WHATSAPP' | 'PORTAL' | 'NOTIFICATION';
  senderDisplay: string;
  senderAddress: string;
  subjectOrHeader: string;
  messageBody: string;
  linkPreviewUrl?: string;
  isAttack: boolean; // true = dangerous phishing/scam, false = authentic
  dangerLevel: 'SAFE' | 'SUSPICIOUS' | 'HIGH RISK';
  clues: {
    label: string;
    description: string;
    isDeceptive: boolean;
  }[];
  explanation: {
    verdict: string;
    mainTakeaway: string;
    redFlags: string[];
    safeAction: string;
  };
}

export const SPOT_THE_ATTACK_SCENARIOS: SpotScenario[] = [
  {
    id: 'spot-1',
    category: 'Bank Fraud SMS Alert',
    channel: 'SMS',
    senderDisplay: 'Chase Bank Alerts',
    senderAddress: '+1 (844) 928-1049',
    subjectOrHeader: 'URGENT: Unusual Transaction Detected',
    messageBody: 'CHASE-ALERT: Did you authorize a charge of $849.00 at Apple Store? If NO, reply STOP or click immediately to lock your card and avoid permanent loss: http://chase-security-cardlock.xyz/verify',
    linkPreviewUrl: 'http://chase-security-cardlock.xyz/verify',
    isAttack: true,
    dangerLevel: 'HIGH RISK',
    clues: [
      {
        label: 'Suspicious TLD (.xyz)',
        description: 'Legitimate banks use .com domains with registered trade authority, never disposable .xyz domains.',
        isDeceptive: true
      },
      {
        label: 'Artificial Urgency Pressure',
        description: '"Avoid permanent loss" creates panic to force rapid action without critical thinking.',
        isDeceptive: true
      },
      {
        label: 'Unencrypted HTTP Protocol',
        description: 'Uses http:// instead of https://.',
        isDeceptive: true
      }
    ],
    explanation: {
      verdict: 'THIS IS A DANGEROUS PHISHING ATTACK',
      mainTakeaway: 'Banks will never send text messages with generic .xyz links asking for immediate card credentials.',
      redFlags: [
        'Domain `chase-security-cardlock.xyz` is not the official `chase.com` portal.',
        'Uses alarming language to induce anxiety.',
        'Requests immediate online authentication via an unverified link.'
      ],
      safeAction: 'Do NOT click the link. Open your bank app directly or call the customer service number on the physical back of your debit card.'
    }
  },
  {
    id: 'spot-2',
    category: 'University Campus IT Portal',
    channel: 'EMAIL',
    senderDisplay: 'Campus IT Helpdesk',
    senderAddress: 'it-support@univ-portal-auth-service.net',
    subjectOrHeader: 'MANDATORY: Student Portal Password Expiration Warning',
    messageBody: 'Dear Student, your campus SSO login password will expire in 2 hours. All access to university LMS, grades, and campus Wi-Fi will be terminated unless you confirm your existing credentials here: https://univ-portal-auth-service.net/sso-login',
    linkPreviewUrl: 'https://univ-portal-auth-service.net/sso-login',
    isAttack: true,
    dangerLevel: 'HIGH RISK',
    clues: [
      {
        label: 'Lookalike Domain (.net instead of .edu)',
        description: 'Legitimate university departments always use the official `.edu` domain, never commercial `.net` domains.',
        isDeceptive: true
      },
      {
        label: 'Short 2-Hour Deadline',
        description: 'Extreme time constraint designed to prevent students from asking campus IT in person.',
        isDeceptive: true
      },
      {
        label: 'Generic "Dear Student" Greeting',
        description: 'Lacks personalized student name or student ID number.',
        isDeceptive: true
      }
    ],
    explanation: {
      verdict: 'THIS IS A TARGETED CAMPUS SPEARPHISH',
      mainTakeaway: 'University IT departments never send password expiration warnings from non-.edu domains.',
      redFlags: [
        'Sender domain is `.net` instead of official university `.edu`.',
        'Aggressive threats of immediate LMS and Wi-Fi termination.',
        'Direct link to a credential harvesting form.'
      ],
      safeAction: 'Navigate directly to your verified university portal bookmarked in your browser or contact your campus helpdesk.'
    }
  },
  {
    id: 'spot-3',
    category: 'Package Delivery Update',
    channel: 'SMS',
    senderDisplay: 'USPS Delivery Notification',
    senderAddress: 'notification@usps-tracking-support.com',
    subjectOrHeader: 'USPS: Package Delivery Incomplete',
    messageBody: 'USPS Notice: Your package #US9842104 cannot be delivered due to an incomplete house street address. Please update your address and pay the $0.85 redelivery fee within 24 hours: https://usps-address-update-fee.com',
    linkPreviewUrl: 'https://usps-address-update-fee.com',
    isAttack: true,
    dangerLevel: 'HIGH RISK',
    clues: [
      {
        label: 'Tiny Redelivery Fee ($0.85)',
        description: 'Attackers use small fee requests to extract credit card numbers, CVVs, and billing addresses.',
        isDeceptive: true
      },
      {
        label: 'Spoofed Domain',
        description: 'The authentic postal domain is `usps.com`, not `usps-address-update-fee.com`.',
        isDeceptive: true
      },
      {
        label: 'Unsolicited Tracking Notice',
        description: 'Arrives without you expecting a package matching this random number.',
        isDeceptive: true
      }
    ],
    explanation: {
      verdict: 'THIS IS A CLASSIC SMISHING (SMS PHISHING) CREDIT CARD TRAP',
      mainTakeaway: 'Postal services do not require small credit card payments via SMS links to update delivery addresses.',
      redFlags: [
        'Domain `usps-address-update-fee.com` is a fraudulent third-party lookalike.',
        'Demands credit card payment for a nominal charge to capture full card credentials.',
        'Urgent 24-hour expiration notice.'
      ],
      safeAction: 'Delete the SMS and report it as spam (forward to 7726). Track legitimate packages exclusively via the official carrier app.'
    }
  },
  {
    id: 'spot-4',
    category: 'Authentic Shipping Confirmation',
    channel: 'EMAIL',
    senderDisplay: 'GitHub Store Order Support',
    senderAddress: 'orders@github.com',
    subjectOrHeader: 'Your GitHub Shop Order #GH-84910 has shipped!',
    messageBody: 'Hi Alex, your order of the Octocat Hoodie is on its way. You can view tracking details directly inside your authentic GitHub Shop account dashboard or via the official FedEx carrier tracking number 9400100000000000.',
    linkPreviewUrl: 'https://shop.github.com/account/orders',
    isAttack: false,
    dangerLevel: 'SAFE',
    clues: [
      {
        label: 'Official Domain (`github.com`)',
        description: 'Verified sender email header matches legitimate DKIM/SPF domain.',
        isDeceptive: false
      },
      {
        label: 'Personalized Greeting with Specific Item',
        description: 'Matches an order you actually placed, including correct item name.',
        isDeceptive: false
      },
      {
        label: 'No Urgent Demands or Password Requests',
        description: 'Provides tracking info without coercive deadlines or credential solicitations.',
        isDeceptive: false
      }
    ],
    explanation: {
      verdict: 'THIS IS A LEGITIMATE TRANSACTIONAL EMAIL',
      mainTakeaway: 'The email originates from an authentic verified domain with zero coercive urgency or credential harvesting triggers.',
      redFlags: [],
      safeAction: 'Safe to view. You can also independently navigate to github.com and log in to verify order history directly.'
    }
  },
  {
    id: 'spot-5',
    category: 'High-Paying Remote Job Offer',
    channel: 'WHATSAPP',
    senderDisplay: 'Global Tech Recruitment HR',
    senderAddress: '+44 7911 123456',
    subjectOrHeader: 'Exciting Remote Data Analyst Position ($85/hr)',
    messageBody: 'Hello! I am Sarah from Google HR. We reviewed your profile and selected you for a remote AI Assistant position ($85/hr, 1-2 hours daily). To begin orientation today, download our interview kit and transfer the $50 background check software deposit: http://google-careers-hr-portal.net/deposit',
    linkPreviewUrl: 'http://google-careers-hr-portal.net/deposit',
    isAttack: true,
    dangerLevel: 'HIGH RISK',
    clues: [
      {
        label: 'Advance Fee Demand for Software ($50)',
        description: 'Legitimate companies NEVER ask job applicants to pay for background checks, equipment, or software upfront.',
        isDeceptive: true
      },
      {
        label: 'Unrealistic Pay for Minimal Hours ($85/hr for 1 hr)',
        description: 'Absurdly generous compensation is classic employment bait.',
        isDeceptive: true
      },
      {
        label: 'Unsolicited WhatsApp Recruitment',
        description: 'Enterprise tech HR teams communicate through verified corporate email domains and official career portals, not WhatsApp direct messages.',
        isDeceptive: true
      }
    ],
    explanation: {
      verdict: 'THIS IS A HIGH-RISK ADVANCE-FEE EMPLOYMENT SCAM',
      mainTakeaway: 'Real employers will never charge candidates money for interviews, software deposits, or background checks.',
      redFlags: [
        'Requests upfront payment via an unverified link.',
        'Spoofs Google HR on an unauthorized `.net` portal.',
        'Too-good-to-be-true compensation structure.'
      ],
      safeAction: 'Block the sender on WhatsApp. Check legitimate job postings directly on official company career portals.'
    }
  },
  {
    id: 'spot-6',
    category: 'Social Media Copyright Strike Warning',
    channel: 'NOTIFICATION',
    senderDisplay: 'Meta Copyright Defense Team',
    senderAddress: 'support@instagram-copyright-infringement-case942.xyz',
    subjectOrHeader: 'URGENT: Copyright Infringement Notice — Account Deletion in 24h',
    messageBody: 'Your recent post violates intellectual property guidelines. Your account will be permanently DELETED within 24 hours. If you believe this is a mistake, submit an objection form immediately to verify your account credentials: https://instagram-appeal-portal.xyz/login',
    linkPreviewUrl: 'https://instagram-appeal-portal.xyz/login',
    isAttack: true,
    dangerLevel: 'HIGH RISK',
    clues: [
      {
        label: 'Long Lookalike Domain on .xyz TLD',
        description: 'Instagram and Meta operate solely on instagram.com and meta.com, never temporary .xyz domains.',
        isDeceptive: true
      },
      {
        label: 'Threat of Permanent Account Deletion',
        description: 'Panic trigger designed to push creators into typing their password and 2FA code in a rush.',
        isDeceptive: true
      },
      {
        label: 'Mismatched Notification Channel',
        description: 'Real copyright alerts appear inside the official app Settings &gt; Support Requests, not via random external emails.',
        isDeceptive: true
      }
    ],
    explanation: {
      verdict: 'THIS IS AN ACCOUNT TAKEOVER PHISHING CAMPAIGN',
      mainTakeaway: 'Social platforms manage account violations directly inside their in-app Support Center, not via external .xyz forms.',
      redFlags: [
        'Domain `instagram-appeal-portal.xyz` is an attacker-controlled credential trap.',
        'Aggressive deletion countdown designed to induce panic.',
        'Asks for password credentials on an external website.'
      ],
      safeAction: 'Ignore the message. Open the official Instagram app, navigate to Settings &gt; Account Status, to verify any genuine notices.'
    }
  }
];
