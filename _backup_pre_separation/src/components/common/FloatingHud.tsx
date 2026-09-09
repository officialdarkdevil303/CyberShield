import React from 'react';
import { ShieldCheck, Lock, Activity, Radio, Cpu, Wifi } from 'lucide-react';

interface FloatingHudBadgeProps {
  label: string;
  sublabel?: string;
  icon?: 'shield' | 'lock' | 'activity' | 'radio' | 'cpu' | 'wifi';
  color?: 'cyan' | 'emerald' | 'purple' | 'amber' | 'rose';
  position?: string;
  className?: string;
  delay?: number;
}

export const FloatingHudBadge: React.FC<FloatingHudBadgeProps> = ({
  label,
  sublabel,
  icon = 'shield',
  color = 'cyan',
  position = 'top-10 right-10',
  className = '',
  delay = 0,
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'lock': return <Lock className="w-3 h-3" />;
      case 'activity': return <Activity className="w-3 h-3" />;
      case 'radio': return <Radio className="w-3 h-3 animate-pulse" />;
      case 'cpu': return <Cpu className="w-3 h-3" />;
      case 'wifi': return <Wifi className="w-3 h-3" />;
      case 'shield':
      default: return <ShieldCheck className="w-3 h-3" />;
    }
  };

  const colorStyles = {
    cyan: 'border-cyan-500/30 bg-cyber-navy/80 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.15)]',
    emerald: 'border-emerald-500/30 bg-cyber-navy/80 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]',
    purple: 'border-purple-500/30 bg-cyber-navy/80 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]',
    amber: 'border-amber-500/30 bg-cyber-navy/80 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]',
    rose: 'border-rose-500/30 bg-cyber-navy/80 text-rose-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]',
  }[color];

  return (
    <div
      className={`absolute ${position} pointer-events-none select-none z-10 hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl border backdrop-blur-md font-mono text-[10px] tracking-wider cyber-floating-slow ${colorStyles} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="shrink-0">{getIcon()}</div>
      <div className="flex flex-col">
        <span className="font-bold uppercase leading-none">{label}</span>
        {sublabel && <span className="text-[8px] opacity-70 mt-0.5 leading-none">{sublabel}</span>}
      </div>
    </div>
  );
};
