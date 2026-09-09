import React, { useState, useEffect } from 'react';
import { Radio, ShieldAlert, Activity } from 'lucide-react';

interface ThreatVector {
  label: string;
  intensity: number; // 0 to 100
  color: string;
}

export const CyberRadar: React.FC = () => {
  const [vectors, setVectors] = useState<ThreatVector[]>([
    { label: 'Phishing', intensity: 78, color: '#4C8DFF' },
    { label: 'Scam Bait', intensity: 65, color: '#F5B942' },
    { label: 'Malware URL', intensity: 42, color: '#E5484D' },
    { label: 'Domain Spoof', intensity: 84, color: '#4C8DFF' },
    { label: 'Social Eng.', intensity: 70, color: '#8B5CF6' },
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
  const size = 200;
  const center = size / 2;
  const radius = 75;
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
    <div className="relative rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card overflow-hidden flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-cyber-border">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sec-blue" />
          <h4 className="text-xs font-mono font-bold text-cyber-light uppercase tracking-wider">
            Threat Radar
          </h4>
        </div>
        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-sec-blue/10 text-sec-blue border border-sec-blue/20 uppercase tracking-wider">
          LIVE HEURISTICS
        </span>
      </div>

      {/* Center Radar SVG */}
      <div className="relative my-3 flex items-center justify-center">
        <svg width={size} height={size} className="relative z-20 overflow-visible">
          {/* Concentric grid circles */}
          {[0.25, 0.5, 0.75, 1].map((scale, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius * scale}
              fill="none"
              stroke="currentColor"
              className="text-cyber-border"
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
                stroke="currentColor"
                className="text-cyber-border"
                strokeWidth="1"
              />
            );
          })}

          {/* Dynamic filled threat polygon */}
          <polygon
            points={polygonPoints}
            fill="rgba(76, 141, 255, 0.12)"
            stroke="#4C8DFF"
            strokeWidth="1.5"
            className="transition-all duration-700 ease-out"
          />

          {/* Polygon vertices */}
          {vectors.map((v, i) => {
            const { x, y } = getCoordinates(i, v.intensity);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={v.color}
                className="transition-all duration-700 ease-out"
              />
            );
          })}
        </svg>
      </div>

      {/* Threat Vector Labels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-cyber-border">
        {vectors.map((v, i) => (
          <div key={i} className="flex flex-col text-[11px] font-mono">
            <span className="text-cyber-dim truncate">{v.label}</span>
            <div className="flex items-center gap-1 mt-0.5">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: v.color }}
              />
              <span className="font-bold text-cyber-light">{v.intensity}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Educational Notice */}
      <div className="mt-3 text-[10px] text-cyber-dim font-mono leading-tight">
        * Multi-vector heuristic telemetry mapping typical threat patterns.
      </div>
    </div>
  );
};

