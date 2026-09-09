import React, { useState } from 'react';
import { Search, Clipboard, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';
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
    } catch {}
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
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-border pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-display font-extrabold text-cyber-light">
            URL HEURISTIC INSPECTION
          </h3>
          <p className="text-xs text-cyber-muted font-sans mt-0.5">
            Evaluates: Typosquatting &bull; Protocol &bull; TLD Risk &bull; Hostnames &bull; Redirect Chains
          </p>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 font-bold self-start sm:self-center">
          HEURISTIC TRIAGE READY
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cyber-dim absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="https://example.com/login?token=..."
              disabled={isLoading}
              className="w-full pl-11 pr-24 py-3.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-sm text-cyber-light placeholder-cyber-dim focus:outline-none font-mono transition-all shadow-xs"
            />
            <button
              type="button"
              onClick={handlePaste}
              disabled={isLoading}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-md bg-cyber-card hover:bg-cyber-surface text-cyber-muted hover:text-cyber-light text-xs font-mono border border-cyber-border flex items-center gap-1.5 transition-all cursor-pointer"
              title="Paste from Clipboard"
            >
              <Clipboard className="w-3 h-3 text-cyber-dim" />
              <span>Paste</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !urlInput.trim()}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-sec-blue hover:bg-blue-600 disabled:opacity-40 text-white font-mono font-bold text-xs tracking-wide transition-all shrink-0 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>ANALYZE URL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {validationError && (
          <div className="text-xs font-mono text-sec-red flex items-center gap-1.5 pt-1 animate-fadeIn">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}
      </form>

      {/* Preset Test Scenarios */}
      <div className="pt-2 border-t border-cyber-border">
        <span className="text-[11px] font-mono text-cyber-dim font-bold uppercase tracking-wider block mb-2">
          1-Click Preset Test Links:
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
              className="px-3 py-1.5 rounded-lg bg-cyber-surface hover:bg-cyber-card border border-cyber-border hover:border-sec-blue/40 text-xs font-mono text-cyber-light transition-all flex items-center gap-1.5 cursor-pointer shadow-xs group"
            >
              <span>{s.label}</span>
              <ArrowRight className="w-3 h-3 text-cyber-dim group-hover:text-sec-blue transition-colors" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
