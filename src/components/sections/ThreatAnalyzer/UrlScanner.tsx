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
    <div className="rounded-2xl bg-[#E8E6DF] border border-black/10 p-6 sm:p-8 space-y-6 shadow-sm">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-display font-black text-[#0C0C0C]">
            URL HEURISTIC INSPECTION
          </h3>
          <p className="text-xs text-[#555550] font-sans mt-0.5">
            Evaluates: Typosquatting &bull; Protocol &bull; TLD Risk &bull; Hostnames &bull; Redirect Chains
          </p>
        </div>
        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100/60 px-2.5 py-1 rounded-full border border-emerald-600/30 font-bold self-start sm:self-center">
          HEURISTIC TRIAGE READY
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#555550] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="https://example.com/login?token=..."
              disabled={isLoading}
              className="w-full pl-11 pr-24 py-3.5 rounded-xl bg-[#FFFFFF] border border-black/15 focus:border-[#FF5500] text-sm text-[#0C0C0C] placeholder-[#8C8C85] focus:outline-none font-mono transition-all shadow-xs"
            />
            <button
              type="button"
              onClick={handlePaste}
              disabled={isLoading}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg bg-[#E8E6DF] hover:bg-[#DDD9D0] text-[#555550] hover:text-[#0C0C0C] text-xs font-mono border border-black/10 flex items-center gap-1.5 transition-all cursor-pointer"
              title="Paste from Clipboard"
            >
              <Clipboard className="w-3 h-3 text-[#555550]" />
              <span>Paste</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading || !urlInput.trim()}
            onMouseEnter={() => playSound('hover')}
            className="btn-tactile btn-accent px-6 py-3.5 text-xs font-mono font-bold tracking-wide transition-all shrink-0 cursor-pointer shadow-accent-glow"
          >
            <span>ANALYZE URL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {validationError && (
          <div className="text-xs font-mono text-[#DC2626] flex items-center gap-1.5 pt-1 animate-fadeIn">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}
      </form>

      {/* Preset Test Scenarios */}
      <div className="pt-2">
        <span className="text-[11px] font-mono text-[#555550] font-bold uppercase tracking-wider block mb-2">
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
              className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#EAE8E1] border border-black/10 hover:border-[#FF5500]/50 text-xs font-mono text-[#0C0C0C] transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span>{s.label}</span>
              <ArrowRight className="w-3 h-3 text-[#555550]" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
