import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  glowColor?: 'cyan' | 'purple' | 'emerald' | 'rose';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
  glowColor = 'cyan',
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const badgeColors = {
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <div className={`flex flex-col ${alignmentClasses[align]} mb-12 sm:mb-16 ${className}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-semibold uppercase tracking-widest mb-4 backdrop-blur-md ${badgeColors[glowColor]}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          {badge}
        </div>
      )}
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-4 flex items-center gap-2">
        <div className="h-0.5 w-12 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        <div className="h-0.5 w-12 bg-gradient-to-r from-cyan-500 via-transparent to-transparent" />
      </div>
    </div>
  );
};
