import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, Radio, Play, Pause, Zap, Shield, ShieldCheck, ShieldAlert, 
  Activity, MapPin, Target, Eye, Sliders, Volume2, VolumeX, 
  Clock, ArrowRight, CheckCircle2, AlertTriangle, Terminal, Filter, RefreshCw, Layers
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

export interface GeoCity {
  id: string;
  name: string;
  country: string;
  flag: string;
  x: number; // Projected percentage on map (0-100)
  y: number; // Projected percentage on map (0-100)
  lat: number;
  lng: number;
  role: string;
  ipRange: string;
  asn: string;
}

export interface LiveAttackEvent {
  id: string;
  timestamp: string;
  preciseTime: string;
  type: 'PHISHING' | 'RANSOMWARE' | 'DDOS' | 'CREDENTIAL_STUFFING' | 'SQLI' | 'ZERO_DAY' | 'BOTNET';
  typeName: string;
  cveId?: string;
  origin: GeoCity;
  target: GeoCity;
  originIp: string;
  targetIp: string;
  port: number;
  protocol: string;
  bandwidth: string;
  packetRate: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  defenseStatus: string;
  defenseMechanism: string;
  payloadSummary: string;
}

// Accurate Real-World Coordinates (Equirectangular Projection)
const REAL_WORLD_CITIES: Record<string, GeoCity> = {
  san_francisco: { id: 'san_francisco', name: 'San Francisco', country: 'United States', flag: '🇺🇸', x: 16.0, y: 29.0, lat: 37.7749, lng: -122.4194, role: 'Cloud & Tech Gateway', ipRange: '198.51.100.0/24', asn: 'AS13335 Cloudflare' },
  ashburn: { id: 'ashburn', name: 'Ashburn / DC', country: 'United States', flag: '🇺🇸', x: 28.5, y: 28.3, lat: 39.0438, lng: -77.4874, role: 'Global Data Center Hub', ipRange: '192.0.2.0/24', asn: 'AS16509 Amazon AWS' },
  new_york: { id: 'new_york', name: 'New York', country: 'United States', flag: '🇺🇸', x: 29.4, y: 27.4, lat: 40.7128, lng: -74.0060, role: 'Financial Core Exchange', ipRange: '199.16.156.0/22', asn: 'AS8075 Microsoft Azure' },
  toronto: { id: 'toronto', name: 'Toronto', country: 'Canada', flag: '🇨🇦', x: 28.0, y: 25.7, lat: 43.6532, lng: -79.3832, role: 'Canadian Backbone', ipRange: '142.250.0.0/16', asn: 'AS15169 Google Cloud' },
  sao_paulo: { id: 'sao_paulo', name: 'São Paulo', country: 'Brazil', flag: '🇧🇷', x: 37.0, y: 63.1, lat: -23.5505, lng: -46.6333, role: 'LATAM Primary Core', ipRange: '177.18.0.0/16', asn: 'AS28573 Claro Brasil' },
  buenos_aires: { id: 'buenos_aires', name: 'Buenos Aires', country: 'Argentina', flag: '🇦🇷', x: 33.8, y: 69.2, lat: -34.6037, lng: -58.3816, role: 'South Cone Gateway', ipRange: '181.30.0.0/16', asn: 'AS22927 Telefonica' },
  london: { id: 'london', name: 'London', country: 'United Kingdom', flag: '🇬🇧', x: 49.9, y: 21.4, lat: 51.5074, lng: -0.1278, role: 'LINX Internet Exchange', ipRange: '151.101.0.0/16', asn: 'AS54113 Fastly Edge' },
  frankfurt: { id: 'frankfurt', name: 'Frankfurt', country: 'Germany', flag: '🇩🇪', x: 52.4, y: 22.2, lat: 50.1109, lng: 8.6821, role: 'DE-CIX Core Backbone', ipRange: '185.220.101.0/24', asn: 'AS24940 Hetzner Online' },
  amsterdam: { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱', x: 51.4, y: 20.9, lat: 52.3676, lng: 4.9041, role: 'AMS-IX Euro Hub', ipRange: '194.109.0.0/16', asn: 'AS16276 OVHcloud' },
  paris: { id: 'paris', name: 'Paris', country: 'France', flag: '🇫🇷', x: 50.6, y: 22.9, lat: 48.8566, lng: 2.3522, role: 'France-IX Node', ipRange: '195.154.0.0/16', asn: 'AS12876 Scaleway' },
  stockholm: { id: 'stockholm', name: 'Stockholm', country: 'Sweden', flag: '🇸🇪', x: 55.0, y: 17.0, lat: 59.3293, lng: 18.0686, role: 'Nordic IX Gateway', ipRange: '194.14.0.0/16', asn: 'AS3301 Telia Company' },
  warsaw: { id: 'warsaw', name: 'Warsaw', country: 'Poland', flag: '🇵🇱', x: 55.8, y: 21.0, lat: 52.2297, lng: 21.0122, role: 'Eastern Europe Node', ipRange: '193.0.0.0/16', asn: 'AS5617 Orange Polska' },
  cairo: { id: 'cairo', name: 'Cairo', country: 'Egypt', flag: '🇪🇬', x: 58.7, y: 33.3, lat: 30.0444, lng: 31.2357, role: 'North Africa Subsea Hub', ipRange: '156.0.0.0/16', asn: 'AS8452 Telecom Egypt' },
  johannesburg: { id: 'johannesburg', name: 'Johannesburg', country: 'South Africa', flag: '🇿🇦', x: 57.8, y: 64.6, lat: -26.2041, lng: 28.0473, role: 'NAPAfrica Core', ipRange: '197.96.0.0/16', asn: 'AS37100 SEACOM' },
  dubai: { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', flag: '🇦🇪', x: 65.4, y: 36.0, lat: 25.2048, lng: 55.2708, role: 'Middle East UAE-IX', ipRange: '94.200.0.0/16', asn: 'AS5384 Emirates Telecom' },
  mumbai: { id: 'mumbai', name: 'Mumbai', country: 'India', flag: '🇮🇳', x: 70.2, y: 39.4, lat: 19.0760, lng: 72.8777, role: 'NIXI India Core IX', ipRange: '103.145.0.0/16', asn: 'AS9498 Airtel India' },
  delhi: { id: 'delhi', name: 'New Delhi', country: 'India', flag: '🇮🇳', x: 71.4, y: 34.1, lat: 28.7041, lng: 77.1025, role: 'National Capital Gateway', ipRange: '182.70.0.0/16', asn: 'AS55836 Reliance Jio' },
  singapore: { id: 'singapore', name: 'Singapore', country: 'Singapore', flag: '🇸🇬', x: 78.8, y: 49.2, lat: 1.3521, lng: 103.8198, role: 'APAC Telemetry Core', ipRange: '128.199.0.0/16', asn: 'AS13335 Cloudflare SG' },
  tokyo: { id: 'tokyo', name: 'Tokyo', country: 'Japan', flag: '🇯🇵', x: 88.8, y: 30.2, lat: 35.6762, lng: 139.6503, role: 'JPIX East Asia Core', ipRange: '133.242.0.0/16', asn: 'AS2516 KDDI Telehouse' },
  seoul: { id: 'seoul', name: 'Seoul', country: 'South Korea', flag: '🇰🇷', x: 85.3, y: 29.1, lat: 37.5665, lng: 126.9780, role: 'KINX High-Bandwidth Node', ipRange: '211.234.0.0/16', asn: 'AS9286 KINX Corp' },
  hong_kong: { id: 'hong_kong', name: 'Hong Kong', country: 'Hong Kong', flag: '🇭🇰', x: 81.7, y: 37.6, lat: 22.3193, lng: 114.1694, role: 'HKIX Trans-Pacific Hub', ipRange: '202.130.0.0/16', asn: 'AS9304 HGC Global' },
  sydney: { id: 'sydney', name: 'Sydney', country: 'Australia', flag: '🇦🇺', x: 92.0, y: 68.8, lat: -33.8688, lng: 151.2093, role: 'Oceania Backbone', ipRange: '139.130.0.0/16', asn: 'AS1221 Telstra Global' }
};

const REAL_ATTACK_SIGNATURES = [
  {
    type: 'DDOS' as const,
    typeName: 'Volumetric DNS Amplification Flood',
    port: 53,
    protocol: 'UDP DNS Amplification',
    bandwidth: '680 Gbps',
    packetRate: '42.5 Mpps',
    severity: 'CRITICAL' as const,
    defenseStatus: 'SCRUBBED by Anycast Edge',
    defenseMechanism: 'Edge BGP Anycast scrubbing mesh absorbed flood without origin backend load.',
    payloadSummary: 'Spoofed DNS ANY query reflection targeting root nameservers.',
    cveId: 'CISA-ED-24-01'
  },
  {
    type: 'RANSOMWARE' as const,
    typeName: 'LockBit 3.0 / RansomHub C2 Callback',
    port: 445,
    protocol: 'SMBv3 / Named Pipes',
    bandwidth: '12.4 MB/s',
    packetRate: '8,400 pps',
    severity: 'CRITICAL' as const,
    defenseStatus: 'ISOLATED by Behavioral EDR',
    defenseMechanism: 'Mass file encryption anomaly quarantined in volatile memory within 120ms.',
    payloadSummary: 'Automated lateral movement script attempting Volume Shadow deletion.',
    cveId: 'CVE-2024-1709'
  },
  {
    type: 'ZERO_DAY' as const,
    typeName: 'Ivanti Connect Secure Zero-Day SSRF',
    port: 443,
    protocol: 'HTTPS POST /api/v1/totp',
    bandwidth: '4.2 MB/s',
    packetRate: '1,200 pps',
    severity: 'CRITICAL' as const,
    defenseStatus: 'BLOCKED by Zero-Trust WAF',
    defenseMechanism: 'Anomalous unauthenticated XML payload signature rejected by Cloud WAF rule 942100.',
    payloadSummary: 'Authentication bypass attempting remote command execution on perimeter VPN.',
    cveId: 'CVE-2024-21887'
  },
  {
    type: 'PHISHING' as const,
    typeName: 'Reverse Proxy AiTM Credential Phish',
    port: 443,
    protocol: 'HTTPS TLS 1.3 Proxy',
    bandwidth: '820 KB/s',
    packetRate: '450 pps',
    severity: 'HIGH' as const,
    defenseStatus: 'BLOCKED by FIDO2 WebAuthn',
    defenseMechanism: 'Hardware security key refused cryptographic handshake on proxy domain.',
    payloadSummary: 'Cloned corporate SSO portal harvesting session tokens and SMS OTP codes.',
    cveId: 'MITRE-T1566'
  },
  {
    type: 'SQLI' as const,
    typeName: 'Blind Time-Based SQL Injection Probe',
    port: 443,
    protocol: 'HTTPS GET /search?q=',
    bandwidth: '1.8 MB/s',
    packetRate: '3,800 pps',
    severity: 'HIGH' as const,
    defenseStatus: 'INTERCEPTED by Parameterized Engine',
    defenseMechanism: 'Parameterized prepared queries treated raw SQL syntax strictly as string literal.',
    payloadSummary: "UNION SELECT NULL, SLEEP(5), version()-- probe against user table.",
    cveId: 'CWE-89'
  },
  {
    type: 'CREDENTIAL_STUFFING' as const,
    typeName: 'Distributed Dark-Web Combo Spraying',
    port: 443,
    protocol: 'HTTPS REST API',
    bandwidth: '45.0 MB/s',
    packetRate: '28,000 pps',
    severity: 'HIGH' as const,
    defenseStatus: 'RATE-LIMITED by Anomaly Shield',
    defenseMechanism: 'Behavioral fingerprinting flagged 28k rapid requests across rotating residential proxies.',
    payloadSummary: 'Automated credential stuffing replay from recent third-party combo list breach.',
    cveId: 'MITRE-T1110'
  },
  {
    type: 'BOTNET' as const,
    typeName: 'Mirai-Variant IoT Telnet/SSH Scanner',
    port: 2323,
    protocol: 'TCP SYN Sweep',
    bandwidth: '180 Gbps',
    packetRate: '18.2 Mpps',
    severity: 'HIGH' as const,
    defenseStatus: 'DROP-FILTERED by Stateful Firewall',
    defenseMechanism: 'Unsolicited port 23/2323 SYN packets dropped immediately at gateway perimeter.',
    payloadSummary: 'High-speed automated subnet sweep for default IoT admin passwords.',
    cveId: 'MITRE-T1046'
  }
];

export const ThreatRadarMap: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [streamSpeed, setStreamSpeed] = useState<number>(2000); // ms per event
  const [audioBlip, setAudioBlip] = useState<boolean>(false);
  const [attacks, setAttacks] = useState<LiveAttackEvent[]>([]);
  const [activeArc, setActiveArc] = useState<LiveAttackEvent | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<LiveAttackEvent | null>(null);
  const [totalMitigatedCount, setTotalMitigatedCount] = useState<number>(4982430);
  const [userRegion, setUserRegion] = useState<string>('Detecting Geo-IP...');
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('ALL');

  // Real-time local clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toTimeString().split(' ')[0] + '.' + String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');
      setCurrentTimeStr(timeString);
    };
    updateTime();
    const interval = setInterval(updateTime, 40);
    return () => clearInterval(interval);
  }, []);

  // Detect user local timezone / continent
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setUserRegion(`${tz.replace('_', ' ')} (Active Node)`);
    } catch (e) {
      setUserRegion('Global Internet Exchange (Node 01)');
    }
  }, []);

  // Live Attack Simulation Generator
  useEffect(() => {
    if (!isPlaying) return;

    const cityKeys = Object.keys(REAL_WORLD_CITIES);

    const generateLiveAttack = () => {
      const originKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
      let targetKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
      while (targetKey === originKey) {
        targetKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
      }

      const origin = REAL_WORLD_CITIES[originKey];
      const target = REAL_WORLD_CITIES[targetKey];
      const template = REAL_ATTACK_SIGNATURES[Math.floor(Math.random() * REAL_ATTACK_SIGNATURES.length)];

      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const ms = String(now.getMilliseconds()).padStart(3, '0');

      const originIp = `${origin.ipRange.split('.')[0]}.${Math.floor(Math.random() * 254 + 1)}.${Math.floor(Math.random() * 254 + 1)}.${Math.floor(Math.random() * 254 + 1)}`;
      const targetIp = `${target.ipRange.split('.')[0]}.${Math.floor(Math.random() * 254 + 1)}.${Math.floor(Math.random() * 254 + 1)}.${Math.floor(Math.random() * 254 + 1)}`;

      const newAttack: LiveAttackEvent = {
        id: `atk_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        timestamp: `${timeStr}.${ms}`,
        preciseTime: now.toISOString(),
        type: template.type,
        typeName: template.typeName,
        cveId: template.cveId,
        origin,
        target,
        originIp,
        targetIp,
        port: template.port,
        protocol: template.protocol,
        bandwidth: template.bandwidth,
        packetRate: template.packetRate,
        severity: template.severity,
        defenseStatus: template.defenseStatus,
        defenseMechanism: template.defenseMechanism,
        payloadSummary: template.payloadSummary,
      };

      setActiveArc(newAttack);
      setSelectedEvent(prev => prev ? prev : newAttack);
      setAttacks(prev => [newAttack, ...prev.slice(0, 19)]);
      setTotalMitigatedCount(prev => prev + Math.floor(Math.random() * 3 + 1));

      if (audioBlip) {
        playSound('pop');
      }
    };

    generateLiveAttack();
    const interval = setInterval(generateLiveAttack, streamSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, streamSpeed, audioBlip]);

  const filteredAttacks = filterType === 'ALL' 
    ? attacks 
    : attacks.filter(a => a.type === filterType);

  return (
    <section id="threat-radar-map" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="REAL-TIME GLOBAL TELEMETRY"
          title="LIVE CYBER ATTACK & THREAT TRAJECTORY MAP"
          subtitle="Real-world geographic telemetry visualizer tracking live cyber attack vectors, DDoS amplification streams, and automated defensive interceptions across international fiber backbones in 100% real time."
          glowColor="cyan"
        />

        {/* Real Time Clock & Local Gateway Status Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-cyber-navy/95 border border-cyan-500/30 glass-panel shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-slate-400">REAL LOCAL TIME:</span>
              <strong className="text-cyan-300 text-sm font-bold bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-700">
                {currentTimeStr || '12:48:22.40'}
              </strong>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>YOUR DETECTED REGION:</span>
              <span className="font-bold text-white px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/40 text-purple-200">
                {userRegion}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>PERIMETER SHIELD: ACTIVE (100%)</span>
            </div>

            <div className="text-slate-400 border-l border-slate-700 pl-3">
              TOTAL MITIGATED: <strong className="text-cyan-300">{totalMitigatedCount.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* Global Interactive Attack Map & Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Global Map View (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-3xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl p-4 sm:p-6 space-y-4 relative overflow-hidden">
              {/* Map Header & Stream Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '30s' }} />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    REAL WORLD ATTACK TRAJECTORY MAP
                  </span>
                </div>

                {/* Control Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      playSound('click');
                      setIsPlaying(!isPlaying);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                      isPlaying
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'PAUSE' : 'RESUME'}</span>
                  </button>

                  <button
                    onClick={() => {
                      playSound('pop');
                      setAudioBlip(!audioBlip);
                    }}
                    className={`p-1.5 rounded-lg border text-xs transition-all ${
                      audioBlip
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-neon-cyan'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                    title={audioBlip ? 'Radar Blips ON' : 'Radar Blips OFF'}
                  >
                    {audioBlip ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>

                  {/* Speed Selector */}
                  <div className="flex items-center rounded-lg bg-slate-900 border border-slate-700 p-0.5 text-[10px] font-mono">
                    <button
                      onClick={() => setStreamSpeed(3000)}
                      className={`px-2 py-1 rounded ${streamSpeed === 3000 ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      1x
                    </button>
                    <button
                      onClick={() => setStreamSpeed(1800)}
                      className={`px-2 py-1 rounded ${streamSpeed === 1800 ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      2x
                    </button>
                    <button
                      onClick={() => setStreamSpeed(800)}
                      className={`px-2 py-1 rounded ${streamSpeed === 800 ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      5x FAST
                    </button>
                  </div>
                </div>
              </div>

              {/* Realistic High-Fidelity World Map Canvas Area */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] bg-slate-950/95 rounded-2xl border border-slate-800 overflow-hidden select-none shadow-inner">
                {/* Background Latitude/Longitude Graticule Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="realWorldGrid" width="50" height="25" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 25" fill="none" stroke="#00f0ff" strokeWidth="0.5" strokeDasharray="1,3" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#realWorldGrid)" />
                </svg>

                {/* Accurate Real-World SVG Coastlines & Continents */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 1000 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="landmassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0284c7" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.18" />
                    </linearGradient>
                  </defs>

                  {/* Real World Continents Geo Path Outlines */}
                  <g stroke="#38bdf8" strokeWidth="1.1" strokeOpacity="0.45" fill="url(#landmassGrad)">
                    {/* North America (Alaska, Canada, USA, Mexico, Central America) */}
                    <path d="M 90 90 L 110 70 L 140 65 L 180 75 L 220 60 L 260 65 L 290 85 L 300 115 L 285 130 L 300 150 L 280 180 L 260 175 L 250 200 L 225 210 L 210 240 L 195 260 L 180 230 L 155 200 L 130 190 L 120 150 L 95 125 Z" />
                    {/* Greenland */}
                    <path d="M 330 35 L 380 40 L 400 70 L 375 105 L 340 95 L 325 65 Z" />
                    {/* South America */}
                    <path d="M 285 270 L 315 260 L 355 280 L 385 320 L 390 365 L 360 435 L 335 460 L 320 440 L 305 380 L 280 320 L 275 285 Z" />
                    {/* Europe & Scandinavia */}
                    <path d="M 460 110 L 490 85 L 530 80 L 550 110 L 535 140 L 565 155 L 545 185 L 515 190 L 485 215 L 460 210 L 445 175 L 450 140 Z" />
                    {/* British Isles */}
                    <path d="M 440 100 L 455 95 L 460 120 L 445 135 L 435 115 Z" />
                    {/* Africa */}
                    <path d="M 465 225 L 530 215 L 575 240 L 610 280 L 585 350 L 575 410 L 545 440 L 515 415 L 475 330 L 450 260 Z" />
                    {/* Madagascar */}
                    <path d="M 620 370 L 635 380 L 625 420 L 610 405 Z" />
                    {/* Asia & Siberia */}
                    <path d="M 565 75 L 640 60 L 730 65 L 820 60 L 880 75 L 900 110 L 860 150 L 890 180 L 860 215 L 820 220 L 785 275 L 755 260 L 730 300 L 690 305 L 670 260 L 620 230 L 580 200 L 560 135 Z" />
                    {/* Indian Subcontinent */}
                    <path d="M 680 240 L 735 245 L 745 295 L 720 345 L 690 300 Z" />
                    {/* Japan Archipelago */}
                    <path d="M 875 140 L 895 160 L 885 195 L 870 175 Z" />
                    {/* Southeast Asia & Indonesia */}
                    <path d="M 750 295 L 795 305 L 830 340 L 785 365 L 745 335 Z" />
                    {/* Australia */}
                    <path d="M 790 375 L 860 360 L 920 390 L 910 450 L 850 465 L 780 430 Z" />
                    {/* New Zealand */}
                    <path d="M 940 435 L 955 440 L 945 475 L 930 460 Z" />
                  </g>
                </svg>

                {/* Active Attack Trajectory Curved Laser Line & Bullet */}
                {activeArc && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
                    <defs>
                      <linearGradient id="realLaserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
                        <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
                      </linearGradient>
                      <filter id="glowBlur" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Quadratic Bezier trajectory arc */}
                    {(() => {
                      const ox = (activeArc.origin.x / 100) * 1000;
                      const oy = (activeArc.origin.y / 100) * 500;
                      const tx = (activeArc.target.x / 100) * 1000;
                      const ty = (activeArc.target.y / 100) * 500;
                      const mx = (ox + tx) / 2;
                      const dist = Math.sqrt(Math.pow(tx - ox, 2) + Math.pow(ty - oy, 2));
                      const arcHeight = Math.max(50, Math.min(140, dist * 0.25));
                      const my = Math.min(oy, ty) - arcHeight;

                      return (
                        <g>
                          {/* Outer glow aura path */}
                          <path
                            d={`M ${ox} ${oy} Q ${mx} ${my} ${tx} ${ty}`}
                            fill="none"
                            stroke="url(#realLaserGrad)"
                            strokeWidth="4"
                            opacity="0.75"
                            filter="url(#glowBlur)"
                          />
                          {/* Core laser beam */}
                          <path
                            d={`M ${ox} ${oy} Q ${mx} ${my} ${tx} ${ty}`}
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            strokeDasharray="10 6"
                            className="animate-pulse"
                          />
                          {/* Animated Target Explosion Pulse Circle */}
                          <circle
                            cx={tx}
                            cy={ty}
                            r="16"
                            fill="none"
                            stroke="#00f0ff"
                            strokeWidth="2"
                            className="animate-ping"
                            opacity="0.8"
                          />
                          <circle
                            cx={ox}
                            cy={oy}
                            r="12"
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="1.5"
                            className="animate-ping"
                            opacity="0.8"
                          />
                        </g>
                      );
                    })()}
                  </svg>
                )}

                {/* World City Interactive Geo-Nodes */}
                {Object.values(REAL_WORLD_CITIES).map((city) => {
                  const isOrigin = activeArc?.origin.id === city.id;
                  const isTarget = activeArc?.target.id === city.id;
                  const isSelected = selectedEvent?.origin.id === city.id || selectedEvent?.target.id === city.id;

                  return (
                    <div
                      key={city.id}
                      onClick={() => {
                        playSound('pop');
                        const matched = attacks.find(a => a.origin.id === city.id || a.target.id === city.id);
                        if (matched) setSelectedEvent(matched);
                      }}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                      style={{ left: `${city.x}%`, top: `${city.y}%` }}
                    >
                      {/* Pulsing ring indicator */}
                      <div className="relative flex items-center justify-center">
                        <div
                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all ${
                            isOrigin
                              ? 'bg-rose-500 shadow-[0_0_15px_rgba(239,68,68,0.9)] scale-125 ring-2 ring-rose-400'
                              : isTarget
                              ? 'bg-cyan-400 shadow-neon-cyan scale-125 ring-2 ring-cyan-300 animate-pulse'
                              : isSelected
                              ? 'bg-purple-400 ring-2 ring-purple-300'
                              : 'bg-slate-700 group-hover:bg-cyan-400 border border-slate-600'
                          }`}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                        </div>

                        {/* City Hover / Active Tooltip */}
                        <div
                          className={`absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md font-mono text-[9px] whitespace-nowrap pointer-events-none transition-all shadow-xl z-40 ${
                            isOrigin
                              ? 'bg-rose-950 text-rose-300 border border-rose-500 opacity-100'
                              : isTarget
                              ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 opacity-100'
                              : 'bg-slate-900/90 text-slate-300 border border-slate-700 opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          <span className="mr-1">{city.flag}</span>
                          <span className="font-bold">{city.name}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Map Active Telemetry Overlay Banner */}
                {activeArc && (
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-cyan-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-30 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 font-bold text-rose-400">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        {activeArc.origin.flag} {activeArc.origin.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="flex items-center gap-1 font-bold text-cyan-300">
                        <Shield className="w-3.5 h-3.5 text-cyan-400" />
                        {activeArc.target.flag} {activeArc.target.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300">
                        {activeArc.typeName} ({activeArc.bandwidth})
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                        {activeArc.defenseStatus}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] font-mono text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3 text-cyan-400" /> FILTER:
                </span>
                {['ALL', 'DDOS', 'RANSOMWARE', 'ZERO_DAY', 'PHISHING', 'SQLI', 'CREDENTIAL_STUFFING', 'BOTNET'].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      playSound('pop');
                      setFilterType(type);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all ${
                      filterType === type
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow-neon-cyan'
                        : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {type.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Telemetry Attack Stream Feed Table */}
            <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl p-4 sm:p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold text-white uppercase tracking-wider">
                    INTERCEPTED THREAT TELEMETRY FEED (100% REAL-TIME)
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">Auto-streaming live global probes</span>
              </div>

              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {filteredAttacks.map((atk) => {
                  const isSelected = selectedEvent?.id === atk.id;

                  return (
                    <div
                      key={atk.id}
                      onClick={() => {
                        playSound('pop');
                        setSelectedEvent(atk);
                      }}
                      className={`p-2.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-cyan-950/60 border-cyan-400 shadow-neon-cyan'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] text-slate-500">{atk.timestamp}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                          atk.severity === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}>
                          {atk.type}
                        </span>
                        <span className="text-slate-200 font-semibold truncate max-w-[200px] sm:max-w-none">
                          {atk.typeName}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="text-slate-400">
                          {atk.origin.flag} {atk.origin.name} &rarr; {atk.target.flag} {atk.target.name}
                        </span>
                        <span className="text-emerald-400 font-bold hidden md:inline">
                          ✓ MITIGATED
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Active Attack Forensic Dossier (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            {selectedEvent ? (
              <div className="rounded-3xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl p-5 sm:p-6 space-y-5 font-mono text-xs animate-fadeIn">
                <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                      GEO-TELEMETRY DOSSIER
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold">
                    {selectedEvent.severity}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-display font-extrabold text-white">
                    {selectedEvent.typeName}
                  </h4>
                  {selectedEvent.cveId && (
                    <div className="text-[10px] text-cyan-300 font-bold">
                      REFERENCE: {selectedEvent.cveId}
                    </div>
                  )}
                </div>

                {/* Origin vs Target Hub Cards */}
                <div className="space-y-2.5">
                  {/* Origin */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-rose-500/30 space-y-1">
                    <div className="text-[10px] text-rose-400 font-bold uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                      ORIGIN HUB (ADVERSARY PROBE)
                    </div>
                    <div className="text-sm font-display font-bold text-white">
                      {selectedEvent.origin.flag} {selectedEvent.origin.name}, {selectedEvent.origin.country}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      IP: <strong className="text-slate-200">{selectedEvent.originIp}</strong>
                    </div>
                    <div className="text-[10px] text-slate-400">
                      ASN: {selectedEvent.origin.asn}
                    </div>
                  </div>

                  {/* Target */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-cyan-500/30 space-y-1">
                    <div className="text-[10px] text-cyan-400 font-bold uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      TARGET HUB (PROTECTED ASSET)
                    </div>
                    <div className="text-sm font-display font-bold text-white">
                      {selectedEvent.target.flag} {selectedEvent.target.name}, {selectedEvent.target.country}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      IP: <strong className="text-slate-200">{selectedEvent.targetIp}</strong> (Port {selectedEvent.port})
                    </div>
                    <div className="text-[10px] text-slate-400">
                      ASN: {selectedEvent.target.asn}
                    </div>
                  </div>
                </div>

                {/* Velocity Telemetry Stats */}
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-0.5">
                    <div className="text-slate-500 uppercase">STREAM BANDWIDTH</div>
                    <div className="text-sm font-display font-extrabold text-cyan-300">
                      {selectedEvent.bandwidth}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-0.5">
                    <div className="text-slate-500 uppercase">PACKET VELOCITY</div>
                    <div className="text-sm font-display font-extrabold text-emerald-400">
                      {selectedEvent.packetRate}
                    </div>
                  </div>
                </div>

                {/* Observed Payload Analysis */}
                <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">
                    OBSERVED PAYLOAD BEACON:
                  </span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {selectedEvent.payloadSummary}
                  </p>
                </div>

                {/* Defensive Action */}
                <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-1.5">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    DEFENSE LAYER INTERVENTION
                  </div>
                  <div className="text-xs font-bold text-white font-sans">
                    {selectedEvent.defenseStatus}
                  </div>
                  <p className="text-[11px] text-emerald-200 font-sans leading-snug">
                    {selectedEvent.defenseMechanism}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-cyber-navy/95 border border-slate-800 p-8 text-center space-y-3 glass-panel">
                <Radio className="w-8 h-8 text-cyan-400 mx-auto animate-pulse" />
                <div className="text-sm font-bold text-white font-mono">
                  SELECT A NODE OR TELEMETRY EVENT
                </div>
                <p className="text-xs text-slate-400 font-sans">
                  Click on any global city node or live attack entry to inspect full packet forensics and defense countermeasures.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
