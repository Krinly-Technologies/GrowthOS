import type { Step } from '@/components/product/journey';

/**
 * The cinematic tour's score. Progress `v` runs 0→1 across the pinned section.
 *   Scene 01 Arrival      0.00
 *   Scene 02 Enter        0.00 – 0.20
 *   Scene 03 Connected    0.20 – 0.46
 *   Scene 04 Outcome      0.46 – 1.00
 * Everything here is pure, so any scroll position maps to exactly one state.
 */

/** Height of the pinned section. Scroll distance is this minus one viewport. */
export const TOUR_VH = 680;

/** Where in-page links land inside the tour (as progress). */
export const MARKERS = { product: 0.175, 'how-it-works': 0.515 } as const;

export function markerTop(progress: number): string {
  return `${((TOUR_VH - 100) * progress).toFixed(2)}vh`;
}

const STEP_AT: readonly [number, Step][] = [
  [0.925, 7],
  [0.875, 6],
  [0.795, 5],
  [0.705, 4],
  [0.635, 3],
  [0.6, 2],
  [0.515, 1],
];

export function stepAt(v: number): Step {
  for (const [at, step] of STEP_AT) if (v >= at) return step;
  return 0;
}

export function sceneAt(v: number): number {
  if (v < 0.06) return 0;
  if (v < 0.215) return 1;
  if (v < 0.46) return 2;
  return 3;
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Which panel the camera is looking at during Scene 04 (fractional while travelling).
const FOCUS: readonly [number, number][] = [
  [0.5, 0],
  [0.56, 0],
  [0.59, 1],
  [0.665, 1],
  [0.695, 2],
  [0.755, 2],
  [0.785, 3],
  [0.835, 3],
  [0.865, 4],
];

export function focusAt(v: number): number {
  const first = FOCUS[0];
  const last = FOCUS[FOCUS.length - 1];
  if (!first || !last) return 0;
  if (v <= first[0]) return first[1];
  if (v >= last[0]) return last[1];
  for (let i = 1; i < FOCUS.length; i++) {
    const a = FOCUS[i - 1];
    const b = FOCUS[i];
    if (a && b && v <= b[0]) return lerp(a[1], b[1], smooth((v - a[0]) / (b[0] - a[0])));
  }
  return last[1];
}

/** 0 = Scene 03 overview, 1 = Scene 04 close-up. */
export function closeUpAt(v: number): number {
  return smooth(clamp01((v - 0.455) / 0.055));
}
