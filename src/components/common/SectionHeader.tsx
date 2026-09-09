import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  badgeVariant?: 'blue' | 'green' | 'amber' | 'red' | 'default';
  glowColor?: string; // Kept for backwards compatibility
  theme?: 'dark' | 'light';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
  badgeVariant = 'blue',
  theme = 'dark',
}) => {
  const isLight = theme === 'light';

  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const badgeStyles = isLight
    ? {
        blue: 'bg-blue-600/10 text-blue-700 border-blue-600/30',
        green: 'bg-emerald-600/10 text-emerald-700 border-emerald-600/30',
        amber: 'bg-amber-600/10 text-amber-800 border-amber-600/30',
        red: 'bg-rose-600/10 text-rose-700 border-rose-600/30',
        default: 'bg-black/5 text-[#555550] border-black/15',
      }
    : {
        blue: 'bg-sec-blue/10 text-sec-blue border-sec-blue/25',
        green: 'bg-sec-green/10 text-sec-green border-sec-green/25',
        amber: 'bg-sec-amber/10 text-sec-amber border-sec-amber/25',
        red: 'bg-sec-red/10 text-sec-red border-sec-red/25',
        default: 'bg-cyber-surface text-cyber-muted border-cyber-border',
      };

  return (
    <div className={`flex flex-col ${alignmentClasses[align]} mb-8 sm:mb-12 ${className}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border text-[11px] font-mono font-bold uppercase tracking-wider mb-3 ${badgeStyles[badgeVariant] || badgeStyles.blue}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {badge}
        </div>
      )}
      
      <h2 className={`text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-snug ${isLight ? 'text-[#0C0C0C]' : 'text-cyber-light'}`}>
        {title}
      </h2>
      
      {subtitle && (
        <p className={`mt-2.5 text-sm sm:text-base max-w-2xl font-normal leading-relaxed ${isLight ? 'text-[#555550]' : 'text-cyber-muted'}`}>
          {subtitle}
        </p>
      )}

      <div className="mt-4 flex items-center gap-2 opacity-40">
        <div className={`h-px w-8 ${isLight ? 'bg-black/20' : 'bg-cyber-border'}`} />
        <div className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-[#FF5500]' : 'bg-sec-blue'}`} />
        <div className={`h-px w-8 ${isLight ? 'bg-black/20' : 'bg-cyber-border'}`} />
      </div>
    </div>
  );
};

