import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, ChevronDown, ChevronUp, 
  Globe, ArrowRight, Copy, Check, Terminal, RefreshCw, Layers, ExternalLink, HelpCircle 
} from 'lucide-react';
import { MessageScanResult } from '../../../utils/threatEngine';
import { playSound } from '../../../utils/audio';
import { MessageIntentMap } from './MessageIntentMap';
import { MessageHighlighter } from './MessageHighlighter';
import { SecurityTimeline } from './SecurityTimeline';

interface MessageResultViewProps {
  result: MessageScanResult;
  onAnalyzeLinkSeparately: (url: string) => void;
  onRescan: () => void;
}

export const MessageResultView: React.FC<MessageResultViewProps> = ({
  result,
  onAnalyzeLinkSeparately,
  onRescan,
}) => {
  const [expandedFlagIndex, setExpandedFlagIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated risk score counter
  React.useEffect(() => {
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
      case 'LOW RISK':
        return {
          bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-neon-emerald',
          icon: ShieldCheck,
          label: 'LOW RISK',
          textColor: 'text-emerald-400',
          urgencyColor: 'text-emerald-300'
        };
      case 'POSSIBLY SUSPICIOUS':
        return {
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          icon: AlertTriangle,
          label: 'POSSIBLY SUSPICIOUS',
          textColor: 'text-amber-400',
          urgencyColor: 'text-amber-300'
        };
      case 'HIGHLY SUSPICIOUS':
        return {
          bg: 'bg-orange-500/20 text-orange-300 border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.3)]',
          icon: AlertTriangle,
          label: 'HIGHLY SUSPICIOUS',
          textColor: 'text-orange-400',
          urgencyColor: 'text-orange-300'
        };
      case 'LIKELY PHISHING / SCAM':
      default:
        return {
          bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-neon-rose',
          icon: ShieldAlert,
          label: 'LIKELY PHISHING / SCAM',
          textColor: 'text-rose-400',
          urgencyColor: 'text-rose-300'
        };
    }
  };

  const badge = getVerdictBadge();
  const Icon = badge.icon;

  const handleCopyReport = () => {
    playSound('pop');
    const reportText = `CYBERSHIELD MESSAGE THREAT REPORT:
Verdict: ${result.verdict}
Risk Score: ${result.riskScore}/100
Confidence: ${result.confidenceScore}%
Urgency Level: ${result.urgencyLevel}
Detected Links: ${result.detectedLinks.join(', ') || 'None'}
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
    <div className="rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-8 animate-fadeIn">
      {/* 1. Main Header Verdict Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-purple-500/20 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-purple-400 uppercase tracking-wider font-bold">
              MESSAGE SECURITY VERDICT
            </span>
            <span className="text-xs text-slate-500">&bull;</span>
            <span className="text-xs font-mono text-slate-400">Natural Language Deception Triage</span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${badge.bg}`}>
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <h3 className={`text-2xl sm:text-3xl font-display font-extrabold tracking-tight ${badge.textColor}`}>
                {badge.label}
              </h3>
              <div className="text-xs font-mono text-slate-300">
                Urgency Pressure: <strong className={badge.urgencyColor}>{result.urgencyLevel}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Animated Score & Confidence Gauge */}
        <div className="flex items-center gap-6 self-center lg:self-auto bg-slate-950/70 p-4 rounded-xl border border-slate-800">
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
                  result.riskScore >= 70
                    ? '#ef4444'
                    : result.riskScore >= 45
                    ? '#f97316'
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
              THREAT SCORE
            </div>
            <div className={`text-xs font-mono font-bold ${badge.textColor}`}>
              {result.verdict}
            </div>
            <div className="text-[11px] font-mono text-slate-300 pt-1">
              Confidence: <strong className="text-purple-300">{result.confidenceScore}%</strong>
            </div>
            <div className="text-[9px] text-slate-400 font-mono max-w-[140px] leading-tight">
              Linguistic threat indicator index.
            </div>
          </div>
        </div>
      </div>

      {/* 2. Embedded Link Detection & Seamless Bridge */}
      {result.detectedLinks.length > 0 && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/60 via-slate-900/90 to-cyan-950/60 border border-cyan-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_0_20px_rgba(0,240,255,0.15)] animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-white font-display">
                We found a link inside this message:
              </div>
              <div className="text-xs font-mono text-cyan-300 truncate max-w-sm sm:max-w-md">
                {result.detectedLinks[0]}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('click');
              onAnalyzeLinkSeparately(result.detectedLinks[0]);
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan flex items-center justify-center gap-2 transition-all shrink-0"
          >
            <span>Analyze this link separately &rarr;</span>
          </button>
        </div>
      )}

      {/* 3. Security Timeline */}
      <SecurityTimeline />

      {/* 4. Action Panel: "WHAT SHOULD I DO?" */}
      <div className={`p-5 rounded-2xl border ${
        result.verdict === 'LOW RISK'
          ? 'bg-emerald-950/25 border-emerald-500/30'
          : result.verdict === 'POSSIBLY SUSPICIOUS'
          ? 'bg-amber-950/25 border-amber-500/30'
          : result.verdict === 'HIGHLY SUSPICIOUS'
          ? 'bg-orange-950/25 border-orange-500/30'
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
                  <span className="text-purple-400 font-mono mt-0.5">&bull;</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5. Message Intent Map */}
      <MessageIntentMap intents={result.intents} />

      {/* 6. Message Highlighting with Interactive Tooltips */}
      <MessageHighlighter segments={result.highlightSegments} />

      {/* 7. "WHY DID CYBERSHIELD FLAG THIS?" Accordion */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
          <h4 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider flex items-center gap-2">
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
                    <div className="p-3 rounded-lg bg-cyber-navy/80 border border-purple-500/20 text-slate-300 font-mono text-xs">
                      <strong className="text-purple-300">How Attackers Use This: </strong>
                      {flag.attackerTactics}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 8. Footer Controls: Copy Report & Re-scan */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
        <div className="text-[11px] font-mono text-slate-400">
          Timestamp: {new Date(result.timestamp).toLocaleTimeString()} &bull; CyberShield Heuristic NLP v2.6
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
                <Copy className="w-3.5 h-3.5 text-purple-400" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              playSound('click');
              onRescan();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs font-mono shadow-neon-purple flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Analyze Another Message</span>
          </button>
        </div>
      </div>
    </div>
  );
};
