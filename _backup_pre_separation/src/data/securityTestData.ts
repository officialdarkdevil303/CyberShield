export interface Hotspot {
  id: string;
  label: string;
  explanation: string;
  foundText: string;
  // Position hints for visual highlight
  targetArea: 'SENDER' | 'DEADLINE' | 'LINK' | 'ATTACHMENT' | 'BODY';
}

export interface SecurityTestScenario {
  id: string;
  title: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  timestamp: string;
  bodyText: string;
  linkPreview: string;
  hotspots: Hotspot[];
}

export const SECURITY_TEST_SCENARIOS: SecurityTestScenario[] = [
  {
    id: 'test-1',
    title: 'Deceptive Cloud Storage Quota Alert',
    senderName: 'Dropbox Cloud Team',
    senderEmail: 'notifications@dropbox-cloud-storage-auth.xyz',
    subject: 'URGENT: Storage Limit Exceeded — Files will be purged in 30 minutes',
    timestamp: 'Today at 10:42 AM',
    bodyText: 'Your personal cloud account has exceeded its allocated 2GB quota. Unless you upgrade your storage tier or confirm your active user identity within 30 minutes, 14.8 GB of stored documents and family photos will be PERMANENTLY ERASED from server clusters.',
    linkPreview: 'https://dropbox-cloud-storage-auth.xyz/verify-quota',
    hotspots: [
      {
        id: 'hs-1',
        label: 'Spoofed Sender Domain (.xyz)',
        explanation: 'Official Dropbox communications originate strictly from @dropbox.com or @em-s.dropbox.com, never temporary .xyz domains.',
        foundText: 'notifications@dropbox-cloud-storage-auth.xyz',
        targetArea: 'SENDER'
      },
      {
        id: 'hs-2',
        label: 'Extreme 30-Minute Threat',
        explanation: 'Cloud storage providers send gradual warnings over weeks. A sudden 30-minute permanent file deletion deadline is an artificial panic trigger.',
        foundText: 'within 30 minutes, 14.8 GB of stored documents will be PERMANENTLY ERASED',
        targetArea: 'DEADLINE'
      },
      {
        id: 'hs-3',
        label: 'Suspicious Verification URL',
        explanation: 'The embedded link points to an attacker-controlled harvest portal on `dropbox-cloud-storage-auth.xyz` rather than official `dropbox.com`.',
        foundText: 'https://dropbox-cloud-storage-auth.xyz/verify-quota',
        targetArea: 'LINK'
      }
    ]
  },
  {
    id: 'test-2',
    title: 'University Payroll Direct Deposit Notice',
    senderName: 'Campus Payroll Support',
    senderEmail: 'payroll-dept@campus-portal-directpay.net',
    subject: 'ACTION REQUIRED: Confirm Direct Deposit Routing Details for Friday Paycheck',
    timestamp: 'Today at 2:15 PM',
    bodyText: 'A routine system upgrade failed to process your direct deposit bank information. To prevent your bi-weekly paycheck from being canceled, please log into the payroll update server immediately and enter your routing and account number.',
    linkPreview: 'http://campus-portal-directpay.net/payroll-update',
    hotspots: [
      {
        id: 'hs-1',
        label: 'Non-.edu Domain for University Payroll',
        explanation: 'University payroll services are hosted on official `.edu` institutional domains, never commercial `.net` domains.',
        foundText: 'payroll-dept@campus-portal-directpay.net',
        targetArea: 'SENDER'
      },
      {
        id: 'hs-2',
        label: 'Financial Cancellation Threat',
        explanation: 'Threatening to cancel a paycheck induces high financial panic to force rapid submission of bank account numbers.',
        foundText: 'prevent your bi-weekly paycheck from being canceled',
        targetArea: 'DEADLINE'
      },
      {
        id: 'hs-3',
        label: 'Unencrypted HTTP Link',
        explanation: 'The destination link uses insecure HTTP (not HTTPS), exposing all entered bank routing details in plaintext.',
        foundText: 'http://campus-portal-directpay.net/payroll-update',
        targetArea: 'LINK'
      }
    ]
  }
];
