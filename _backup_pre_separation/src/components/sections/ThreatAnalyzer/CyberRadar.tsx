import React, { useState, useEffect } from 'react';
import { Radio, ShieldAlert, Sparkles, Activity } from 'lucide-react';

interface ThreatVector {
  label: string;
  intensity: number; // 0 to 100
  color: string;
}

export const CyberRadar: React.FC = () => {
  const [vectors, setVectors] = useState<ThreatVector[]>([
    { label: 'Phishing', intensity: 78, color: '#00f0ff' },
    { label: 'Scam', intensity: 65, color: '#f59e0b' },
    { label: 'Malware', intensity: 42, color: '#ef4444' },
    { label: 'Suspicious Domain', intensity: 84, color: '#a855f7' },
    { label: 'Social Eng.', intensity: 70, color: '#ec4899' },
  ]);

  // Subtle natural fluctuation to create a living simulation radar
  useEffect(() => {
    const interval = setInterval(() => {
      setVectors((prev) =>
        prev.map((v) => ({
          ...v,
          intensity: Math.min(95, Math.max(30, v.intensity + (Math.floor(Math.random() * 9) - 4))),
        }))
      );
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Calculate polygon coordinates for 5-axis radar
  const size = 220;
  const center = size / 2;
  const radius = 80;
  const numPoints = vectors.length;

  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / numPoints - Math.PI / 2;
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const polygonPoints = vectors
    .map((v, i) => {
      const { x, y } = getCoordinates(i, v.intensity);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="relative rounded-2xl bg-cyber-navy/85 border border-cyan-500/30 p-5 glass-panel shadow-2xl overflow-hidden flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Threat Radar
          </h4>
        </div>
        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
          VISUAL DEMO
        </span>
      </div>

      {/* Center Radar SVG */}
      <div className="relative my-4 flex items-center justify-center">
        {/* Rotating sweep line */}
        <div className="absolute w-[180px] h-[180px] rounded-full pointer-events-none overflow-hidden z-10">
          <div className="w-full h-full animate-radar-sweep rounded-full bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(0,240,255,0.35)_360deg)]" />
        </div>

        <svg width={size} height={size} className="relative z-20 overflow-visible">
          {/* Concentric grid circles */}
          {[0.25, 0.5, 0.75, 1].map((scale, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius * scale}
              fill="none"
              stroke="rgba(0, 240, 255, 0.15)"
              strokeDasharray={scale === 1 ? 'none' : '3 3'}
              strokeWidth="1"
            />
          ))}

          {/* Radial axis lines */}
          {vectors.map((_, i) => {
            const { x, y } = getCoordinates(i, 100);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="rgba(0, 240, 255, 0.2)"
                strokeWidth="1"
              />
            );
          })}

          {/* Dynamic filled threat polygon */}
          <polygon
            points={polygonPoints}
            fill="rgba(0, 240, 255, 0.2)"
            stroke="#00f0ff"
            strokeWidth="2"
            className="transition-all duration-1000 ease-out filter drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]"
          />

          {/* Glowing polygon vertices */}
          {vectors.map((v, i) => {
            const { x, y } = getCoordinates(i, v.intensity);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3.5"
                fill={v.color}
                className="transition-all duration-1000 ease-out filter drop-shadow-[0_0_6px_rgba(0,240,255,0.8)]"
              />
            );
          })}
        </svg>
      </div>

      {/* Threat Vector Labels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-800">
        {vectors.map((v, i) => (
          <div key={i} className="flex flex-col text-[11px] font-mono">
            <span className="text-slate-400 truncate">{v.label}</span>
            <div className="flex items-center gap-1">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: v.color }}
              />
              <span className="font-bold text-white">{v.intensity}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Educational Notice */}
      <div className="mt-3 text-[10px] text-slate-500 font-mono leading-tight">
        * Simulated multi-vector telemetry. Illustrates typical vectors checked during analysis.
      </div>
    </div>
  );
};
