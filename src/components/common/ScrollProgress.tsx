import React, { useState, useEffect } from 'react';

export const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-px z-50 pointer-events-none" style={{ background: 'transparent' }}>
      <div
        className="h-full transition-all duration-75"
        style={{
          width: `${scrollProgress}%`,
          background: 'var(--cs-text-primary)',
          opacity: 0.4,
        }}
        aria-hidden="true"
      />
    </div>
  );
};
