import React, { useState } from 'react';
import { MessageSquareText, Clipboard, ArrowRight, AlertTriangle, Lock } from 'lucide-react';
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
      // Clipboard permission denied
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
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-6 shadow-sec-card">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-border pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-display font-extrabold text-cyber-light">
            ANALYZE A MESSAGE
          </h3>
          <p className="text-xs text-cyber-muted font-sans mt-0.5">
            Detects: Psychological Urgency &bull; Credential Traps &bull; Financial Bait &bull; Social Engineering
          </p>
        </div>
        <span className="text-[10px] font-mono text-cyber-muted bg-cyber-surface px-2 py-0.5 rounded border border-cyber-border font-bold">
          NLP HEURISTIC MODEL
        </span>
      </div>

      {/* Privacy Notice Banner */}
      <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border flex items-start gap-2.5 text-xs text-cyber-muted">
        <Lock className="w-4 h-4 text-cyber-dim shrink-0 mt-0.5" />
        <div className="space-y-0.5 font-sans">
          <strong className="text-cyber-light font-mono uppercase text-[11px] block">
            Privacy First Architecture:
          </strong>
          <span className="text-cyber-muted">
            Remove personal passwords or account numbers before submitting. Analysis executes 100% locally in your client browser memory.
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
            placeholder="Paste a suspicious SMS, email body, WhatsApp alert, or direct message here..."
            disabled={isLoading}
            className="w-full p-3.5 pr-24 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-sm text-cyber-light placeholder-cyber-dim focus:outline-none font-sans leading-relaxed resize-y transition-all"
          />

          <button
            type="button"
            onClick={handlePaste}
            disabled={isLoading}
            className="absolute right-3 top-3 px-2.5 py-1 rounded bg-cyber-card hover:bg-cyber-surface text-cyber-muted hover:text-cyber-light text-xs font-mono border border-cyber-border flex items-center gap-1.5 transition-all cursor-pointer"
            title="Paste from Clipboard"
          >
            <Clipboard className="w-3 h-3 text-cyber-dim" />
            <span>Paste</span>
          </button>
        </div>

        {validationError && (
          <div className="text-xs font-mono text-sec-red flex items-center gap-1.5 pt-1 animate-fadeIn">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <span className="text-xs font-mono text-cyber-dim">
            {messageInput.length} characters &bull; Heuristic token inspection
          </span>

          <button
            type="submit"
            disabled={isLoading || !messageInput.trim()}
            onMouseEnter={() => playSound('hover')}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-sec-blue hover:bg-blue-600 disabled:opacity-40 text-white font-mono font-bold text-xs tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>ANALYZE MESSAGE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Preset Test Scenarios */}
      <div className="pt-2 border-t border-cyber-border">
        <span className="text-[11px] font-mono text-cyber-dim font-bold uppercase tracking-wider block mb-2">
          1-Click Preset Test Messages:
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
              className="p-3 rounded-lg bg-cyber-surface hover:bg-cyber-card border border-cyber-border hover:border-sec-blue/40 text-left transition-all group cursor-pointer"
            >
              <div className="text-xs font-bold text-cyber-light group-hover:text-sec-blue font-display flex items-center justify-between">
                <span>{s.label}</span>
                <ArrowRight className="w-3 h-3 text-cyber-dim" />
              </div>
              <p className="text-[11px] text-cyber-muted line-clamp-1 mt-1 font-sans">
                {s.text}
              </p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

