export interface StudentTip {
  id: string;
  title: string;
  category: string;
  icon: string;
  riskSummary: string;
  actionableGuide: string;
  goldenRule: string;
}

export const studentTipsData: StudentTip[] = [
  {
    id: 'campus-portal',
    title: 'Securing College Portals & Edu Accounts',
    category: 'Account Security',
    icon: 'GraduationCap',
    riskSummary: 'Your university email grants access to library journals, grade submission portals, financial aid, and software discounts.',
    actionableGuide: 'Never share your campus password with peers or study groups. Enable MFA using the university-approved authenticator app. Treat your edu email as high-value credentials.',
    goldenRule: 'Your student account is an identity key—never write your password on sticky notes or dorm desk.'
  },
  {
    id: 'laptop-phone',
    title: 'Laptop & Smartphone Physical Defense',
    category: 'Device Protection',
    icon: 'Laptop',
    riskSummary: 'Dorm rooms, library tables, and cafeterias are prime spots for opportunistic device theft and shoulder surfing.',
    actionableGuide: 'Set your screen to lock automatically after 1–2 minutes of inactivity. Use Windows BitLocker or macOS FileVault for full-disk encryption so thieves cannot read your hard drive.',
    goldenRule: 'Press Win+L (Windows) or Cmd+Ctrl+Q (Mac) every single time you step away from your chair.'
  },
  {
    id: 'campus-wifi',
    title: 'Navigating Open Campus & Dorm Wi-Fi',
    category: 'Network Safety',
    icon: 'Wifi',
    riskSummary: 'Open campus guest networks and shared dorm routers allow packet sniffing and network discovery of shared folders.',
    actionableGuide: 'Set your network profile to "Public Network" (which blocks local network discovery). Use an encrypted VPN when working on university assignments in public student lounges.',
    goldenRule: 'Turn off File Sharing and AirDrop (set to Contacts Only) when connected to campus Wi-Fi.'
  },
  {
    id: 'financial-aid-phish',
    title: 'Student Loan & Financial Aid Scams',
    category: 'Phishing Defense',
    icon: 'BadgeDollarSign',
    riskSummary: 'Scammers target students with fake "emergency scholarship grants", "student debt relief", or fake campus job offers.',
    actionableGuide: 'Never accept job offers that send an oversized check and ask you to wire money back (fake check scam). Verify scholarships with your university financial aid office directly.',
    goldenRule: 'If a scholarship or job requires you to pay upfront fees or share bank credentials, it is 100% a scam.'
  },
  {
    id: 'piracy-downloads',
    title: 'Safe Downloads & Textbook Piracy Risks',
    category: 'Malware Defense',
    icon: 'DownloadCloud',
    riskSummary: 'Cracked software, torrented textbooks, and study document sites often bundle hidden infostealers, cryptominers, or trojans.',
    actionableGuide: 'Check your university library before searching sketchy download portals. Take advantage of official student discounts (GitHub Student Developer Pack, JetBrains, Microsoft Office 365).',
    goldenRule: 'A "free" cracked application costs your privacy, passwords, and cryptocurrency credentials.'
  },
  {
    id: 'social-media-privacy',
    title: 'Social Media & Oversharing Hygiene',
    category: 'Privacy',
    icon: 'Share2',
    riskSummary: 'Posting photos of your student ID, acceptance letters, flight tickets, or room numbers exposes personal data used in social engineering.',
    actionableGuide: 'Blur out student ID numbers, barcodes, and birthdates before posting celebration photos. Keep social accounts private and audit friend requests from strangers.',
    goldenRule: 'Never post boarding passes, student cards, or badge barcodes on Instagram or LinkedIn.'
  }
];
