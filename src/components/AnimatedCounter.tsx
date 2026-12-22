import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  indianFormat?: boolean;
  durationMs?: number;
}

function formatNumber(n: number, decimals: number, indianFormat: boolean): string {
  if (indianFormat) {
    return n.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return n.toFixed(decimals);
}

/**
 * Viewport-triggered smooth numerical counter honoring prefers-reduced-motion.
 */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  indianFormat = false,
  durationMs = 1100,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<string>(() =>
    formatNumber(prefersReduced ? value : 0, decimals, indianFormat),
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(formatNumber(value, decimals, indianFormat));
      return;
    }

    if (!isInView) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out for calm deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(formatNumber(current, decimals, indianFormat));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(formatNumber(value, decimals, indianFormat));
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, decimals, indianFormat, durationMs, prefersReduced]);

  return (
    <span ref={ref} className="font-editorial-mono tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
