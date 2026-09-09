import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, 
  ArrowRight, Copy, Check, RefreshCw
} from 'lucide-react';
import { MessageScanResult } from '../../../utils/threatEngine';
import { playSound } from '../../../utils/audio';
import { MessageIntentMap } from './MessageIntentMap';
import { MessageHighlighter } from './MessageHighlighter';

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
      case 'LOW RISK':
        return {
          bg: 'bg-sec-green/10 text-sec-green border-sec-green/25',
          border: 'border-sec-green/40',
          textColor: 'text-sec-green',
          icon: ShieldCheck,
          label: 'LOW RISK // SAFE',
        };
      case 'POSSIBLY SUSPICIOUS':
      case 'HIGHLY SUSPICIOUS':
        return {
          bg: 'bg-sec-amber/10 text-sec-amber border-sec-amber/25',
          border: 'border-sec-amber/40',
          textColor: 'text-sec-amber',
          icon: AlertTriangle,
          label: 'SUSPICIOUS / ELEVATED RISK',
        };
      case 'LIKELY PHISHING / SCAM':
      default:
        return {
          bg: 'bg-sec-red/10 text-sec-red border-sec-red/25',
          border: 'border-sec-red/40',
          textColor: 'text-sec-red',
          icon: ShieldAlert,
          label: 'LIKELY PHISHING / SCAM',
        };
    }
  };

  const theme = getVerdictTheme();
  const Icon = theme.icon;

  const handleCopyReport = () => {
    playSound('pop');
    const reportText = `CYBERSHIELD MESSAGE THREAT REPORT:
Verdict: ${result.verdict}
Risk Score: ${result.riskScore}/100
Confidence: ${result.confidenceScore}%
Urgency Level: ${result.urgencyLevel}
Detected Links: ${result.detectedLinks.join(', ') || 'None'}
Advisory: ${result.recommendations.heading} - ${result.recommendations.summary}
Scanned: ${new Date(result.timestamp).toLocaleString()}`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card animate-fadeIn">
      
      {/* 1. Header Dossier Summary Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 border-b border-cyber-border pb-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-cyber-dim uppercase tracking-wider font-bold">
              MESSAGE SECURITY ANALYSIS
            </span>
            <span className="text-cyber-border">&bull;</span>
            <span className="text-xs font-mono text-cyber-muted">NLP Deception Triage</span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${theme.bg}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight ${theme.textColor}`}>
                {theme.label}
              </h3>
              <div className="text-xs font-mono text-cyber-muted">
                Confidence: <strong className="text-cyber-light">{result.confidenceScore}%</strong> &bull; Urgency: <strong className={theme.textColor}>{result.urgencyLevel}</strong>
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
              title="Analyze Another Message"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Rescan</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Message Highlighter Component */}
      <MessageHighlighter
        segments={result.highlightSegments}
      />

      {/* 3. Detected Links Inside Message */}
      {result.detectedLinks.length > 0 && (
        <div className="p-4 rounded-lg bg-cyber-surface border border-cyber-border space-y-3 font-mono text-xs">
          <span className="text-cyber-dim font-bold uppercase block">
            Embedded Hyperlink Targets Detected ({result.detectedLinks.length}):
          </span>
          <div className="space-y-2">
            {result.detectedLinks.map((link, lIdx) => (
              <div
                key={lIdx}
                className="p-3 rounded-lg bg-cyber-card border border-cyber-border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="text-sec-blue truncate max-w-md">
                  🔗 {link}
                </div>
                <button
                  type="button"
                  onClick={() => onAnalyzeLinkSeparately(link)}
                  className="px-3 py-1.5 rounded-md bg-sec-blue hover:bg-blue-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 self-end sm:self-auto cursor-pointer shadow-xs"
                >
                  <span>Scan Link in URL Engine</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Intent Map */}
      <MessageIntentMap intents={result.intents} />

      {/* 5. Recommendation Box */}
      <div className={`p-4 rounded-lg border space-y-2 ${theme.bg}`}>
        <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base text-cyber-light">
          <Icon className="w-4 h-4" />
          <span>{result.recommendations.heading}</span>
        </div>
        <p className="text-xs sm:text-sm text-cyber-muted font-sans leading-relaxed">
          {result.recommendations.summary}
        </p>
      </div>

    </div>
  );
};

