import React, { useState, useEffect } from 'react';
import { History, Trash2, Globe, MessageSquareText, ArrowRight, ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import { ScanHistoryItem } from '../../../utils/threatEngine';
import { playSound } from '../../../utils/audio';

interface RecentAnalysisHistoryProps {
  history: ScanHistoryItem[];
  onClearHistory: () => void;
  onSelectHistoryItem: (item: ScanHistoryItem) => void;
}

export const RecentAnalysisHistory: React.FC<RecentAnalysisHistoryProps> = ({
  history,
  onClearHistory,
  onSelectHistoryItem,
}) => {
  if (history.length === 0) {
    return null;
  }

  const getVerdictIcon = (verdict: string) => {
    if (verdict.includes('SAFE') || verdict.includes('LOW')) {
      return <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
    }
    if (verdict.includes('SUSPICIOUS')) {
      return <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    }
    return <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />;
  };

  return (
    <div className="rounded-2xl bg-cyber-navy/85 border border-cyan-500/20 p-5 glass-panel space-y-3">
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Recent Local Analysis History
          </h4>
        </div>

        <button
          onClick={() => {
            playSound('click');
            onClearHistory();
          }}
          className="text-[11px] font-mono text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
          title="Clear local browser history"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear History</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {history.slice(0, 6).map((item) => (
          <button
            key={item.id}
            onClick={() => {
              playSound('click');
              onSelectHistoryItem(item);
            }}
            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 text-left transition-all group flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                {item.type === 'url' ? (
                  <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                ) : (
                  <MessageSquareText className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                )}
                <span className="text-xs font-mono font-bold text-white truncate group-hover:text-cyan-300">
                  {item.targetPreview}
                </span>
              </div>
              <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-cyan-400 shrink-0" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono pt-1 border-t border-slate-800/80">
              <div className="flex items-center gap-1">
                {getVerdictIcon(item.verdict)}
                <span className="text-slate-300 truncate max-w-[110px]">{item.verdict}</span>
              </div>
              <span className="text-slate-400 font-bold">
                {item.riskScore}/100 Risk
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between pt-1">
        <span>Stored strictly in your local browser storage. No content uploaded.</span>
        <span>{history.length} item{history.length === 1 ? '' : 's'} recorded</span>
      </div>
    </div>
  );
};
