import React, { useState } from 'react';
import { Eye, Info, AlertTriangle, Sparkles, X, ShieldAlert, Zap } from 'lucide-react';
import { HighlightSegment } from '../../../utils/threatEngine';
import { TiltCard } from '../../common/TiltCard';
import { playSound } from '../../../utils/audio';

interface MessageHighlighterProps {
  segments: HighlightSegment[];
}

export const MessageHighlighter: React.FC<MessageHighlighterProps> = ({ segments }) => {
  const [activeTooltip, setActiveTooltip] = useState<{
    index: number;
    segment: HighlightSegment;
  } | null>(null);

  const getHighlightClasses = (category?: string) => {
    switch (category) {
      case 'credential':
        return 'bg-rose-500/35 text-rose-200 border-b-2 border-rose-400 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-rose-500/50 shadow-[0_0_12px_rgba(239,68,68,0.5)]';
      case 'financial':
        return 'bg-amber-500/35 text-amber-200 border-b-2 border-amber-400 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.5)]';
      case 'urgency':
        return 'bg-purple-500/35 text-purple-200 border-b-2 border-purple-400 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.5)]';
      case 'impersonation':
        return 'bg-pink-500/35 text-pink-200 border-b-2 border-pink-400 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-pink-500/50 shadow-[0_0_12px_rgba(236,72,153,0.5)]';
      case 'link':
        return 'bg-cyan-500/35 text-cyan-200 border-b-2 border-cyan-400 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-cyan-500/50 shadow-[0_0_12px_rgba(0,240,255,0.5)]';
      default:
        return 'bg-cyan-500/20 text-cyan-200 border-b border-cyan-400 font-medium px-1.5 py-0.5 rounded cursor-pointer';
    }
  };

  const flaggedCount = segments.filter(s => s.isFlagged).length;

  return (
    <div className="rounded-2xl bg-cyber-navy/90 border border-cyan-500/30 p-5 sm:p-7 glass-panel space-y-4 holo-card-shine holo-scan-beam">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            <Eye className="w-4 h-4 text-cyan-400" />
          </div>
          <h4 className="text-base sm:text-lg font-display font-bold text-white">
            INTERACTIVE SUSPICIOUS PHRASE HIGHLIGHTER
          </h4>
        </div>
        <span className="text-xs font-mono text-cyan-300 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          {flaggedCount} heuristic indicators detected
        </span>
      </div>

      {/* Message Viewer Box with 3D Depth */}
      <div className="relative p-5 sm:p-6 rounded-xl bg-slate-950/90 border border-slate-800 leading-loose text-sm sm:text-base font-sans text-slate-200 shadow-inner">
        {segments.map((seg, idx) => {
          if (!seg.isFlagged) {
            return <span key={idx}>{seg.text}</span>;
          }

          const highlightStyle = getHighlightClasses(seg.category);

          return (
            <span
              key={idx}
              onClick={() => {
                playSound('pop');
                setActiveTooltip({ index: idx, segment: seg });
              }}
              onMouseEnter={() => {
                setActiveTooltip({ index: idx, segment: seg });
              }}
              className={`inline-block my-0.5 transition-all transform hover:scale-105 ${highlightStyle}`}
            >
              {seg.text}
            </span>
          );
        })}
      </div>

      {/* Active Inspector Popup Card */}
      {activeTooltip && (
        <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/50 shadow-[0_0_30px_rgba(0,240,255,0.25)] animate-fadeIn space-y-2 relative">
          <button
            onClick={() => setActiveTooltip(null)}
            className="absolute top-3 right-3 text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase shadow-sm">
              {activeTooltip.segment.category || 'Trigger'}
            </span>
            <span className="text-xs font-bold text-white font-display">
              "{activeTooltip.segment.text}" &mdash; {activeTooltip.segment.reason}
            </span>
          </div>

          <div className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
            <strong className="text-cyan-300 font-mono">Why this was flagged: </strong>
            {activeTooltip.segment.explanation}
          </div>
        </div>
      )}

      {/* Tactical Category Badges */}
      <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] font-mono text-slate-400 border-t border-slate-800">
        <span className="font-bold text-slate-300">Tactical Vectors:</span>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-950/40 border border-rose-500/40 text-rose-300">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <span>Credential Trap</span>
        </span>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/40 text-purple-300">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          <span>Urgency Cue</span>
        </span>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/40 border border-amber-500/40 text-amber-300">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>Financial Bait</span>
        </span>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-pink-950/40 border border-pink-500/40 text-pink-300">
          <span className="w-2 h-2 rounded-full bg-pink-400" />
          <span>Impersonation</span>
        </span>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/40 text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>Embedded Link</span>
        </span>
      </div>
    </div>
  );
};

