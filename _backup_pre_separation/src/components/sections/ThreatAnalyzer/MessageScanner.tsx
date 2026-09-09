import React, { useState } from 'react';
import { MessageSquareText, Search, Clipboard, ArrowRight, ShieldCheck, AlertTriangle, Sparkles, Shield, Lock } from 'lucide-react';
import { playSound } from '../../../utils/audio';

interface MessageScannerProps {
  onAnalyze: (message: string) => void;
  isLoading: boolean;
  initialValue?: string;
}

export const MessageScanner: React.FC<MessageScannerProps> = ({
  onAnalyze,
  isLoading,
  initialValue = '',
}) => {
  const [messageInput, setMessageInput] = useState(initialValue);
  const [validationError, setValidationError] = useState<string | null>(null);

  const sampleMessages = [
    {
      label: 'Urgent Bank SMS Scam',
      text: 'ALERT: Your Debit Card has been SUSPENDED due to unusual activity. To avoid permanent closure within 4 hours, verify your PIN and identity at http://bank-unlock.xyz/verify'
    },
    {
      label: 'DocuSign Spearphish',
      text: 'HR Department sent you "Q3_Salary_Review_&_Bonus.pdf" via DocuSign. Urgent action required within 24 hours. Click here to confirm SSO login: http://docusign-docs-view.com'
    },
    {
      label: 'Lottery Baiting Scam',
      text: 'CONGRATULATIONS! You won $1,000,000 in the International Tech Lottery. Send your bank details and wire money fee of $1.95 to claim your prize immediately.'
    },
    {
      label: 'Safe Order Confirmation',
      text: 'Hi Alex, your order #88491 has shipped and is estimated to arrive on Tuesday. You can track your package directly inside your verified account dashboard.'
    }
  ];

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        playSound('pop');
        setMessageInput(text.trim());
        setValidationError(null);
      }
    } catch {
      // Clipboard permissions denied
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = messageInput.trim();

    if (!trimmed) {
      setValidationError('Please paste or type a suspicious message to analyze.');
      playSound('alert');
      return;
    }

    if (trimmed.length < 5) {
      setValidationError('Message is too short to analyze threat indicators.');
      playSound('alert');
      return;
    }

    setValidationError(null);
    onAnalyze(trimmed);
  };

  return (
    <div className="rounded-2xl bg-cyber-navy/95 border border-purple-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-500/20 pb-4">
        <div className="flex items-center gap-2.5">
          <MessageSquareText className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg sm:text-xl font-display font-bold text-white">
            EMAIL, SMS & CHAT MESSAGE ANALYZER
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Detects: Urgency &bull; Credential Traps &bull; Financial Bait &bull; Social Engineering
        </span>
      </div>

      {/* Privacy Notice Banner */}
      <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/30 flex items-start gap-3 text-xs text-purple-200">
        <Lock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5 font-sans">
          <strong className="text-white font-mono uppercase text-[11px] block">
            Privacy First Notice:
          </strong>
          <span>
            Remove passwords, OTPs, banking information, personal addresses, or other sensitive information before submitting.
            CyberShield performs in-memory analysis and never asks for or stores personal credentials.
          </span>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            rows={5}
            value={messageInput}
            onChange={(e) => {
              setMessageInput(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder="Paste a suspicious SMS, email, WhatsApp message, DM, or other message here..."
            disabled={isLoading}
            className="w-full p-4 pr-24 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-purple-400 text-sm text-white placeholder-slate-400 focus:outline-none font-sans leading-relaxed resize-y shadow-inner"
          />

          <button
            type="button"
            onClick={handlePaste}
            disabled={isLoading}
            className="absolute right-3 top-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-600 flex items-center gap-1.5 transition-all"
            title="Paste from Clipboard"
          >
            <Clipboard className="w-3 h-3 text-purple-400" />
            <span>Paste</span>
          </button>
        </div>

        {validationError && (
          <div className="text-xs font-mono text-rose-400 flex items-center gap-1.5 pt-1 animate-fadeIn">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <span className="text-xs font-mono text-slate-400">
            {messageInput.length} characters &bull; Heuristic token inspection
          </span>

          <button
            type="submit"
            disabled={isLoading || !messageInput.trim()}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold font-mono text-xs shadow-neon-purple transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>ANALYZE MESSAGE</span>
          </button>
        </div>
      </form>

      {/* 1-Click Preset Test Scenarios */}
      <div className="pt-2 border-t border-slate-800">
        <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block mb-2">
          1-Click Preset Test Scenarios:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sampleMessages.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setMessageInput(s.text);
                setValidationError(null);
                playSound('click');
                onAnalyze(s.text);
              }}
              disabled={isLoading}
              className="p-3 rounded-lg bg-cyber-slate/40 hover:bg-purple-950/40 border border-slate-700 hover:border-purple-500/40 text-left transition-all group"
            >
              <div className="text-xs font-bold text-white group-hover:text-purple-300 font-display flex items-center justify-between">
                <span>{s.label}</span>
                <ArrowRight className="w-3 h-3 text-purple-400" />
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1 mt-1 font-sans">
                {s.text}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
