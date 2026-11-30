'use client';

import { cn } from '@krinly/ui/lib/utils';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

/**
 * Renders fixed-size product artwork scaled to its container's width. The container's aspect
 * ratio is fixed up front so nothing shifts when the measurement arrives. `zoom` > 1 crops in
 * on the top-left of the artwork instead of showing all of it.
 */
export function Scaled({
  width,
  height,
  aspect,
  zoom = 1,
  className,
  style,
  children,
}: {
  width: number;
  height: number;
  aspect?: string;
  zoom?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState(360);
  // Same approach as @krinly/ui's useElementWidth (not exported from the package).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setMeasured(entry.contentRect.width);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, []);
  const scale = (measured * zoom) / width;
  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio: aspect ?? `${width} / ${height}`, ...style }}
    >
      <div
        style={{ width, height, transform: `scale(${scale.toFixed(4)})`, transformOrigin: '0 0' }}
      >
        {children}
      </div>
    </div>
  );
}
