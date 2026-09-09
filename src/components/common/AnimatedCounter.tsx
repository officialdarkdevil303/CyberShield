import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  duration?: number;     // ms
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  trigger?: boolean;     // set to true to start counting
}

/**
 * AnimatedCounter — counts from 0 to target when triggered
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  duration = 1800,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
  trigger = true,
}) => {
  const [current, setCurrent] = useState(0);
  const startTime = useRef<number | null>(null);
  const frameRef  = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) return;

    const start = performance.now();
    startTime.current = start;

    const ease = (t: number) => t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2; // cubic ease in-out

    const animate = (now: number) => {
      const elapsed = now - (startTime.current ?? now);
      const progress = Math.min(elapsed / duration, 1);
      const value = ease(progress) * target;
      setCurrent(value);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, trigger]);

  const display = current.toFixed(decimals);

  return (
    <span className={className}>
      {prefix}{display}{suffix}
    </span>
  );
};
