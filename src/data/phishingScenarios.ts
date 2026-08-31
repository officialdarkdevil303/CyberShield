export interface PhishingScenario {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  timestamp: string;
  bodyHtml: string;
  isPhishing: boolean;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  explanation: string;
  redFlags: string[];
  safeClues: string[];
}

export const phishingScenarios: PhishingScenario[] = [
  {
    id: 'it-password-reset',
    senderName: 'University IT Support Desk',
    senderEmail: 'support@univ-portal-auth-service.net',
    subject: 'URGENT: Your Campus Account Access Will Be Terminated in 4 Hours',
    timestamp: 'Today at 09:14 AM',
    bodyHtml: `
      <p>Dear Student / Faculty Member,</p>
      <p>Our automated systems detected multiple unauthorized login attempts originating from an unverified IP address in Eastern Europe. To prevent unauthorized data breach, your university portal access will be permanently locked within <strong>4 hours</strong>.</p>
      <p>You must immediately verify your login credentials and synchronize your security key by clicking the secure link below:</p>
      <div class="my-4 p-3 bg-red-950/40 border border-red-500/40 rounded text-center">
        <a href="#demo-link" class="text-cyan-400 underline font-mono text-sm hover:text-cyan-300">https://campus-sso.univ-portal-auth-service.net/verify-now?id=98412</a>
      </div>
      <p>Failure to complete verification will result in immediate suspension of email, library, and examination portal privileges.</p>
      <p class="text-xs text-slate-400 mt-4">Campus Cyber Infrastructure Team &bull; Ticket #SYS-88491</p>
    `,
    isPhishing: true,
    difficulty: 'Easy',
    category: 'Credential Harvesting',
    explanation: 'This is a classic high-urgency spear-phishing attack attempting to harvest university SSO credentials.',
    redFlags: [
      'Deceptive Sender Domain: "univ-portal-auth-service.net" is an external spoofed domain, not an official university ".edu" domain.',
      'Manufactured Artificial Urgency: Threatening account closure within "4 hours" aims to trigger emotional panic before rational thought.',
      'Suspicious Embedded Link: Leads to a deceptive external portal rather than the official university portal.',
      'Coercive Punishment Threats: Threatens revocation of examination and library privileges.'
    ],
    safeClues: []
  },
  {
    id: 'package-delivery',
    senderName: 'Apex Express Logistics',
    senderEmail: 'notifications@delivery-tracking-update.com',
    subject: 'Package Exception: Incomplete Address Verification Required (Tracking #US-882910)',
    timestamp: 'Yesterday at 04:32 PM',
    bodyHtml: `
      <p>Hello Customer,</p>
      <p>We attempted to deliver your shipment parcel <strong>#US-882910</strong>, but the courier was unable to deliver due to an incomplete street address and an unpaid redelivery fee of <strong>$1.95</strong>.</p>
      <p>Please update your delivery address and settle the outstanding postal fee to release your package from the regional customs depot:</p>
      <div class="my-4 text-center">
        <span class="inline-block px-4 py-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded font-semibold cursor-pointer">
          Confirm Delivery Address & Pay ($1.95)
        </span>
      </div>
      <p class="text-xs text-slate-400">If unconfirmed within 48 hours, package will be returned to sender or destroyed.</p>
    `,
    isPhishing: true,
    difficulty: 'Medium',
    category: 'Smishing / Delivery Scam',
    explanation: 'This is a baiting scam designed to harvest credit card numbers using an ultra-low nominal fee ($1.95) to disarm victim suspicion.',
    redFlags: [
      'Generic Greeting: Starts with "Hello Customer" instead of your actual name.',
      'Unknown Tracking Number: You likely never ordered anything linked to this mysterious tracking code.',
      'Credit Card Trap: The nominal fee of $1.95 is designed to prompt you to type full credit card details onto an attacker-owned payment capture form.',
      'Unverified Sender Domain: "delivery-tracking-update.com" is an unverified generic domain.'
    ],
    safeClues: []
  },
  {
    id: 'github-security-alert',
    senderName: 'GitHub Security',
    senderEmail: 'noreply@github.com',
    subject: '[GitHub] A new personal access token was generated for your account',
    timestamp: '2 hours ago',
    bodyHtml: `
      <p>Hi @alex-developer,</p>
      <p>A new personal access token (classic) named <strong>"CI-Deploy-Bot"</strong> with <code>repo</code> and <code>workflow</code> scopes was generated on your account from IP address <code>198.51.100.42</code> (San Jose, CA, USA).</p>
      <p>If you created this token, no further action is required.</p>
      <p>If you did not generate this token, please visit your account security settings directly to revoke it and review your active audit log.</p>
      <p class="text-xs text-slate-400 mt-4">GitHub, Inc. &bull; 88 Colin P Kelly Jr St, San Francisco, CA 94107 &bull; Security Notification</p>
    `,
    isPhishing: false,
    difficulty: 'Hard',
    category: 'Legitimate Notification',
    explanation: 'This is a legitimate transactional security advisory email from GitHub notifying you about account activity.',
    redFlags: [],
    safeClues: [
      'Authentic Sender Domain: Sent directly from verified "noreply@github.com" matching legitimate cryptographic SPF/DKIM records.',
      'Personalized Username: References the user\'s actual handle "@alex-developer".',
      'No Direct Login Traps: Does not contain high-pressure clickbaity buttons forcing password entry, but rather advises visiting account settings directly.',
      'Standard Security Practice: Informs without demanding immediate panic or payment.'
    ]
  },
  {
    id: 'cloud-shared-doc',
    senderName: 'DocuSign Signatures',
    senderEmail: 'documents@docusign-contracts-view.com',
    subject: 'Action Required: Review & Sign Non-Disclosure Agreement (NDA_2026.pdf)',
    timestamp: 'Today at 11:20 AM',
    bodyHtml: `
      <div class="p-4 bg-slate-900 border border-slate-700 rounded">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-8 h-8 rounded bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">DS</div>
          <span class="font-bold text-slate-100">DocuSign Envelope Service</span>
        </div>
        <p class="text-sm">Human Resources sent you a document to review and complete:</p>
        <p class="font-medium text-cyan-300 mt-2">"Q3_Compensation_&_Remote_Work_Policy_Update.pdf"</p>
        <div class="my-4 text-center">
          <span class="inline-block px-5 py-2.5 bg-yellow-500 text-slate-950 font-bold rounded cursor-pointer hover:bg-yellow-400">
            REVIEW DOCUMENT NOW
          </span>
        </div>
        <p class="text-xs text-slate-400">Powered by DocuSign &bull; This link expires in 7 days.</p>
      </div>
    `,
    isPhishing: true,
    difficulty: 'Medium',
    category: 'DocuSign Phish / Business Trap',
    explanation: 'This email impersonates DocuSign using enticing HR compensation topics to lure employees into an OAuth credential prompt.',
    redFlags: [
      'Spoofed Domain: "docusign-contracts-view.com" is NOT the authentic "docusign.net" or "docusign.com".',
      'Enticing Clickbait Subject: Compensation and remote policy changes are used deliberately to exploit curiosity.',
      'Vague Sender Identity: Sent simply by "Human Resources" without a named company officer.',
      'OAuth Token Harvesting: Clicking the link would typically present a fake Microsoft/Google login prompt requesting full account access.'
    ],
    safeClues: []
  }
];
