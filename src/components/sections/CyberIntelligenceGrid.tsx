import React, { useState } from 'react';
import { 
  Globe, 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Server, 
  Activity, 
  AlertTriangle, 
  ArrowUpRight, 
  Radio, 
  Terminal, 
  Key, 
  Eye, 
  ExternalLink,
  Layers,
  Cpu
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import { NetworkGraph3D } from '../3d/NetworkGraph3D';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const CyberIntelligenceGrid: React.FC = () => {
  const [selectedThreatRegion, setSelectedThreatRegion] = useState('Global');
  const [cveHovered, setCveHovered] = useState<string | null>(null);
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08 });

  const cveItems = [
    { id: 'CVE-2026-1184', name: 'OpenSSH Auth Bypass', cvss: '9.8', severity: 'CRITICAL', status: 'PATCH DEPLOYED' },
    { id: 'CVE-2026-2291', name: 'Chromium V8 RCE', cvss: '8.8', severity: 'HIGH', status: 'MITIGATED' },
    { id: 'CVE-2026-3042', name: 'Linux Kernel eBPF Escalation', cvss: '7.8', severity: 'HIGH', status: 'UNDER REVIEW' },
  ];

  const regions = [
    { name: 'Global', activeAttacks: '14,280/sec', topVector: 'Credential Stuffing' },
    { name: 'North America', activeAttacks: '5,120/sec', topVector: 'Spear Phishing' },
    { name: 'Europe', activeAttacks: '4,430/sec', topVector: 'Ransomware Extortion' },
    { name: 'Asia-Pacific', activeAttacks: '3,890/sec', topVector: 'API & Supply Chain' },
  ];

  const currentRegion = regions.find(r => r.name === selectedThreatRegion) || regions[0];

  return (
    <section id="intelligence-grid" className="relative py-20 bg-cyber-void border-b border-cyber-border cyber-grid-fine">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        
        {/* Section Header */}
        <SectionHeader
          badge="SURFACE INTELLIGENCE"
          title="CYBER DEFENSE INTELLIGENCE GRID"
          subtitle="Real-time threat monitoring, active CVE surveillance, network defense metrics, and identity security telemetry synthesized across our intelligence pipeline."
          badgeVariant="blue"
        />

        {/* Masonry / Asymmetric Intelligence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* CARD 1: THREAT MAP + NETWORK GRAPH 3D */}
          <div className="lg:col-span-8 rounded-xl bg-cyber-card border border-cyber-border overflow-hidden shadow-depth-2 transition-all duration-300 hover:border-cyber-blue/30 hover:shadow-neon-blue">
            <div className="px-6 py-4 border-b border-cyber-border bg-cyber-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-sec-blue/10 text-sec-blue border border-sec-blue/20 animate-glow">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-sec-blue uppercase tracking-wider">LIVE RADAR</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sec-green animate-pulse" />
                    <span className="text-xs font-mono text-cyber-muted">Global Ingress</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light mt-0.5">
                    Global Threat Map & Network Topology
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-cyber-surface border border-cyber-border">
                {regions.map((r) => (
                  <button
                    key={r.name}
                    onClick={() => { playSound('pop'); setSelectedThreatRegion(r.name); }}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all cursor-pointer ${
                      selectedThreatRegion === r.name
                        ? 'bg-sec-blue text-white font-bold shadow-xs'
                        : 'text-cyber-muted hover:text-cyber-light'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <NetworkGraph3D height={280} className="w-full" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="glass-hud p-3 rounded-lg">
                    <span className="text-[9px] font-mono text-cyber-dim uppercase block">ACTIVE THREAT RATE</span>
                    <span className="text-lg font-display font-extrabold text-cyber-light mt-0.5 block font-mono">{currentRegion.activeAttacks}</span>
                    <span className="text-[10px] font-mono text-sec-red flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sec-red animate-pulse" />
                      High Pressure
                    </span>
                  </div>
                  <div className="glass-hud p-3 rounded-lg">
                    <span className="text-[9px] font-mono text-cyber-dim uppercase block">PRIMARY VECTOR</span>
                    <span className="text-sm font-display font-bold text-cyber-light mt-0.5 block truncate">{currentRegion.topVector}</span>
                    <span className="text-[10px] font-mono text-sec-amber flex items-center gap-1 mt-0.5">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      Layer 7
                    </span>
                  </div>
                  <div className="glass-hud p-3 rounded-lg">
                    <span className="text-[9px] font-mono text-cyber-dim uppercase block">MITIGATION RATE</span>
                    <span className="text-lg font-display font-extrabold text-sec-green mt-0.5 block font-mono">99.82%</span>
                    <span className="text-[10px] font-mono text-sec-green flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      Zero-Trust
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-cyber-border flex items-center justify-between text-xs font-mono text-cyber-muted">
              <span>Continuous global telemetry across distributed honeypots</span>
              <a href="#threat-database" onClick={() => playSound('click')} className="text-sec-blue hover:text-blue-400 font-bold inline-flex items-center gap-1">
                <span>View Threat Catalog</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* CARD 2: ZERO-DAY CVE SURVEILLANCE FEED */}
          <div className="lg:col-span-4 rounded-xl bg-cyber-card border border-cyber-border p-6 flex flex-col justify-between space-y-5 shadow-depth-2 transition-all duration-300 hover:border-sec-red/30">
            <div>
              <div className="flex items-center justify-between border-b border-cyber-border pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-md bg-sec-red/10 text-sec-red border border-sec-red/20">
                    <ShieldAlert className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-cyber-light text-base">Zero-Day CVE Feed</h4>
                    <span className="text-[10px] font-mono text-cyber-dim">CVSS Critical Stream</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-cyber-muted px-2 py-0.5 rounded bg-cyber-surface border border-cyber-border flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sec-red animate-pulse" />
                  NVD LIVE
                </span>
              </div>

              <div className="space-y-2.5">
                {cveItems.map((cve, i) => (
                  <div
                    key={cve.id}
                    onMouseEnter={() => setCveHovered(cve.id)}
                    onMouseLeave={() => setCveHovered(null)}
                    className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                      cveHovered === cve.id
                        ? 'bg-cyber-surface border-sec-blue/40 shadow-neon-blue'
                        : 'bg-cyber-surface border-cyber-border'
                    }`}
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateX(0)' : 'translateX(10px)',
                      transition: `opacity 0.5s ${0.1 + i * 0.1}s ease, transform 0.5s ${0.1 + i * 0.1}s ease, border-color 0.2s, box-shadow 0.2s`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-bold text-cyber-light">{cve.id}</span>
                      <span className={`text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded ${
                        cve.severity === 'CRITICAL'
                          ? 'bg-sec-red/15 text-sec-red border border-sec-red/30'
                          : 'bg-sec-amber/15 text-sec-amber border border-sec-amber/30'
                      }`}>
                        CVSS {cve.cvss}
                      </span>
                    </div>
                    <div className="text-xs text-cyber-muted font-medium">{cve.name}</div>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                      <span className="text-cyber-dim">STATUS:</span>
                      <span className="text-sec-green font-bold">{cve.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-cyber-border text-right">
              <span className="text-[11px] font-mono text-cyber-dim">Automated patch sync active 24/7</span>
            </div>
          </div>

          {/* CARD 3: PHISHING ATTACK ANATOMY */}
          <div className="lg:col-span-4 rounded-xl bg-cyber-card border border-cyber-border p-6 flex flex-col justify-between space-y-4 shadow-depth-2 transition-all duration-300 hover:border-sec-amber/30">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1.5 rounded-md bg-sec-amber/10 text-sec-amber border border-sec-amber/20">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-display font-bold text-cyber-light text-base">Phishing Attack Anatomy</h4>
                  <span className="text-[10px] font-mono text-cyber-dim">Social Engineering Vector</span>
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border space-y-2 text-xs font-mono">
                {[
                  { label: 'DISGUISED SENDER:', value: 'spoof@acct-verify.xyz', color: 'red' },
                  { label: 'URGENCY NLP SCORE:', value: '94 / 100 (HIGH)', color: 'amber' },
                  { label: 'LOOKALIKE DOMAIN:', value: 'paypa1.com', color: 'red' },
                ].map((row, i) => (
                  <div key={i} className={`flex items-center justify-between text-cyber-muted ${i < 2 ? 'border-b border-cyber-border pb-1.5' : ''}`}>
                    <span>{row.label}</span>
                    <span className={`font-bold ${row.color === 'red' ? 'text-sec-red' : 'text-sec-amber'}`}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-cyber-dim mb-1">
                  <span>THREAT CONFIDENCE</span>
                  <span className="text-sec-red font-bold">94%</span>
                </div>
                <div className="h-1.5 bg-cyber-surface rounded-full overflow-hidden border border-cyber-border">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sec-amber to-sec-red"
                    style={{ width: isVisible ? '94%' : '0%', transition: 'width 1.2s 0.4s cubic-bezier(0.16,1,0.3,1)' }}
                  />
                </div>
              </div>
            </div>
            <a href="#spot-the-attack" onClick={() => playSound('click')} className="text-xs font-mono text-sec-blue hover:text-blue-400 font-bold flex items-center justify-between pt-2 border-t border-cyber-border">
              <span>Play Phishing Challenge</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CARD 4: NETWORK DEFENSE MATRIX */}
          <div className="lg:col-span-4 rounded-xl bg-cyber-card border border-cyber-border p-6 flex flex-col justify-between space-y-4 shadow-depth-2 transition-all duration-300 hover:border-sec-blue/30">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1.5 rounded-md bg-sec-blue/10 text-sec-blue border border-sec-blue/20">
                  <Server className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-display font-bold text-cyber-light text-base">Network Defense Matrix</h4>
                  <span className="text-[10px] font-mono text-cyber-dim">Deep Packet Inspection</span>
                </div>
              </div>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { label: 'Next-Gen Firewall Rules', value: '2,410 Enforced', color: 'green', pct: 100 },
                  { label: 'Encrypted TLS 1.3 Tunnel', value: '100% Strict', color: 'blue', pct: 100 },
                  { label: 'Port Knocking Security', value: 'ARMED', color: 'amber', pct: 85 },
                ].map((row, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-cyber-surface border border-cyber-border">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-cyber-muted">{row.label}</span>
                      <span className={`font-bold ${row.color === 'green' ? 'text-sec-green' : row.color === 'blue' ? 'text-sec-blue' : 'text-sec-amber'}`}>{row.value}</span>
                    </div>
                    <div className="h-1 bg-cyber-border rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${row.color === 'green' ? 'bg-sec-green' : row.color === 'blue' ? 'bg-sec-blue' : 'bg-sec-amber'}`}
                        style={{ width: isVisible ? `${row.pct}%` : '0%', transition: `width 1s ${0.2 + i * 0.15}s cubic-bezier(0.16,1,0.3,1)` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <a href="#prevention" onClick={() => playSound('click')} className="text-xs font-mono text-sec-blue hover:text-blue-400 font-bold flex items-center justify-between pt-2 border-t border-cyber-border">
              <span>Inspect 9 Defense Pillars</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CARD 5: IDENTITY & ACCESS SECURITY */}
          <div className="lg:col-span-4 rounded-xl bg-cyber-card border border-cyber-border p-6 flex flex-col justify-between space-y-4 shadow-depth-2 transition-all duration-300 hover:border-sec-green/30">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1.5 rounded-md bg-sec-green/10 text-sec-green border border-sec-green/20">
                  <Key className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-display font-bold text-cyber-light text-base">Identity & Access Defense</h4>
                  <span className="text-[10px] font-mono text-cyber-dim">MFA & Zero-Trust Auth</span>
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border space-y-3 text-xs font-mono">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-cyber-muted">FIDO2 / WebAuthn MFA:</span>
                    <span className="text-sec-green font-bold">99.9%</span>
                  </div>
                  <div className="w-full bg-cyber-border h-1.5 rounded-full overflow-hidden">
                    <div className="bg-sec-green h-full rounded-full" style={{ width: isVisible ? '99.9%' : '0%', transition: 'width 1.4s 0.3s cubic-bezier(0.16,1,0.3,1)' }} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-cyber-muted pt-1 border-t border-cyber-border">
                  <span>Brute-Force Lockout:</span>
                  <span className="text-sec-blue font-bold">&lt; 3 Attempts</span>
                </div>
                <div className="flex items-center justify-between text-cyber-muted">
                  <span>Session Token Rotation:</span>
                  <span className="text-sec-green font-bold">15 min</span>
                </div>
              </div>
            </div>
            <a href="#tips" onClick={() => playSound('click')} className="text-xs font-mono text-sec-blue hover:text-blue-400 font-bold flex items-center justify-between pt-2 border-t border-cyber-border">
              <span>Read 10 Safety Rules</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

