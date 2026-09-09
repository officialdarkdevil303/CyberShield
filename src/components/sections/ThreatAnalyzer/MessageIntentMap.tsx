import React from 'react';
import { Target, Lock, DollarSign, Globe, AlertTriangle, ShieldCheck, UserX, FileCode, CheckCircle2, ChevronRight } from 'lucide-react';
import { IntentNode } from '../../../utils/threatEngine';

interface MessageIntentMapProps {
  intents: IntentNode[];
}

export const MessageIntentMap: React.FC<MessageIntentMapProps> = ({ intents }) => {
  const activeIntents = intents.filter(i => i.detected);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Credential Theft':
        return Lock;
      case 'Financial Scam':
        return DollarSign;
      case 'Phishing':
        return Globe;
      case 'Social Engineering':
        return AlertTriangle;
      case 'Impersonation':
        return UserX;
      case 'Malware Delivery':
        return FileCode;
      case 'Legitimate':
      default:
        return ShieldCheck;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Credential Theft':
        return 'text-rose-400 border-rose-500/40 bg-rose-950/40 shadow-neon-rose';
      case 'Financial Scam':
        return 'text-amber-400 border-amber-500/40 bg-amber-950/40';
      case 'Phishing':
        return 'text-blue-400 border-blue-500/40 bg-blue-950/40 shadow-neon-blue';
      case 'Social Engineering':
        return 'text-purple-400 border-purple-500/40 bg-purple-950/40 shadow-neon-purple';
      case 'Impersonation':
        return 'text-pink-400 border-pink-500/40 bg-pink-950/40';
      case 'Malware Delivery':
        return 'text-red-400 border-red-500/40 bg-red-950/40';
      case 'Legitimate':
      default:
        return 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40 shadow-neon-emerald';
    }
  };

  return (
    <div className="rounded-2xl bg-cyber-navy/90 border border-purple-500/40 p-5 sm:p-7 glass-panel space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-500/20 pb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          <h4 className="text-base sm:text-lg font-display font-bold text-white">
            WHAT IS THIS MESSAGE TRYING TO DO?
          </h4>
        </div>
        <span className="text-xs font-mono text-purple-300">
          Deceptive Intent Mapping ({activeIntents.length} active vector{activeIntents.length === 1 ? '' : 's'})
        </span>
      </div>

      {/* Visual Tree Node Graph */}
      <div className="relative p-4 sm:p-6 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col items-center">
        {/* Top Root Node: Suspicious Message */}
        <div className="px-5 py-2.5 rounded-xl bg-slate-900 border border-purple-500/50 text-xs sm:text-sm font-mono font-bold text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.3)] flex items-center gap-2 z-10">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span>PARSED MESSAGE CONTENT</span>
        </div>

        {/* Connecting Vertical Stem */}
        <div className="w-0.5 h-6 bg-gradient-to-b from-purple-500 to-blue-500/40 my-1" />

        {/* Branch Splitter Bar */}
        {activeIntents.length > 1 && (
          <div className="w-4/5 h-0.5 bg-blue-500/30 mb-4 relative">
            <div className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-400" />
          </div>
        )}

        {/* Active Intent Target Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 w-full mt-2">
          {activeIntents.map((intent, idx) => {
            const Icon = getCategoryIcon(intent.category);
            const colorClass = getCategoryColor(intent.category);

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 transition-all transform hover:-translate-y-0.5 ${colorClass}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-xs sm:text-sm font-bold font-display uppercase tracking-wide">
                      {intent.category}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-current">
                    {intent.confidence}% CONFIDENCE
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {intent.description}
                </p>

                {intent.associatedKeywords.length > 0 && (
                  <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1">
                    <span className="text-[10px] font-mono text-slate-400">Triggered by:</span>
                    {intent.associatedKeywords.slice(0, 3).map((kw, kIdx) => (
                      <span
                        key={kIdx}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-200 border border-white/10 truncate max-w-[140px]"
                      >
                        "{kw}"
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {activeIntents.length === 0 && (
          <div className="text-center py-6 text-xs font-mono text-slate-400">
            No high-risk malicious intentions detected in this message.
          </div>
        )}
      </div>
    </div>
  );
};
