export interface RedFlagItem {
  id: string;
  phrase: string;
  category: string;
  dangerBadge: 'CRITICAL WARNING' | 'HIGH DECEPTION' | 'CREDENTIAL THEFT' | 'FINANCIAL TRAP';
  psychologicalTrigger: string;
  whyItIsARedFlag: string;
  behindTheScenes: string;
  safeResponseRule: string;
}

export const RED_FLAG_ITEMS: RedFlagItem[] = [
  {
    id: 'rf-1',
    phrase: '🚨 "Your account will be permanently deleted in 24 hours."',
    category: 'Urgency & Fear Coercion',
    dangerBadge: 'CRITICAL WARNING',
    psychologicalTrigger: 'Artificial Panic & Loss Aversion',
    whyItIsARedFlag: 'Legitimate service providers (Google, Microsoft, Banks) do not threaten sudden 24-hour account deletion via random emails or SMS.',
    behindTheScenes: 'Attackers create a severe time-limit panic loop so your brain rushes into action without stopping to inspect sender domains or URLs.',
    safeResponseRule: 'Take a breath. Open your official app directly or bookmark to check account status. Never click urgency links.'
  },
  {
    id: 'rf-2',
    phrase: '🎁 "Congratulations! You won a $1,000 Amazon Gift Card. Claim now."',
    category: 'Greed & Curiosity Bait',
    dangerBadge: 'HIGH DECEPTION',
    psychologicalTrigger: 'Reward Anticipation & Excitement',
    whyItIsARedFlag: 'You cannot win a contest or lottery you never entered. Free high-value prize claims are 100% advance-fee or malware distribution traps.',
    behindTheScenes: 'Claiming the prize leads to a survey requesting credit card details for "shipping fees" or downloads malware disguised as an award claim voucher.',
    safeResponseRule: 'If you didn\'t enter a verified contest, it does not exist. Delete and mark as spam.'
  },
  {
    id: 'rf-3',
    phrase: '🔑 "Send your 6-digit OTP code to verify your identity with support."',
    category: 'Authentication Bypassing',
    dangerBadge: 'CREDENTIAL THEFT',
    psychologicalTrigger: 'Authority Trust & Helpfulness',
    whyItIsARedFlag: 'One-Time Passwords (OTPs) are meant ONLY for you to enter directly into authentic login screens. Real support staff will NEVER ask for your OTP.',
    behindTheScenes: 'The attacker is actively attempting to reset your password on the authentic website and needs the SMS code sent to your phone to finalize the takeover.',
    safeResponseRule: 'Never read, text, or disclose an OTP to anyone under any circumstances, even if they claim to be company staff.'
  },
  {
    id: 'rf-4',
    phrase: '📁 "Please download and review this urgent invoice file immediately."',
    category: 'Malware Dropper Vector',
    dangerBadge: 'HIGH DECEPTION',
    psychologicalTrigger: 'Professional Duty & Obligation',
    whyItIsARedFlag: 'Unexpected ZIP archives, ISO images, or macro-enabled Word/Excel documents from unfamiliar senders are the primary vector for ransomware and trojans.',
    behindTheScenes: 'Executing the file launches stealthy background PowerShell scripts that harvest passwords stored in browsers and establish remote command-and-control access.',
    safeResponseRule: 'Never open unexpected archives or enable macros. Verify invoice numbers with your accounting department via a known phone number.'
  },
  {
    id: 'rf-5',
    phrase: '💳 "Your monthly payment failed. Click here to update your card."',
    category: 'Financial Phishing',
    dangerBadge: 'FINANCIAL TRAP',
    psychologicalTrigger: 'Service Interruption Fear',
    whyItIsARedFlag: 'Spoofed Netflix, Spotify, or PayPal billing notices link to cloned credit card input forms designed to drain accounts.',
    behindTheScenes: 'The destination link points to a typosquatted domain that captures your 16-digit card number, CVV code, and billing ZIP code.',
    safeResponseRule: 'Never update billing information through email links. Navigate directly to the official vendor website and inspect account billing settings.'
  },
  {
    id: 'rf-6',
    phrase: '⚠️ "We detected unauthorized login from Russia. Verify your password now."',
    category: 'Security Alarm Pretext',
    dangerBadge: 'CREDENTIAL THEFT',
    psychologicalTrigger: 'Security Paranoia Exploitation',
    whyItIsARedFlag: 'Attackers ironically pose as security teams alerting you about an imaginary attack to trick you into entering credentials on their phishing portal.',
    behindTheScenes: 'The "Verify Password" button leads to a cloned credential harvesting form that immediately captures your master username and password.',
    safeResponseRule: 'Do not click the alert email. Open your authentic account security dashboard directly to review legitimate recent login activity.'
  }
];
