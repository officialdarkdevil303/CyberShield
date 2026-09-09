import React, { useState, useEffect } from 'react';
import { Radio, ShieldAlert, Activity, Terminal, AlertTriangle, ShieldCheck, RefreshCw, Cpu, Wifi } from 'lucide-react';
import { threatMetrics, sampleTelemetryLogs, TelemetryLog } from '../../data/threatFeedData';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';

export const ThreatDashboard: React.FC = () => {
  const [logs, setLogs] = useState<TelemetryLog[]>(sampleTelemetryLogs);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // Periodic log injection for live SOC feel
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      const randomTypes = ['Phishing Gateway', 'Botnet Probe', 'SQLi Scanner', 'Credential Replay', 'DDoS SYN Flood', 'Exploit Payload'];
      const randomTargets = ['SSO Portal', 'API Gateway', 'Endpoint #12', 'Database Node 3', 'Mail Server'];
      const randomActions: ('BLOCKED' | 'INTERCEPTED' | 'MITIGATED' | 'ISOLATED')[] = ['BLOCKED', 'INTERCEPTED', 'MITIGATED', 'ISOLATED'];
      const randomSeverities: ('LOW' | 'MED' | 'HIGH' | 'CRIT')[] = ['MED', 'HIGH', 'CRIT'];

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

      const newLog: TelemetryLog = {
        id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: timeStr,
        type: randomTypes[Math.floor(Math.random() * randomTypes.length)],
        source: `${Math.floor(Math.random() * 200) + 20}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        target: randomTargets[Math.floor(Math.random() * randomTargets.length)],
        action: randomActions[Math.floor(Math.random() * randomActions.length)],
        severity: randomSeverities[Math.floor(Math.random() * randomSeverities.length)],
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 7)]);
    }, 4500);

    return () => clearInterval(interval);
  }, [isSimulating]);

  return (
    <section id="dashboard" className="relative py-24 bg-cyber-void cyber-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="SOC Operations Center"
          title="THREAT LEVEL DASHBOARD"
          subtitle="Simulated real-time Security Operations Center (SOC) telemetry showcasing automated threat mitigation, vulnerability trends, and perimeter status."
          glowColor="cyan"
        />

        {/* Prominent Educational Data Disclaimer Banner */}
        <div className="mb-8 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3 text-xs text-amber-300 font-mono">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>DEMO / EDUCATIONAL DATA:</strong> This dashboard displays simulated telemetry models for academic instruction and demonstration.
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 font-bold hidden sm:inline-block">
            SIMULATION MODE ACTIVE
          </span>
        </div>

        {/* Top SOC Metrics Summary Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-cyber-navy/80 border border-slate-700/80 glass-panel">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>DEFCON LEVEL</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-2xl font-display font-bold text-emerald-400 mt-1">
              GUARDED (LEVEL 4)
            </div>
            <span className="text-[11px] font-mono text-slate-400">Normal Defense Readiness</span>
          </div>

          <div className="p-4 rounded-xl bg-cyber-navy/80 border border-slate-700/80 glass-panel">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>ACTIVE RADAR NODES</span>
              <Activity className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl font-display font-bold text-white mt-1">
              1,420 / 1,420
            </div>
            <span className="text-[11px] font-mono text-blue-400">100% Sensor Mesh Online</span>
          </div>

          <div className="p-4 rounded-xl bg-cyber-navy/80 border border-slate-700/80 glass-panel">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>HOURLY MITIGATIONS</span>
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl font-display font-bold text-white mt-1">
              98.7%
            </div>
            <span className="text-[11px] font-mono text-slate-400">Autonomous Edge Block</span>
          </div>

          <div className="p-4 rounded-xl bg-cyber-navy/80 border border-slate-700/80 glass-panel">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>PERIMETER LATENCY</span>
              <Wifi className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-2xl font-display font-bold text-purple-300 mt-1">
              14 ms
            </div>
            <span className="text-[11px] font-mono text-slate-400">Zero-Trust Encrypted</span>
          </div>
        </div>

        {/* Main Dashboard: Threat Gauges (Left) + Live Log Feed (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: 6 Threat Progress Bars & Indicators */}
          <div className="lg:col-span-6 space-y-4 rounded-2xl bg-cyber-navy/90 border border-blue-500/30 p-6 glass-panel">
            <div className="flex items-center justify-between border-b border-blue-500/20 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-blue-400 animate-pulse" />
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  GLOBAL THREAT VECTOR INDEX
                </h4>
              </div>
              <span className="text-xs font-mono text-blue-400">24H TELEMETRY</span>
            </div>

            <div className="space-y-4 pt-2">
              {threatMetrics.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{item.name}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400 text-[11px]">{item.change24h}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          item.level === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : item.level === 'HIGH'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                        }`}
                      >
                        {item.level}
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        item.color === 'rose'
                          ? 'bg-rose-500'
                          : item.color === 'amber'
                          ? 'bg-amber-500'
                          : item.color === 'purple'
                          ? 'bg-purple-500'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 truncate">
                    Vector: {item.activeVectors}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Simulated Live Event Stream */}
          <div className="lg:col-span-6 rounded-2xl bg-cyber-navy/90 border border-blue-500/30 p-6 glass-panel flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-blue-500/20 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    LIVE INCIDENT INTERCEPTION LOGS
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono text-emerald-400 font-bold">STREAMING</span>
                </div>
              </div>

              {/* Log stream items */}
              <div className="space-y-2 font-mono text-xs max-h-[380px] overflow-y-auto">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-2.5 rounded-lg bg-cyber-dark/80 border border-slate-800 flex items-center justify-between gap-2 hover:border-blue-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-[10px]">{log.timestamp}</span>
                      <span
                        className={`text-[9px] font-bold px-1 py-0.5 rounded ${
                          log.severity === 'CRIT'
                            ? 'bg-rose-500/20 text-rose-300'
                            : log.severity === 'HIGH'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}
                      >
                        {log.severity}
                      </span>
                      <span className="text-slate-200 font-semibold truncate max-w-[120px] sm:max-w-none">
                        {log.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-slate-400 hidden sm:inline">{log.source}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          log.action === 'BLOCKED'
                            ? 'bg-rose-950 text-rose-300 border border-rose-800'
                            : log.action === 'ISOLATED'
                            ? 'bg-purple-950 text-purple-300 border border-purple-800'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        }`}
                      >
                        {log.action}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>PROTO: EDR Telemetry Engine v4.2</span>
              <span>BUFFER: NORMAL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
