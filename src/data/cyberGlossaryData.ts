export interface GlossaryTerm {
  term: string;
  pronunciation?: string;
  category: string;
  definition: string;
  realWorldExample: string;
  whyItMatters: string;
}

export const CYBER_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'ZERO-DAY',
    pronunciation: '/ˌzɪərəʊ ˈdeɪ/',
    category: 'Vulnerability Research',
    definition: 'A software vulnerability that is unknown to the vendor, leaving zero days for developers to create a patch before potential exploitation.',
    realWorldExample: 'A flaw in a web browser discovered by attackers before the browser company knows it exists.',
    whyItMatters: 'Zero-days represent the highest-risk category of vulnerabilities because no software updates exist to block them at discovery.'
  },
  {
    term: 'SALTING & HASHING',
    pronunciation: '/ˈsɔːltɪŋ ænd ˈhæʃɪŋ/',
    category: 'Cryptography & Data Storage',
    definition: 'Adding unique random strings (salts) to passwords before passing them through a one-way mathematical function (hash).',
    realWorldExample: 'Transforming "MySecretPass" + random salt "9xK2!" into a 64-character irreversibly encrypted string.',
    whyItMatters: 'Prevents attackers from using precomputed "Rainbow Tables" to instantly crack stolen database passwords in bulk.'
  },
  {
    term: 'AIR GAP',
    pronunciation: '/ˈeə ɡæp/',
    category: 'Physical & Network Security',
    definition: 'A security measure ensuring that a secure computer network is physically isolated from unsecured networks, such as the public internet.',
    realWorldExample: 'Nuclear facility control systems or military defense workstations kept completely detached from Wi-Fi or internet cables.',
    whyItMatters: 'Immune to remote internet attacks; data can only enter via physically inspected, quarantined hardware media.'
  },
  {
    term: 'HONEYPOT',
    pronunciation: '/ˈhʌnɪˌpɒt/',
    category: 'Deception & Threat Intel',
    definition: 'A decoy computer system intended to mimic likely targets of cyber attacks to lure in hackers and study their methods.',
    realWorldExample: 'A fake, vulnerable database intentionally exposed on the internet to record what exploit tools attackers deploy.',
    whyItMatters: 'Gives defenders early warning intelligence and telemetry regarding emerging attacker tactics and zero-day scans.'
  },
  {
    term: 'FIDO2 & WEBAUTHN',
    pronunciation: '/ˈfaɪdəʊ tuː/',
    category: 'Modern Authentication',
    definition: 'Open authentication standards using public-key cryptography and biometrics/hardware keys to replace passwords with phishing-proof logins.',
    realWorldExample: 'Using Touch ID, Windows Hello, or a YubiKey to log into Google or GitHub without typing a password.',
    whyItMatters: 'Cryptographically bound to authentic origin domains, making it physically impossible for cloned phishing sites to steal credentials.'
  },
  {
    term: 'BOTNET',
    pronunciation: '/ˈbɒtnɛt/',
    category: 'Malware & Infrastructure',
    definition: 'A network of private computers and smart IoT devices infected with malicious software and controlled as a group without the owners’ knowledge.',
    realWorldExample: '100,000 compromised home security cameras commanded to send millions of junk requests to knock a website offline (DDoS).',
    whyItMatters: 'Allows individual cybercriminals to harness massive computing and network bandwidth for distributed attacks.'
  }
];
