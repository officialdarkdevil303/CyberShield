import React, { useState, useEffect } from 'react';
import { Shield, RefreshCw, Terminal, Activity, Cpu, CheckCircle2, Lock, Radio } from 'lucide-react';

interface ScanningAnimationProps {
  type: 'url' | 'message';
  targetPreview: string;
  onComplete: () => void;
  durationMs?: number;
}

export const ScanningAnimation: React.FC<ScanningAnimationProps> = ({
  type,
  targetPreview,
  onComplete,
  durationMs = 2800,
}) => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(10);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  const stages = type === 'url' ? [
    { title: 'INITIALIZING', desc: 'Mounting sandboxed heuristic telemetry pipeline...' },
    { title: 'URL ANALYSIS', desc: 'Parsing URI syntax, query parameters, and encoding schema...' },
    { title: 'DOMAIN CHECK', desc: 'Inspecting TLD risk, subdomain levels, and hostname reputation...' },
    { title: 'THREAT SIGNALS', desc: 'Evaluating lookalike typosquatting and deceptive keywords...' },
    { title: 'VERDICT', desc: 'Synthesizing weighted confidence score and risk classification...' }
  ] : [
    { title: 'INITIALIZING', desc: 'Mounting natural language deception scanner...' },
    { title: 'MESSAGE ANALYSIS', desc: 'Parsing grammatical structure and behavioral triggers...' },
    { title: 'PSYCHOLOGICAL CHECK', desc: 'Detecting synthetic urgency, coercion, and panic lures...' },
    { title: 'CREDENTIAL & LINK CHECK', desc: 'Evaluating password solicitations and embedded redirects...' },
    { title: 'VERDICT', desc: 'Synthesizing threat score, confidence, and action advisory...' }
  ];

  useEffect(() => {
    const startTime = Date.now();

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgressPercent(pct);

      const stageIdx = Math.min(
        stages.length - 1,
        Math.floor((elapsed / durationMs) * stages.length)
      );
      setCurrentStageIndex(stageIdx);
    }, 50);

    const logTimer = setInterval(() => {
      const hexes = Math.random().toString(16).substring(2, 8).toUpperCase();
      const logs = [
        `[INSPECT] SHA256::0x${hexes} buffer analyzed`,
        `[HEURISTIC] Lexical structure parsed in sandbox`,
        `[PATTERN] Weighted neural score calculated`,
        `[AUDIT] Zero credential disclosure confirmed`,
        `[SIGNAL] Threat classification matrix synced`
      ];
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      setTerminalLogs(prev => [randomLog, ...prev.slice(0, 4)]);
    }, 450);

    const finishTimer = setTimeout(() => {
      clearInterval(progressTimer);
      clearInterval(logTimer);
      setProgressPercent(100);
      onComplete();
    }, durationMs);

    return () => {
      clearInterval(progressTimer);
      clearInterval(logTimer);
      clearTimeout(finishTimer);
    };
  }, [durationMs, onComplete, stages.length]);

  return (
    <div className="relative rounded-2xl bg-slate-900/95 border border-white/[0.08] p-6 sm:p-10 glass-panel shadow-2xl overflow-hidden animate-fadeIn preserve-3d holo-scan-beam">
      {/* 3D Scanning Laser Beam Sweep */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.4)] animate-scanline" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto space-y-6">
        {/* 3D Holographic Scanner Shield Core */}
        <div
          className="relative w-32 h-32 flex items-center justify-center preserve-3d"
          style={{ transform: 'perspective(600px) rotateX(15deg)' }}
        >
          {/* Outer Rotating Cyber Scanner Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-blue-500/20 border-t-sky-400 border-r-sky-400 animate-spin shadow-neon-blue" style={{ animationDuration: '4s' }} />
          {/* Middle Reverse Ring */}
          <div className="absolute inset-2 rounded-full border border-indigo-500/30 border-b-indigo-400 animate-[spin_3s_linear_infinite_reverse]" />
          
          {/* 3D Holographic Inner Shield */}
          <div className="relative w-20 h-20 rounded-2xl bg-blue-950/60 border-2 border-blue-400/80 shadow-[0_0_24px_rgba(14,165,233,0.35)] flex items-center justify-center animate-pulse">
            <Shield className="w-10 h-10 text-blue-300 animate-pulse drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
          </div>

          {/* Scanner Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
            <div className="w-full h-px bg-blue-400" />
            <div className="h-full w-px bg-blue-400 absolute" />
          </div>
        </div>

        {/* Current Stage Headline */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-300 shadow-[0_2px_12px_rgba(14,165,233,0.15)]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />
            <span>STAGE {currentStageIndex + 1} OF {stages.length}: {stages[currentStageIndex].title}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-wide">
            {stages[currentStageIndex].title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 font-mono">
            {stages[currentStageIndex].desc}
          </p>

          <div className="text-[11px] font-mono text-blue-400/90 truncate max-w-md mx-auto pt-1">
            Target: <span className="text-white font-bold">{targetPreview}</span>
          </div>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="w-full space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-blue-300">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              SANDBOX HEURISTIC ANALYSIS
            </span>
            <span className="text-blue-300 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-700/80 p-0.5 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-150 shadow-[0_0_12px_rgba(14,165,233,0.5)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Stage Timeline Dots (5 Stages) */}
        <div className="grid grid-cols-5 gap-2 w-full pt-2">
          {stages.map((stage, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                  idx < currentStageIndex
                    ? 'bg-blue-400 border-blue-300 shadow-[0_0_8px_rgba(56,189,248,0.5)]'
                    : idx === currentStageIndex
                    ? 'bg-blue-500 border-white ring-4 ring-sky-400/20 animate-pulse'
                    : 'bg-slate-800 border-slate-700'
                }`}
              />
              <span className="text-[9px] font-mono text-slate-400 hidden sm:block truncate w-full text-center font-bold">
                {stage.title}
              </span>
            </div>
          ))}
        </div>

        {/* Live Terminal Status Messages Stream */}
        <div className="w-full rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 text-left font-mono text-[11px] text-slate-400 space-y-1 overflow-hidden shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-blue-400/80 border-b border-slate-800 pb-1.5 mb-1.5">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-blue-400" />
              <span>LIVE TELEMETRY LOG</span>
            </div>
            <span>CLIENT-SIDE SANDBOX</span>
          </div>
          {terminalLogs.map((log, i) => (
            <div key={i} className="truncate text-slate-300">
              <span className="text-blue-400 mr-2">&gt;</span>{log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

