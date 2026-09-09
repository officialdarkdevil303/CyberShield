import React, { useState } from 'react';
import { Globe, Search, Clipboard, ArrowRight, ShieldCheck, AlertTriangle, Sparkles } from 'lucide-react';
import { playSound } from '../../../utils/audio';

interface UrlScannerProps {
  onScan: (url: string) => void;
  isLoading: boolean;
  initialValue?: string;
}

export const UrlScanner: React.FC<UrlScannerProps> = ({ onScan, isLoading, initialValue = '' }) => {
  const [urlInput, setUrlInput] = useState(initialValue);
  const [validationError, setValidationError] = useState<string | null>(null);

  const sampleUrls = [
    { label: 'Legitimate Portal', url: 'https://github.com/security' },
    { label: 'Paypa1 Lookalike Scam', url: 'http://paypa1-security-verification.xyz/login.php?session=892' },
    { label: 'Raw IP Bank Login', url: 'http://192.168.1.104/secure-bank-login/verify-account' },
    { label: 'Spoofed DocuSign Auth', url: 'https://docusign-docs-view.com/claim-reward' }
  ];

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        playSound('pop');
        setUrlInput(text.trim());
        setValidationError(null);
      }
    } catch {
      // Clipboard permissions denied
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = urlInput.trim();

    if (!trimmed) {
      setValidationError('Please enter a website URL or domain name to scan.');
      playSound('alert');
      return;
    }

    if (trimmed.length < 3) {
      setValidationError('URL too short. Please enter a valid website address.');
      playSound('alert');
      return;
    }

    setValidationError(null);
    onScan(trimmed);
  };

  return (
    <div className="rounded-2xl bg-cyber-navy/95 border border-cyan-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2.5">
          <Globe className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg sm:text-xl font-display font-bold text-white">
            WEBSITE URL THREAT INSPECTOR
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Evaluates: Typosquatting &bull; Protocol &bull; TLD Risk &bull; Hostnames
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Enter or paste URL (e.g., https://example.com or paypa1-verify.xyz)..."
              disabled={isLoading}
              className="w-full pl-11 pr-28 py-3.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white placeholder-slate-400 focus:outline-none font-mono transition-all shadow-inner"
            />
            <button
              type="button"
              onClick={handlePaste}
              disabled={isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-600 flex items-center gap-1.5 transition-all"
              title="Paste from Clipboard"
            >
              <Clipboard className="w-3 h-3 text-cyan-400" />
              <span className="hidden sm:inline">Paste</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !urlInput.trim()}
            onMouseEnter={() => playSound('hover')}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan hover:shadow-neon-cyan-lg transition-all flex items-center justify-center gap-2 shrink-0 transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>SCAN URL</span>
          </button>
        </div>

        {validationError && (
          <div className="text-xs font-mono text-rose-400 flex items-center gap-1.5 pt-1 animate-fadeIn">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}
      </form>

      {/* 1-Click Preset Test Scenarios */}
      <div className="pt-2">
        <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block mb-2">
          1-Click Preset Test Scenarios:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {sampleUrls.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setUrlInput(s.url);
                setValidationError(null);
                playSound('click');
                onScan(s.url);
              }}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-lg bg-cyber-slate/40 hover:bg-cyan-950/40 border border-slate-700 hover:border-cyan-500/40 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-1.5"
            >
              <span>{s.label}</span>
              <ArrowRight className="w-3 h-3 text-cyan-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
