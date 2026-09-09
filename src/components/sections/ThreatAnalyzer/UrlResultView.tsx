import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, ShieldAlert, AlertTriangle, ChevronDown, 
  Copy, Check, RefreshCw
} from 'lucide-react';
import { UrlScanResult, FlagItem } from '../../../utils/threatEngine';
import { playSound } from '../../../utils/audio';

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
    const duration = 650;
    const steps = 25;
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

  const getVerdictTheme = () => {
    switch (result.verdict) {
      case 'LIKELY SAFE':
        return {
          bg: 'bg-sec-green/10 text-sec-green border-sec-green/25',
          border: 'border-sec-green/40',
          textColor: 'text-sec-green',
          icon: ShieldCheck,
          label: 'SAFE',
          status: 'SAFE',
          reputation: 'CLEAN',
        };
      case 'SUSPICIOUS':
        return {
          bg: 'bg-sec-amber/10 text-sec-amber border-sec-amber/25',
          border: 'border-sec-amber/40',
          textColor: 'text-sec-amber',
          icon: AlertTriangle,
          label: 'SUSPICIOUS / WARNING',
          status: 'WARNING',
          reputation: 'SUSPICIOUS',
        };
      case 'HIGH RISK':
      default:
        return {
          bg: 'bg-sec-red/10 text-sec-red border-sec-red/25',
          border: 'border-sec-red/40',
          textColor: 'text-sec-red',
          icon: ShieldAlert,
          label: 'CRITICAL THREAT',
          status: 'THREAT',
          reputation: 'MALICIOUS',
        };
    }
  };

  const theme = getVerdictTheme();
  const Icon = theme.icon;

  const handleCopyReport = () => {
    playSound('pop');
    const reportText = `CYBERSHIELD THREAT REPORT:
Target: ${result.target}
Verdict: ${result.verdict}
Risk Score: ${result.riskScore}/100
Confidence: ${result.confidenceScore}%
Advisory: ${result.recommendations.heading} - ${result.recommendations.summary}
Scanned: ${new Date(result.timestamp).toLocaleString()}`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSeverityStyle = (severity: FlagItem['severity']) => {
    switch (severity) {
      case 'CRIT':
        return 'text-sec-red bg-sec-red/10 border-sec-red/20';
      case 'HIGH':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'MED':
        return 'text-sec-amber bg-sec-amber/10 border-sec-amber/20';
      case 'SAFE':
      default:
        return 'text-sec-green bg-sec-green/10 border-sec-green/20';
    }
  };

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card animate-fadeIn">
      
      {/* 1. Header Dossier Summary Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 border-b border-cyber-border pb-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-cyber-dim uppercase tracking-wider font-bold">
              URL SECURITY ANALYSIS
            </span>
            <span className="text-cyber-border">&bull;</span>
            <span className="text-xs font-mono text-cyber-muted">Zero-Trust Triage</span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${theme.bg}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight ${theme.textColor}`}>
                {theme.label}
              </h3>
              <div className="text-xs font-mono text-cyber-muted truncate max-w-sm sm:max-w-md">
                Target: <span className="font-semibold text-cyber-light">{result.target}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Score & Actions */}
        <div className="flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border text-right font-mono px-4">
            <span className="text-[10px] text-cyber-dim block uppercase font-semibold">RISK SCORE</span>
            <span className={`text-xl font-display font-extrabold ${theme.textColor}`}>
              {animatedScore} <span className="text-xs text-cyber-dim font-normal">/ 100</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyReport}
              className="p-2.5 rounded-lg bg-cyber-surface hover:bg-cyber-card border border-cyber-border text-cyber-muted hover:text-cyber-light text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
              title="Copy Summary Report"
            >
              {copied ? <Check className="w-4 h-4 text-sec-green" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                onRescan();
              }}
              className="p-2.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Scan Another URL"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Rescan</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Structured Technical Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-xs">
        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">STATUS</span>
          <span className={`text-xs font-bold mt-1 block ${theme.textColor}`}>
            {theme.status}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">DOMAIN</span>
          <span className="text-xs font-bold text-cyber-light mt-1 block truncate" title={result.breakdown.domain.hostname}>
            {result.breakdown.domain.hostname || 'N/A'}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">SSL PROTOCOL</span>
          <span className={`text-xs font-bold mt-1 block ${result.breakdown.connection.isSecure ? 'text-sec-green' : 'text-sec-red'}`}>
            {result.breakdown.connection.isSecure ? 'HTTPS VALID' : 'HTTP INSECURE'}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">REDIRECTS</span>
          <span className="text-xs font-bold text-cyber-light mt-1 block">
            {result.breakdown.redirects.hasRedirectParameter ? 'DETECTED' : 'DIRECT (0)'}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">REPUTATION</span>
          <span className={`text-xs font-bold mt-1 block ${theme.textColor}`}>
            {theme.reputation}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border">
          <span className="text-[10px] text-cyber-dim uppercase block">CONFIDENCE</span>
          <span className="text-xs font-bold text-sec-blue mt-1 block">
            {result.confidenceScore}%
          </span>
        </div>
      </div>

      {/* 3. Advisory Recommendation Box */}
      <div className={`p-4 rounded-lg border space-y-2 ${theme.bg}`}>
        <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base text-cyber-light">
          <Icon className="w-4 h-4" />
          <span>{result.recommendations.heading}</span>
        </div>
        <p className="text-xs sm:text-sm text-cyber-muted font-sans leading-relaxed">
          {result.recommendations.summary}
        </p>

        {result.recommendations.actionSteps.length > 0 && (
          <div className="pt-2 border-t border-cyber-border/40 space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-cyber-muted">
              Recommended Protocol:
            </span>
            <ul className="space-y-1 text-xs text-cyber-muted font-sans">
              {result.recommendations.actionSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sec-blue font-mono">&bull;</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* 4. Flagged Heuristic Indicators */}
      <div className="space-y-2.5">
        <span className="text-xs font-mono font-bold text-cyber-dim uppercase tracking-wider block">
          Observed Signal Indicators ({result.flags.length}):
        </span>

        <div className="space-y-2">
          {result.flags.map((flag, idx) => {
            const isExpanded = expandedFlagIndex === idx;
            const flagColor = getSeverityStyle(flag.severity);

            return (
              <div
                key={idx}
                className="rounded-lg bg-cyber-surface border border-cyber-border overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFlagIndex(isExpanded ? null : idx)}
                  className="w-full p-3 flex items-center justify-between gap-3 text-left hover:bg-cyber-card/60 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase ${flagColor}`}>
                      {flag.severity}
                    </span>
                    <span className="text-xs sm:text-sm font-display font-bold text-cyber-light">
                      {flag.title}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-cyber-dim transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="px-3.5 pb-3.5 pt-1 text-xs text-cyber-muted font-sans border-t border-cyber-border space-y-2">
                    <p>{flag.fullExplanation || flag.shortDesc}</p>
                    {flag.attackerTactics && (
                      <div className="p-2 rounded bg-cyber-card border border-cyber-border font-mono text-[11px] text-cyber-dim">
                        <strong className="text-cyber-muted">Attacker Tactic: </strong>{flag.attackerTactics}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

