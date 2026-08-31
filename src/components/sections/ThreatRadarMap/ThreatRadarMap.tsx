import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, Radio, Play, Pause, Zap, Shield, ShieldCheck, ShieldAlert, 
  Activity, MapPin, Target, Eye, Sliders, Volume2, VolumeX, 
  Clock, ArrowRight, CheckCircle2, AlertTriangle, Terminal, Filter, RefreshCw
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';

export interface GeoCity {
  id: string;
  name: string;
  country: string;
  flag: string;
  x: number; // Percentage on map (0-100)
  y: number; // Percentage on map (0-100)
  lat: number;
  lng: number;
  role: string;
  ipRange: string;
}

export interface LiveAttackEvent {
  id: string;
  timestamp: string;
  preciseTime: string;
  type: 'PHISHING' | 'RANSOMWARE' | 'DDOS' | 'CREDENTIAL_STUFFING' | 'SQLI' | 'ZERO_DAY' | 'MALWARE';
  typeName: string;
  origin: GeoCity;
  target: GeoCity;
  originIp: string;
  targetIp: string;
  port: number;
  protocol: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  defenseStatus: string;
  defenseMechanism: string;
  payloadSummary: string;
}

const GLOBAL_CITIES: Record<string, GeoCity> = {
  san_francisco: { id: 'san_francisco', name: 'San Francisco', country: 'United States', flag: '🇺🇸', x: 18, y: 38, lat: 37.7749, lng: -122.4194, role: 'Cloud & Tech Gateway', ipRange: '198.51.100.0/24' },
  ashburn: { id: 'ashburn', name: 'Ashburn, VA', country: 'United States', flag: '🇺🇸', x: 28, y: 39, lat: 39.0438, lng: -77.4874, role: 'Data Center Hub', ipRange: '192.0.2.0/24' },
  toronto: { id: 'toronto', name: 'Toronto', country: 'Canada', flag: '🇨🇦', x: 26, y: 33, lat: 43.6532, lng: -79.3832, role: 'Financial Core Node', ipRange: '142.250.0.0/16' },
  sao_paulo: { id: 'sao_paulo', name: 'São Paulo', country: 'Brazil', flag: '🇧🇷', x: 36, y: 73, lat: -23.5505, lng: -46.6333, role: 'LATAM Backbone', ipRange: '177.18.0.0/16' },
  london: { id: 'london', name: 'London', country: 'United Kingdom', flag: '🇬🇧', x: 47, y: 28, lat: 51.5074, lng: -0.1278, role: 'European FinTech Hub', ipRange: '151.101.0.0/16' },
  frankfurt: { id: 'frankfurt', name: 'Frankfurt', country: 'Germany', flag: '🇩🇪', x: 51, y: 31, lat: 50.1109, lng: 8.6821, role: 'DE-CIX Internet Exchange', ipRange: '185.220.101.0/24' },
  amsterdam: { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱', x: 49, y: 29, lat: 52.3676, lng: 4.9041, role: 'AMS-IX Transit Hub', ipRange: '194.109.0.0/16' },
  mumbai: { id: 'mumbai', name: 'Mumbai', country: 'India', flag: '🇮🇳', x: 67, y: 49, lat: 19.0760, lng: 72.8777, role: 'South Asia Core Exchange', ipRange: '103.145.0.0/16' },
  singapore: { id: 'singapore', name: 'Singapore', country: 'Singapore', flag: '🇸🇬', x: 77, y: 57, lat: 1.3521, lng: 103.8198, role: 'APAC Telemetry Mesh', ipRange: '128.199.0.0/16' },
  tokyo: { id: 'tokyo', name: 'Tokyo', country: 'Japan', flag: '🇯🇵', x: 86, y: 39, lat: 35.6762, lng: 139.6503, role: 'East Asia Gateway', ipRange: '133.242.0.0/16' },
  seoul: { id: 'seoul', name: 'Seoul', country: 'South Korea', flag: '🇰🇷', x: 83, y: 38, lat: 37.5665, lng: 126.9780, role: 'Fiber High-Bandwidth Node', ipRange: '211.234.0.0/16' },
  sydney: { id: 'sydney', name: 'Sydney', country: 'Australia', flag: '🇦🇺', x: 88, y: 79, lat: -33.8688, lng: 151.2093, role: 'Oceania Backbone', ipRange: '139.130.0.0/16' },
};

const ATTACK_TEMPLATES = [
  {
    type: 'PHISHING' as const,
    typeName: 'Spear-Phishing Credential Harvest (OAuth)',
    port: 443,
    protocol: 'HTTPS / TLS 1.3',
    severity: 'CRITICAL' as const,
    defenseStatus: 'BLOCKED by FIDO2 WebAuthn',
    defenseMechanism: 'Hardware bound cryptographic key rejected fake lookalike domain proxy.',
    payloadSummary: 'Spoofed campus & corporate SSO login page payload harvesting session cookies.',
  },
  {
    type: 'RANSOMWARE' as const,
    typeName: 'LockBit 3.0 Extortion Command Beacon',
    port: 445,
    protocol: 'SMBv3 / RPC',
    severity: 'CRITICAL' as const,
    defenseStatus: 'ISOLATED by Behavioral EDR',
    defenseMechanism: 'Mass encryption anomaly detected in volatile memory; endpoint quarantined.',
    payloadSummary: 'Automated lateral movement script attempting volume shadow copy deletion.',
  },
  {
    type: 'DDOS' as const,
    typeName: 'Volumetric UDP Reflection Flood (480 Gbps)',
    port: 53,
    protocol: 'UDP DNS Amplification',
    severity: 'HIGH' as const,
    defenseStatus: 'SCRUBBED by Anycast CDN Edge',
    defenseMechanism: 'Multi-terabit edge scrubbing mesh absorbed packet spike without origin impact.',
    payloadSummary: 'Mirai-variant botnet sending spoofed DNS requests to exhaust gateway bandwidth.',
  },
  {
    type: 'CREDENTIAL_STUFFING' as const,
    typeName: 'Dark-Web Breach Replay Spraying',
    port: 443,
    protocol: 'HTTPS API Replay',
    severity: 'HIGH' as const,
    defenseStatus: 'RATE-LIMITED & CAPTCHA Enforced',
    defenseMechanism: 'Behavioral fingerprinting flagged 12,000 rapid password tests per second.',
    payloadSummary: 'Automated replay of breached credential combos against public REST API login form.',
  },
  {
    type: 'SQLI' as const,
    typeName: 'SQL Injection Database Exfiltration Probe',
    port: 443,
    protocol: 'HTTPS POST Form',
    severity: 'HIGH' as const,
    defenseStatus: 'INTERCEPTED by Web App Firewall',
    defenseMechanism: 'Parameterized prepared queries rendered UNION SELECT injection harmless.',
    payloadSummary: 'Crafted malicious SQL syntax attempting to dump backend user credentials table.',
  },
  {
    type: 'ZERO_DAY' as const,
    typeName: 'HTTP/2 Rapid Reset Remote Execution Probe',
    port: 443,
    protocol: 'HTTP/2 Stream Multiplex',
    severity: 'CRITICAL' as const,
    defenseStatus: 'BLOCKED by Intrusion Prevention (IPS)',
    defenseMechanism: 'Zero-day stream anomaly throttled before kernel memory exhaustion occurred.',
    payloadSummary: 'Continuous RST_STREAM frame barrage designed to bypass traditional rate limiters.',
  },
  {
    type: 'MALWARE' as const,
    typeName: 'Infostealer Trojan Memory Injector',
    port: 8443,
    protocol: 'Custom Encrypted C2',
    severity: 'HIGH' as const,
    defenseStatus: 'NEUTRALIZED by Endpoint Sandbox',
    defenseMechanism: 'Host sandbox prevented DLL sideloading and blocked unauthorized browser keystroke hooks.',
    payloadSummary: 'Disguised productivity utility installer containing encrypted infostealer payload.',
  },
];

export const ThreatRadarMap: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [streamSpeed, setStreamSpeed] = useState<number>(2000); // ms per attack
  const [filterType, setFilterType] = useState<string>('ALL');
  const [audioBlip, setAudioBlip] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('');
  const [userRegion, setUserRegion] = useState<string>('Local Gateway');

  const [attacks, setAttacks] = useState<LiveAttackEvent[]>([]);
  const [activeArc, setActiveArc] = useState<LiveAttackEvent | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<LiveAttackEvent | null>(null);
  const [totalMitigatedCount, setTotalMitigatedCount] = useState<number>(142890);

  // Clock updater with millisecond accuracy
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
      setUserRegion(tz);
    } catch {
      setUserRegion('UTC Gateway');
    }

    const clockTimer = setInterval(() => {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0')}`;
      setCurrentTimeStr(timeStr);
    }, 100);

    return () => clearInterval(clockTimer);
  }, []);

  // Attack generator helper
  const generateRandomAttack = (): LiveAttackEvent => {
    const cityKeys = Object.keys(GLOBAL_CITIES);
    const originKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
    let targetKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
    while (targetKey === originKey) {
      targetKey = cityKeys[Math.floor(Math.random() * cityKeys.length)];
    }

    const template = ATTACK_TEMPLATES[Math.floor(Math.random() * ATTACK_TEMPLATES.length)];
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const origin = GLOBAL_CITIES[originKey];
    const target = GLOBAL_CITIES[targetKey];

    return {
      id: `EVT-${Date.now()}-${Math.floor(Math.random() * 900)}`,
      timestamp: timeStr,
      preciseTime: `${timeStr}.${String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0')}`,
      type: template.type,
      typeName: template.typeName,
      origin,
      target,
      originIp: `${Math.floor(Math.random() * 180) + 20}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      targetIp: `${Math.floor(Math.random() * 180) + 20}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      port: template.port,
      protocol: template.protocol,
      severity: template.severity,
      defenseStatus: template.defenseStatus,
      defenseMechanism: template.defenseMechanism,
      payloadSummary: template.payloadSummary,
    };
  };

  // Seed initial attacks
  useEffect(() => {
    const initialList: LiveAttackEvent[] = [];
    for (let i = 0; i < 6; i++) {
      initialList.push(generateRandomAttack());
    }
    setAttacks(initialList);
    setActiveArc(initialList[0]);
    setSelectedEvent(initialList[0]);
  }, []);

  // Attack Stream Simulation Loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const newAttack = generateRandomAttack();

      if (audioBlip) {
        playSound('scan');
      }

      setActiveArc(newAttack);
      setTotalMitigatedCount((prev) => prev + 1);

      setAttacks((prev) => [newAttack, ...prev.slice(0, 14)]);
    }, streamSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, streamSpeed, audioBlip]);

  const filteredAttacks = filterType === 'ALL'
    ? attacks
    : attacks.filter(a => {
        if (filterType === 'PHISHING') return a.type === 'PHISHING' || a.type === 'CREDENTIAL_STUFFING';
        if (filterType === 'RANSOMWARE') return a.type === 'RANSOMWARE';
        if (filterType === 'DDOS') return a.type === 'DDOS';
        if (filterType === 'WEB') return a.type === 'SQLI' || a.type === 'ZERO_DAY';
        return true;
      });

  const getSeverityBadge = (sev: string) => {
    if (sev === 'CRITICAL') return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    if (sev === 'HIGH') return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
  };

  return (
    <section id="threat-radar-map" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        <SectionHeader
          badge="REAL-TIME GLOBAL TELEMETRY"
          title="LIVE CYBER ATTACK & PHISHING SIMULATION"
          subtitle="Real-world geographic telemetry visualizer mapping live simulated attack trajectories across international fiber nodes, defense perimeters, and active mitigations in real time."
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
            <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 glass-panel shadow-2xl p-4 sm:p-6 space-y-4 relative overflow-hidden">
              {/* Map Header & Stream Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '30s' }} />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    GLOBAL ATTACK TRAJECTORY MAP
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
                      onClick={() => setStreamSpeed(900)}
                      className={`px-2 py-1 rounded ${streamSpeed === 900 ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      5x FAST
                    </button>
                  </div>
                </div>
              </div>

              {/* Stylized Cyber World Map Canvas Area */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] bg-slate-950/90 rounded-xl border border-slate-800 overflow-hidden select-none">
                {/* Background Latitude/Longitude Grid Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="worldGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00f0ff" strokeWidth="0.5" strokeDasharray="2,2" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#worldGrid)" />
                </svg>

                {/* Stylized Continents Outlines SVG */}
                <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" viewBox="0 0 1000 500" fill="none" stroke="#3b82f6" strokeWidth="1.2">
                  {/* North America */}
                  <path d="M 120 100 Q 220 80 280 140 Q 300 220 220 280 Q 140 220 120 100 Z" fill="rgba(59, 130, 246, 0.08)" />
                  {/* South America */}
                  <path d="M 300 300 Q 380 340 360 440 Q 300 480 280 380 Z" fill="rgba(59, 130, 246, 0.08)" />
                  {/* Europe & Africa */}
                  <path d="M 450 120 Q 550 100 560 200 Q 520 280 440 220 Z" fill="rgba(59, 130, 246, 0.08)" />
                  <path d="M 460 230 Q 570 250 560 380 Q 480 440 440 320 Z" fill="rgba(59, 130, 246, 0.08)" />
                  {/* Asia */}
                  <path d="M 580 100 Q 820 90 850 240 Q 740 320 620 220 Z" fill="rgba(59, 130, 246, 0.08)" />
                  {/* Australia */}
                  <path d="M 800 350 Q 920 340 900 440 Q 820 450 780 400 Z" fill="rgba(59, 130, 246, 0.08)" />
                </svg>

                {/* Active Attack Trajectory Curved Laser Line */}
                {activeArc && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
                    <defs>
                      <linearGradient id="laserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
                        <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
                      </linearGradient>
                    </defs>

                    {/* Quadratic Bezier trajectory arc */}
                    {(() => {
                      const ox = (activeArc.origin.x / 100) * 1000;
                      const oy = (activeArc.origin.y / 100) * 500;
                      const tx = (activeArc.target.x / 100) * 1000;
                      const ty = (activeArc.target.y / 100) * 500;
                      const mx = (ox + tx) / 2;
                      const my = Math.min(oy, ty) - 80;

                      return (
                        <g>
                          {/* Outer glow blur path */}
                          <path
                            d={`M ${ox} ${oy} Q ${mx} ${my} ${tx} ${ty}`}
                            fill="none"
                            stroke="url(#laserGrad)"
                            strokeWidth="3.5"
                            opacity="0.85"
                            className="animate-pulse"
                          />
                          {/* Sharp inner laser beam */}
                          <path
                            d={`M ${ox} ${oy} Q ${mx} ${my} ${tx} ${ty}`}
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="1.2"
                            strokeDasharray="8 6"
                            className="animate-circuit-pulse"
                          />
                        </g>
                      );
                    })()}
                  </svg>
                )}

                {/* World City Interactive Geo-Nodes */}
                {Object.values(GLOBAL_CITIES).map((city) => {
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
                      <div className={`relative flex items-center justify-center`}>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                            isOrigin
                              ? 'bg-rose-500 border-rose-300 shadow-[0_0_15px_#ef4444] scale-150 animate-ping'
                              : isTarget
                              ? 'bg-cyan-400 border-cyan-200 shadow-[0_0_15px_#00f0ff] scale-150 animate-ping'
                              : isSelected
                              ? 'bg-purple-400 border-purple-300 shadow-[0_0_12px_#a855f7] scale-125'
                              : 'bg-slate-800 border-cyan-500/40 hover:border-cyan-400 hover:scale-125'
                          }`}
                        />
                        <div className={`w-1.5 h-1.5 rounded-full ${isOrigin ? 'bg-rose-200' : isTarget ? 'bg-cyan-100' : 'bg-cyan-400'} absolute`} />
                      </div>

                      {/* City Name Tooltip on Hover / Active */}
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded bg-cyber-dark/95 border text-[9px] font-mono whitespace-nowrap shadow-md pointer-events-none transition-all ${
                        isOrigin
                          ? 'border-rose-500 text-rose-300 opacity-100'
                          : isTarget
                          ? 'border-cyan-400 text-cyan-300 opacity-100'
                          : 'border-slate-700 text-slate-400 opacity-0 group-hover:opacity-100'
                      }`}>
                        <span>{city.flag} {city.name}</span>
                      </div>
                    </div>
                  );
                })}

                {/* Active Trajectory HUD Overlay Callout */}
                {activeArc && (
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-cyber-dark/95 border border-cyan-500/40 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono z-30">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-rose-400">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        <strong>{activeArc.origin.flag} {activeArc.origin.name}</strong>
                      </div>
                      <ArrowRight className="w-4 h-4 text-cyan-400" />
                      <div className="flex items-center gap-1 text-cyan-300">
                        <Shield className="w-3.5 h-3.5 text-cyan-400" />
                        <strong>{activeArc.target.flag} {activeArc.target.name}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700 text-[10px]">
                        {activeArc.typeName}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-[10px]">
                        {activeArc.defenseStatus}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Live Attack Stream Feed Table */}
            <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/30 glass-panel p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    STREAMED REAL-TIME TELEMETRY FEED ({filteredAttacks.length})
                  </span>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                  {['ALL', 'PHISHING', 'RANSOMWARE', 'DDOS', 'WEB'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilterType(f)}
                      className={`px-2 py-1 rounded transition-all ${
                        filterType === f
                          ? 'bg-cyan-500 text-slate-950 font-bold'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feed Items Container */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {filteredAttacks.map((atk) => {
                  const isSelected = selectedEvent?.id === atk.id;
                  return (
                    <div
                      key={atk.id}
                      onClick={() => {
                        playSound('pop');
                        setSelectedEvent(atk);
                      }}
                      className={`p-3 rounded-xl border font-mono text-xs cursor-pointer transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-cyan-950/60 border-cyan-400 shadow-neon-cyan'
                          : 'bg-cyber-dark/80 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/90'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-slate-500 text-[10px]">{atk.preciseTime}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getSeverityBadge(atk.severity)}`}>
                          {atk.severity}
                        </span>
                        <span className="text-white font-bold truncate max-w-[200px] sm:max-w-none">
                          {atk.typeName}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="text-slate-300">
                          {atk.origin.flag} {atk.origin.name} &rarr; {atk.target.flag} {atk.target.name}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700">
                          {atk.defenseStatus.split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Geo-Target Threat Inspector (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            {selectedEvent ? (
              <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 glass-panel shadow-2xl space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" /> GEO-TELEMETRY INSPECTOR
                    </span>
                    <h3 className="text-lg font-display font-extrabold text-white mt-1">
                      {selectedEvent.typeName}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getSeverityBadge(selectedEvent.severity)}`}>
                    {selectedEvent.severity}
                  </span>
                </div>

                {/* Origin vs Target Coordinates Box */}
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <span className="text-[10px] text-rose-400 uppercase font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" /> Origin Hub
                    </span>
                    <div className="font-bold text-white text-sm">
                      {selectedEvent.origin.flag} {selectedEvent.origin.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      IP: {selectedEvent.originIp}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Lat/Lng: [{selectedEvent.origin.lat.toFixed(2)}, {selectedEvent.origin.lng.toFixed(2)}]
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <span className="text-[10px] text-cyan-400 uppercase font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Target Node
                    </span>
                    <div className="font-bold text-white text-sm">
                      {selectedEvent.target.flag} {selectedEvent.target.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      IP: {selectedEvent.targetIp}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Port: {selectedEvent.port} &bull; {selectedEvent.protocol}
                    </div>
                  </div>
                </div>

                {/* Technical Payload Signature */}
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-slate-400 font-bold uppercase">
                    Observed Payload Behavior:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/90 p-3.5 rounded-xl border border-slate-800">
                    {selectedEvent.payloadSummary}
                  </p>
                </div>

                {/* Active Defense Countermeasure Applied */}
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase">
                    <ShieldCheck className="w-4 h-4" /> Defense Countermeasure Applied
                  </div>
                  <div className="text-xs font-bold text-white">
                    {selectedEvent.defenseStatus}
                  </div>
                  <p className="text-xs text-emerald-200/90 leading-relaxed font-sans">
                    {selectedEvent.defenseMechanism}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Packet Intercept Timestamp:</span>
                  <span className="text-slate-400">{selectedEvent.preciseTime}</span>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-cyber-navy/95 border border-slate-800 text-center text-slate-400 font-mono text-xs">
                Select any active attack from the live stream or click a city node on the map to inspect telemetry details.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
