import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, 
  Lock, Unlock, Globe, HelpCircle, ArrowRight, Copy, Check, Terminal, ExternalLink, 
  Layers, RefreshCw, Cpu 
} from 'lucide-react';
import { UrlScanResult } from '../../../utils/threatEngine';
import { playSound } from '../../../utils/audio';
import { TiltCard } from '../../common/TiltCard';
import { SecurityTimeline } from './SecurityTimeline';

interface UrlResultViewProps {
  result: UrlScanResult;
  onRescan: () => void;
}

export const UrlResultView: React.FC<UrlResultViewProps> = ({ result, onRescan }) => {
  const [expandedFlagIndex, setExpandedFlagIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated risk score counter
  useEffect(() => {
    setAnimatedScore(0);
    const target = result.riskScore;
    const duration = 750;
    const steps = 30;
    const stepDuration = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const current = Math.min(target, Math.round((step / steps) * target));
      setAnimatedScore(current);
      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [result.riskScore]);

  const getVerdictBadge = () => {
    switch (result.verdict) {
      case 'LIKELY SAFE':
        return {
          bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.45)]',
          icon: ShieldCheck,
          label: 'LIKELY SAFE',
          textColor: 'text-emerald-400',
          riskLevel: 'LOW RISK',
          pulseClass: 'shadow-neon-emerald'
        };
      case 'SUSPICIOUS':
        return {
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_25px_rgba(245,158,11,0.45)]',
          icon: AlertTriangle,
          label: 'SUSPICIOUS',
          textColor: 'text-amber-400',
          riskLevel: 'ELEVATED RISK',
          pulseClass: 'animate-pulse'
        };
      case 'HIGH RISK':
      default:
        return {
          bg: 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_30px_rgba(239,68,68,0.55)]',
          icon: ShieldAlert,
          label: 'HIGH RISK',
          textColor: 'text-rose-400',
          riskLevel: 'CRITICAL THREAT',
          pulseClass: 'animate-pulse shadow-neon-rose'
        };
    }
  };

  const badge = getVerdictBadge();
  const Icon = badge.icon;

  const handleCopyReport = () => {
    playSound('pop');
    const reportText = `CYBERSHIELD THREAT REPORT:
Target: ${result.target}
Verdict: ${result.verdict}
Risk Score: ${result.riskScore}/100
Confidence: ${result.confidenceScore}%
Advisory: ${result.recommendations.heading} - ${result.recommendations.summary}
Scanned on: ${new Date(result.timestamp).toLocaleString()}`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Circular gauge calculations
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-8 animate-fadeIn holo-card-shine holo-scan-beam">
      {/* 1. Main Header Verdict Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-cyan-500/20 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
              URL SECURITY VERDICT
            </span>
            <span className="text-xs text-slate-500">&bull;</span>
            <span className="text-xs font-mono text-slate-400">Zero-Trust Triage</span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl border ${badge.bg} ${badge.pulseClass} transition-all`}>
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h3 className={`text-2xl sm:text-3xl font-display font-extrabold tracking-tight ${badge.textColor}`}>
                {badge.label}
              </h3>
              <div className="text-xs font-mono text-slate-300 truncate max-w-sm sm:max-w-md">
                Target: <span className="text-white font-bold">{result.target}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Animated Score & Confidence Gauge */}
        <div className="flex items-center gap-6 self-center lg:self-auto bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shadow-xl">
          {/* Animated SVG Gauge */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="text-slate-800"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke={
                  result.riskScore >= 65
                    ? '#ef4444'
                    : result.riskScore >= 25
                    ? '#f59e0b'
                    : '#10b981'
                }
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-display font-extrabold text-white">
                {animatedScore}
              </span>
              <span className="text-[9px] font-mono text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Score details */}
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">
              RISK SCORE
            </div>
            <div className={`text-xs font-mono font-bold ${badge.textColor}`}>
              {badge.riskLevel}
            </div>
            <div className="text-[11px] font-mono text-slate-300 pt-1">
              Confidence: <strong className="text-cyan-300">{result.confidenceScore}%</strong>
            </div>
            <div className="text-[9px] text-slate-400 font-mono max-w-[140px] leading-tight">
              Signal strength index. Not a 100% guarantee.
            </div>
          </div>
        </div>
      </div>

      {/* 2. Security Timeline */}
      <SecurityTimeline />

      {/* 3. Action Panel: "WHAT SHOULD I DO?" */}
      <div className={`p-5 rounded-2xl border ${
        result.verdict === 'LIKELY SAFE'
          ? 'bg-emerald-950/25 border-emerald-500/30'
          : result.verdict === 'SUSPICIOUS'
          ? 'bg-amber-950/25 border-amber-500/30'
          : 'bg-rose-950/25 border-rose-500/30'
      }`}>
        <div className="flex items-start gap-3.5">
          <div className={`p-2 rounded-xl border mt-0.5 shrink-0 ${badge.bg}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="space-y-2 w-full">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                ACTION ADVISORY
              </div>
              <h4 className="text-base sm:text-lg font-display font-bold text-white">
                "{result.recommendations.heading}"
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 font-sans mt-0.5">
                {result.recommendations.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
              {result.recommendations.actionSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                  <span className="text-cyan-400 font-mono mt-0.5">&bull;</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. URL Analysis Breakdown Cards (6 Structured Dimensions wrapped in TiltCard) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2">
          <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4" /> Multi-Layer URL Security Breakdown
          </h4>
          <span className="text-[11px] font-mono text-slate-400">6 Dimension Inspection</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* Dimension 1: Connection & Protocol */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    {result.breakdown.connection.isSecure ? (
                      <Lock className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Unlock className="w-4 h-4 text-rose-400" />
                    )}
                    <span>1. Connection & Protocol</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    result.breakdown.connection.isSecure 
                      ? 'bg-emerald-500/20 text-emerald-300' 
                      : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {result.breakdown.connection.isSecure ? 'HTTPS' : 'HTTP'}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{result.breakdown.connection.certificateStatus}</p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">{result.breakdown.connection.details}</div>
            </div>
          </TiltCard>

          {/* Dimension 2: Domain Structure */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    <span>2. Domain Structure</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    result.breakdown.domain.isSuspiciousTld ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'
                  }`}>
                    TLD: {result.breakdown.domain.tld}
                  </span>
                </div>
                <p className="text-xs text-slate-300 truncate">Host: <strong>{result.breakdown.domain.hostname}</strong></p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
                {result.breakdown.domain.isRawIp 
                  ? '⚠ Raw numerical IP address hostname' 
                  : `Subdomain levels: ${result.breakdown.domain.subdomainCount}`}
              </div>
            </div>
          </TiltCard>

          {/* Dimension 3: URL Structure */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span>3. URL Structure</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {result.breakdown.structure.length} chars
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  {result.breakdown.structure.hasAtSymbolTrap ? '⚠ @-Symbol Trap Detected' : 'Syntax parsing complete'}
                </p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
                {result.breakdown.structure.suspiciousParams.length > 0 
                  ? `Deceptive path keywords: "${result.breakdown.structure.suspiciousParams[0]}"`
                  : 'No anomalous path keyword triggers'}
              </div>
            </div>
          </TiltCard>

          {/* Dimension 4: Impersonation Detection */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    <HelpCircle className="w-4 h-4 text-pink-400" />
                    <span>4. Brand Impersonation</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    result.breakdown.impersonation.isPossibleLookalike 
                      ? 'bg-rose-500/20 text-rose-300' 
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {result.breakdown.impersonation.isPossibleLookalike ? 'LOOKALIKE' : 'CLEAN'}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  {result.breakdown.impersonation.detectedBrandTarget 
                    ? `Resembles: "${result.breakdown.impersonation.detectedBrandTarget}"` 
                    : 'No lookalike brand patterns detected.'}
                </p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60 leading-tight">
                {result.breakdown.impersonation.impersonationDetails}
              </div>
            </div>
          </TiltCard>

          {/* Dimension 5: Redirects */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    <ArrowRight className="w-4 h-4 text-blue-400" />
                    <span>5. Redirects</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Parameter Triage</span>
                </div>
                <p className="text-xs text-slate-300">{result.breakdown.redirects.status}</p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
                {result.breakdown.redirects.hasRedirectParameter 
                  ? 'Destination query forwarding parameter present' 
                  : 'No external redirection parameters found'}
              </div>
            </div>
          </TiltCard>

          {/* Dimension 6: Threat Intelligence */}
          <TiltCard maxTilt={3} className="h-full">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white font-bold text-xs font-display">
                    <Cpu className="w-4 h-4 text-amber-400" />
                    <span>6. Threat Intelligence</span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                    DEMO MODE
                  </span>
                </div>
                <p className="text-xs text-slate-300">Threat intelligence unavailable</p>
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60 leading-tight">
                {result.breakdown.threatIntelligence.providerInfo}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* 5. "WHY DID CYBERSHIELD FLAG THIS?" (Educational Expandable Accordion) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2">
          <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4" /> WHY DID CYBERSHIELD FLAG THIS? ({result.flags.length} Signal{result.flags.length === 1 ? '' : 's'})
          </h4>
          <span className="text-[11px] font-mono text-slate-400">Click to expand educational details</span>
        </div>

        <div className="space-y-2">
          {result.flags.map((flag, idx) => {
            const isExpanded = expandedFlagIndex === idx;

            return (
              <div
                key={flag.id}
                className="rounded-xl bg-slate-900/90 border border-slate-800 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => {
                    playSound('pop');
                    setExpandedFlagIndex(isExpanded ? null : idx);
                  }}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                        flag.severity === 'CRIT'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : flag.severity === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : flag.severity === 'MED'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      {flag.severity}
                    </span>
                    <span className="font-display font-bold text-white text-xs sm:text-sm">
                      {flag.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <span className="hidden sm:inline text-[11px]">{flag.shortDesc}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 bg-slate-950/60 space-y-2 animate-fadeIn text-xs sm:text-sm">
                    <p className="text-slate-300 leading-relaxed font-sans">
                      {flag.fullExplanation}
                    </p>
                    <div className="p-3 rounded-lg bg-cyber-navy/80 border border-cyan-500/20 text-slate-300 font-mono text-xs">
                      <strong className="text-cyan-300">How Attackers Use This: </strong>
                      {flag.attackerTactics}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Footer Controls: Copy Report & Re-scan */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
        <div className="text-[11px] font-mono text-slate-400">
          Timestamp: {new Date(result.timestamp).toLocaleTimeString()} &bull; CyberShield Heuristic Engine v2.6
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyReport}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">Report Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-cyan-400" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              playSound('click');
              onRescan();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs font-mono shadow-neon-cyan flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Scan Another URL</span>
          </button>
        </div>
      </div>
    </div>
  );
};
