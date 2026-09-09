import React from 'react';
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
      return <ShieldCheck className="w-3.5 h-3.5 text-sec-green shrink-0" />;
    }
    if (verdict.includes('SUSPICIOUS')) {
      return <AlertTriangle className="w-3.5 h-3.5 text-sec-amber shrink-0" />;
    }
    return <ShieldAlert className="w-3.5 h-3.5 text-sec-red shrink-0" />;
  };

  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card space-y-3">
      <div className="flex items-center justify-between border-b border-cyber-border pb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-sec-blue" />
          <h4 className="text-xs font-mono font-bold text-cyber-light uppercase tracking-wider">
            Recent Local Analysis History
          </h4>
        </div>

        <button
          onClick={() => {
            playSound('click');
            onClearHistory();
          }}
          className="text-[11px] font-mono text-cyber-muted hover:text-sec-red flex items-center gap-1 transition-colors cursor-pointer"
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
            className="p-3 rounded-lg bg-cyber-surface border border-cyber-border hover:border-sec-blue/40 text-left transition-all group flex flex-col justify-between gap-2 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                {item.type === 'url' ? (
                  <Globe className="w-3.5 h-3.5 text-sec-blue shrink-0" />
                ) : (
                  <MessageSquareText className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                )}
                <span className="text-xs font-mono font-bold text-cyber-light truncate group-hover:text-sec-blue">
                  {item.targetPreview}
                </span>
              </div>
              <ArrowRight className="w-3 h-3 text-cyber-dim group-hover:text-sec-blue shrink-0" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono pt-1 border-t border-cyber-border">
              <div className="flex items-center gap-1">
                {getVerdictIcon(item.verdict)}
                <span className="text-cyber-muted truncate max-w-[110px]">{item.verdict}</span>
              </div>
              <span className="text-cyber-dim font-bold">
                {item.riskScore}/100 Risk
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="text-[10px] font-mono text-cyber-dim flex items-center justify-between pt-1">
        <span>Stored strictly in local browser storage. No content uploaded.</span>
        <span>{history.length} item{history.length === 1 ? '' : 's'} recorded</span>
      </div>
    </div>
  );
};

