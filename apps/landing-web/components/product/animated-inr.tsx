'use client';

import { formatINR } from '@krinly/ui/lib/format';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect } from 'react';

/**
 * Displays a rupee amount and glides between values when it changes. The value is always the
 * prop — the animation only interpolates the display, so it can never drift or double-count.
 */
export function AnimatedINR({ value, className }: { value: number; className?: string }) {
  const shown = useMotionValue(value);
  const text = useTransform(shown, (v) => formatINR(Math.round(v)));
  useEffect(() => {
    const controls = animate(shown, value, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    return () => {
      controls.stop();
    };
  }, [shown, value]);
  return (
    <>
      <motion.span aria-hidden="true" className={className}>
        {text}
      </motion.span>
      <span className="sr-only">{formatINR(value)}</span>
    </>
  );
}
