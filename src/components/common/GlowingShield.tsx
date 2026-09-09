import React, { useRef, useState, useEffect } from 'react';

interface GlowingShieldProps {
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'cta';
  className?: string;
  pulse?: boolean;
  interactive?: boolean;
  statusText?: string;
}

export const GlowingShield: React.FC<GlowingShieldProps> = ({
  size = 'hero',
  className = '',
  pulse = true,
  interactive = true,
  statusText = 'DEFENSE ACTIVE: 100%'
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [lightOffset, setLightOffset] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance from mouse to shield center
      const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

      // Clamp tilt to max 6 degrees for smooth realistic 3D feel
      const tiltY = Math.max(-6, Math.min(6, deltaX * 6));
      const tiltX = Math.max(-6, Math.min(6, -deltaY * 6));

      setTilt({ x: tiltX, y: tiltY });
      setLightOffset({
        x: Math.max(15, Math.min(85, 50 + deltaX * 35)),
        y: Math.max(15, Math.min(85, 50 + deltaY * 35)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
    hero: 'w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96',
    cta: 'w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px]',
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
        setLightOffset({ x: 50, y: 50 });
      }}
      className={`relative flex items-center justify-center preserve-3d perspective-1000 ${sizeClasses[size]} ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
        willChange: 'transform',
      }}
    >
      {/* 1. Orbiting Cyber Particles Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <span className="absolute top-2 left-1/4 w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#38bdf8] animate-ping" style={{ animationDuration: '3.5s' }} />
        <span className="absolute bottom-6 right-1/4 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8] animate-pulse" style={{ animationDuration: '2.8s' }} />
        <span className="absolute top-1/2 -left-2 w-1 h-1 rounded-full bg-blue-400 shadow-[0_0_6px_#60a5fa] animate-ping" style={{ animationDuration: '4.2s' }} />
        <span className="absolute top-1/3 -right-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" style={{ animationDuration: '3.2s' }} />
      </div>

      {/* 2. Outer Rotating Cyber Orbit */}
      <div
        className="absolute inset-0 rounded-full border border-blue-500/20 animate-spin"
        style={{ animationDuration: '28s' }}
      >
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
      </div>

      {/* 3. Middle Counter-Rotating Dashed Orbit */}
      <div
        className="absolute inset-4 rounded-full border border-dashed border-blue-400/25 animate-spin"
        style={{ animationDuration: '20s', animationDirection: 'reverse' }}
      >
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
      </div>

      {/* 4. Ambient Volumetric Radial Glow Halo */}
      <div
        className="absolute inset-6 rounded-full bg-gradient-to-br from-blue-500/20 via-blue-600/15 to-indigo-600/20 blur-2xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0.7,
          transform: `translate3d(${(lightOffset.x - 50) * 0.2}px, ${(lightOffset.y - 50) * 0.2}px, 0)`,
        }}
      />

      {/* 5. 3D Floating Holographic Shield Geometry */}
      <div
        className={`relative z-10 w-3/4 h-3/4 flex items-center justify-center cyber-floating ${
          pulse ? 'animate-pulse-glow' : ''
        }`}
      >
        {/* Dynamic Specular Point Light Glare on Shield Glass */}
        <div
          className="absolute inset-0 pointer-events-none rounded-[35%] opacity-40 z-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 180px at ${lightOffset.x}% ${lightOffset.y}%, rgba(255,255,255,0.7), transparent 70%)`,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Subtle Horizontal Scanning Line */}
        <div className="absolute inset-x-4 top-0 h-1 bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-25 animate-scanline pointer-events-none z-30" />

        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-[0_0_20px_rgba(14,165,233,0.45)] filter"
          fill="none"
        >
          <defs>
            {/* Outer Edge Gradient */}
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.95" />
            </linearGradient>

            {/* Glass Surface Gradient */}
            <linearGradient id="innerShieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#13233f" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#0e172a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#080d1a" stopOpacity="0.98" />
            </linearGradient>

            {/* Specular Highlight Sheen */}
            <linearGradient id="shieldGlassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Layer 1: Outer Glass Shield Body */}
          <path
            d="M50 5 L88 20 L88 62 C88 88 50 114 50 114 C50 114 12 88 12 62 L12 20 Z"
            fill="url(#innerShieldGrad)"
            stroke="url(#shieldGrad)"
            strokeWidth="2.4"
          />

          {/* Layer 2: Glass Specular Top Facet */}
          <path
            d="M50 8 L85 22 L85 58 C70 45 30 45 15 58 L15 22 Z"
            fill="url(#shieldGlassReflection)"
            opacity="0.6"
          />

          {/* Layer 3: Inner Geometric Shield Lattice Accent */}
          <path
            d="M50 15 L78 27 L78 60 C78 80 50 102 50 102 C50 102 22 80 22 60 L22 27 Z"
            fill="none"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="1.2"
            strokeDasharray="3, 3"
          />

          {/* Layer 4: Center Core Circuitry / Key Geometry */}
          <path
            d="M50 34 L62 46 L50 58 L38 46 Z"
            fill="rgba(56, 189, 248, 0.15)"
            stroke="#38bdf8"
            strokeWidth="1.6"
          />
          <circle cx="50" cy="46" r="3.5" fill="#38bdf8" />
          
          {/* Circuit Lines Radiating to Security Nodes (with subtle animated pulse) */}
          <path d="M50 58 L50 82" stroke="#38bdf8" strokeWidth="1.8" className="animate-circuit-pulse" />
          <circle cx="50" cy="82" r="2.5" fill="#60a5fa" />
          
          <path d="M38 46 L26 46 L26 66" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="1.3" className="animate-circuit-pulse" />
          <circle cx="26" cy="66" r="2" fill="#818cf8" />

          <path d="M62 46 L74 46 L74 66" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="1.3" className="animate-circuit-pulse" />
          <circle cx="74" cy="66" r="2" fill="#818cf8" />

          {/* Data Pulse Resonance Core */}
          <circle
            cx="50"
            cy="46"
            r="7"
            stroke="#38bdf8"
            strokeWidth="1"
            opacity="0.5"
            className="animate-ping"
            style={{ transformOrigin: '50px 46px' }}
          />

          {/* Circuit Grid Ticks */}
          <line x1="50" y1="18" x2="50" y2="28" stroke="rgba(56, 189, 248, 0.5)" strokeWidth="1" />
          <line x1="32" y1="30" x2="38" y2="34" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
          <line x1="68" y1="30" x2="62" y2="34" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
        </svg>
      </div>

      {/* 6. Floating Status HUD Badge */}
      {statusText && (
        <div className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap bg-slate-900/95 border border-blue-400/40 px-3.5 py-1.5 rounded-full shadow-[0_4px_20px_rgba(14,165,233,0.25)] backdrop-blur-md flex items-center gap-2 transition-transform group-hover:scale-105">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-blue-300">
            {statusText}
          </span>
        </div>
      )}
    </div>
  );
};
