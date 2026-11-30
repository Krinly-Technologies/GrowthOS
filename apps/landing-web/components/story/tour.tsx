'use client';

import { cn } from '@krinly/ui/lib/utils';
import {
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  AppWindow,
  FloatAssist,
  FloatVerified,
  WINDOW_H,
  WINDOW_W,
} from '@/components/product/app-window';
import { CAPABILITIES, DISCLAIMER, STAGES, type Step, stageOf } from '@/components/product/journey';
import { PANELS } from '@/components/product/panels';
import { DemoLink } from '@/components/site/cta';
import { TourLink } from '@/components/site/tour-link';
import { CONNECTED, ENTER, HERO, OUTCOME } from './copy';
import { closeUpAt, focusAt, lerp, MARKERS, markerTop, sceneAt, stepAt, TOUR_VH } from './timeline';

/*
 * Scenes 01–04 as one pinned, scroll-linked sequence. Native scrolling is never intercepted:
 * Motion reads scroll progress, a light spring smooths wheel steps, and every visual is a pure
 * function of that progress. Only transform and opacity are animated.
 */

type P = MotionValue<number>;

// World geometry for Scenes 03–04: five panels climbing a growth curve.
const PW = 540;
const PH = 570;
const PITCH = 640;
const LIFT = [0, 26, 64, 116, 180] as const;
const BASE = 180;
const NODE_GAP = 54;
const WORLD_W = 4 * PITCH + PW;
const WORLD_H = BASE + PH + NODE_GAP + 130;
const panelX = (i: number) => i * PITCH;
const panelY = (i: number) => BASE - (LIFT[i] ?? 0);
const NODES = LIFT.map((_, i) => ({ x: panelX(i) + PW / 2, y: panelY(i) + PH + NODE_GAP }));

function curvePath(points: readonly { x: number; y: number }[]) {
  // Catmull-Rom through the nodes, with a lead-in and lead-out, as cubic Béziers.
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last) return '';
  const pts = [
    { x: first.x - 420, y: first.y + 34 },
    ...points,
    { x: last.x + 520, y: last.y - 110 },
  ];
  let d = `M${pts[0]?.x ?? 0} ${pts[0]?.y ?? 0}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    if (!p0 || !p1 || !p2 || !p3) continue;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}
const CURVE = curvePath(NODES);
const CURVE_START = (NODES[0]?.x ?? 0) - 420;
const CURVE_END = (NODES[4]?.x ?? 0) + 520;

function cameraAt(v: number, w: number, h: number): string {
  const overS = Math.min((w * 0.84) / WORLD_W, (h * 0.5) / WORLD_H);
  const f = focusAt(v);
  const lo = Math.floor(f);
  const hi = Math.min(4, lo + 1);
  const fy = lerp(panelY(lo), panelY(hi), f - lo) + PH / 2;
  const closeS = Math.min(1.05, (h - 180) / PH);
  const closeX = Math.max(
    w * 0.44 + (PW * closeS) / 2 + 28,
    Math.min(w * 0.66, w - 64 - (PW * closeS) / 2),
  );
  const t = closeUpAt(v);
  const s = lerp(overS, closeS, t);
  const cx = lerp(WORLD_W / 2, f * PITCH + PW / 2, t);
  const cy = lerp(WORLD_H / 2 - 30, fy, t);
  const sx = lerp(w / 2, closeX, t);
  const sy = lerp(h * 0.58, h * 0.55, t);
  return `translate3d(${(sx - cx * s).toFixed(2)}px, ${(sy - cy * s).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
}

interface Phase {
  step: Step;
  scene: number;
  /** Panel in focus during Scene 04, or -1. */
  focus: number;
}

export function ProductTour() {
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 36,
    mass: 0.35,
    restDelta: 0.00005,
  });
  const vw = useMotionValue(1440);
  const vh = useMotionValue(900);
  const [fit, setFit] = useState(0.9);
  const [phase, setPhase] = useState<Phase>({ step: 0, scene: 0, focus: -1 });

  useEffect(() => {
    const onResize = () => {
      vw.set(window.innerWidth);
      vh.set(window.innerHeight);
      setFit(
        Math.min((window.innerWidth * 0.82) / WINDOW_W, (window.innerHeight * 0.84) / WINDOW_H),
      );
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [vw, vh]);

  useMotionValueEvent(p, 'change', (v) => {
    const next: Phase = {
      step: stepAt(v),
      scene: sceneAt(v),
      focus: v >= 0.47 ? Math.round(focusAt(v)) : -1,
    };
    setPhase((prev) =>
      prev.step === next.step && prev.scene === next.scene && prev.focus === next.focus
        ? prev
        : next,
    );
  });

  return (
    <section
      ref={root}
      aria-labelledby="tour-title"
      className="tour relative"
      style={{ height: `${TOUR_VH}vh` }}
    >
      <a
        href="#editorial"
        className="sr-only z-50 rounded-full bg-mint px-4 py-2 text-[14px] font-semibold text-midnight focus:not-sr-only focus:absolute focus:top-24 focus:left-[6vw]"
      >
        Skip the product tour
      </a>
      <span
        id="product-tour"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: markerTop(MARKERS.product) }}
      />
      <span
        id="how-it-works-tour"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: markerTop(MARKERS['how-it-works']) }}
      />

      <div className="sticky top-0 h-svh overflow-hidden bg-night">
        <Atmosphere p={p} />
        <ProductLayer p={p} fit={fit} />
        <World p={p} vw={vw} vh={vh} phase={phase} />
        <Scrim p={p} />
        <HeroCopy p={p} />
        <SceneTitle
          p={p}
          range={[0.07, 0.12, 0.19, 0.222]}
          title={ENTER.title}
          body={ENTER.lines}
          index="02"
        />
        <SceneTitle
          p={p}
          range={[0.235, 0.28, 0.435, 0.462]}
          title={CONNECTED.title}
          body={CONNECTED.lines}
          index="03"
        />
        <JourneyCopy p={p} phase={phase} />
        <Rail scene={phase.scene} />
        <Footnote p={p} />
        <ScrollCue p={p} />
      </div>
    </section>
  );
}

/* ── Environment ─────────────────────────────────────────────────────────── */

function Atmosphere({ p }: { p: P }) {
  const x = useTransform(p, [0, 0.17, 0.3, 0.6, 1], ['14vw', '0vw', '0vw', '10vw', '16vw']);
  const y = useTransform(p, [0, 0.17, 0.46, 1], ['-4vh', '6vh', '4vh', '0vh']);
  const opacity = useTransform(p, [0, 0.17, 0.3, 0.46], [1, 0.9, 0.55, 0.75]);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Key light: a soft navy wash that follows the product, never a glow. */}
      <motion.div
        className="absolute top-[-30vh] left-[-20vw] h-[160vh] w-[140vw]"
        style={{
          x,
          y,
          opacity,
          background:
            'radial-gradient(36% 38% at 50% 50%, rgb(43 58 82 / 0.62), rgb(17 28 45 / 0.28) 50%, transparent 76%)',
        }}
      />
      {/* Floor bounce: the faintest mint, as if light were hitting a surface beneath the product. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[45vh]"
        style={{
          background:
            'radial-gradient(42% 60% at 62% 100%, rgb(168 230 191 / 0.06), transparent 70%)',
        }}
      />
      <div className="site-grain absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgb(9 14 21 / 0.55), transparent 22%, transparent 72%, rgb(9 14 21 / 0.92))',
        }}
      />
    </div>
  );
}

/* ── Scene 01–02: the product object ─────────────────────────────────────── */

function ProductLayer({ p, fit }: { p: P; fit: number }) {
  const x = useTransform(p, [0, 0.17], ['21vw', '0vw']);
  const y = useTransform(p, [0, 0.17, 0.2, 0.3], ['10vh', '14.5vh', '14.5vh', '2vh']);
  const rotateY = useTransform(p, [0, 0.17], [-27, 0]);
  const rotateX = useTransform(p, [0, 0.17], [11, 0]);
  const rotateZ = useTransform(p, [0, 0.17], [1.5, 0]);
  const scale = useTransform(p, [0, 0.17, 0.205, 0.3], [0.84, 1, 1, 0.52]);
  const opacity = useTransform(p, [0.215, 0.3], [1, 0]);
  const glare = useTransform(p, [0, 0.17], [1, 0.25]);
  const shade = useTransform(p, [0, 0.13], [1, 0]);
  const floatOpacity = useTransform(p, [0, 0.065], [1, 0]);
  const floatZ = useTransform(p, [0, 0.08], [110, 520]);
  const floatZ2 = useTransform(p, [0, 0.08], [70, 380]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <div
        className="enter-emerge absolute top-1/2 left-1/2"
        style={{ ['--d' as string]: '450ms' }}
      >
        <motion.div
          style={{
            x,
            y,
            rotateX,
            rotateY,
            rotateZ,
            scale,
            opacity,
            transformPerspective: 1900,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            style={{
              width: WINDOW_W,
              height: WINDOW_H,
              marginLeft: -WINDOW_W / 2,
              marginTop: -WINDOW_H / 2,
              transform: `scale(${fit.toFixed(4)})`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="absolute inset-0 rounded-[20px]"
              style={{
                boxShadow:
                  '0 90px 160px -60px rgb(0 0 0 / 0.95), 0 40px 70px -40px rgb(0 0 0 / 0.8), 0 0 0 1px rgb(238 242 247 / 0.08)',
              }}
            />
            <AppWindow />
            {/* Studio light across the glass, strongest while the product is angled. */}
            <motion.div
              className="absolute inset-0 rounded-[20px]"
              style={{
                opacity: glare,
                background:
                  'linear-gradient(112deg, rgb(255 255 255 / 0.16) 0%, rgb(255 255 255 / 0.04) 26%, transparent 42%), linear-gradient(to bottom, transparent 55%, rgb(9 14 21 / 0.35))',
              }}
            />
            {/* The far edge falls into shadow so the headline can sit over it. */}
            <motion.div
              className="absolute inset-0 rounded-[20px]"
              style={{
                opacity: shade,
                background:
                  'linear-gradient(90deg, rgb(9 14 21 / 0.92) 0%, rgb(9 14 21 / 0.55) 24%, transparent 52%)',
              }}
            />
            {/* Emerging from darkness on arrival. */}
            <div
              className="enter-veil absolute inset-0 rounded-[20px] bg-night"
              style={{ ['--d' as string]: '500ms' }}
            />

            <motion.div
              className="absolute bottom-[90px] left-[150px]"
              style={{ opacity: floatOpacity, z: floatZ2 }}
            >
              <FloatAssist />
            </motion.div>
            <motion.div
              className="absolute top-[455px] left-[700px]"
              style={{ opacity: floatOpacity, z: floatZ }}
            >
              <FloatVerified />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Scene 03–04: the connected world ────────────────────────────────────── */

function World({ p, vw, vh, phase }: { p: P; vw: P; vh: P; phase: Phase }) {
  const transform = useTransform([p, vw, vh], (values: number[]) =>
    cameraAt(values[0] ?? 0, values[1] ?? 1440, values[2] ?? 900),
  );
  const visible = useTransform(p, (v) => (v < 0.2 ? 'hidden' : 'visible'));
  const drawn = useTransform(p, [0.27, 0.42], [CURVE_START, CURVE_END]);
  const labels = useTransform(p, [0.3, 0.36, 0.455, 0.485], [0, 1, 1, 0]);
  const stage = stageOf(phase.step);
  const progressTo = stage >= 0 ? (NODES[STAGES[stage]?.panel ?? 0]?.x ?? 0) : CURVE_START;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5]"
      style={{ visibility: visible }}
    >
      <motion.div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: WORLD_W, height: WORLD_H, transform }}
      >
        <svg
          className="absolute top-0 left-0 overflow-visible"
          width={WORLD_W}
          height={WORLD_H}
          viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
        >
          <defs>
            <clipPath id="tour-drawn">
              <motion.rect
                x={CURVE_START}
                y={-400}
                height={WORLD_H + 800}
                style={{ width: useTransform(drawn, (d) => Math.max(0, d - CURVE_START)) }}
              />
            </clipPath>
            <clipPath id="tour-progress">
              <motion.rect
                x={CURVE_START}
                y={-400}
                height={WORLD_H + 800}
                initial={false}
                animate={{ width: Math.max(0, progressTo - CURVE_START) }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </clipPath>
          </defs>
          <g clipPath="url(#tour-drawn)">
            <path
              d={CURVE}
              fill="none"
              stroke="rgb(238 242 247 / 0.24)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g clipPath="url(#tour-progress)">
            <path
              d={CURVE}
              fill="none"
              stroke="var(--site-mint)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          {NODES.map((n, i) => (
            <Node
              key={i}
              p={p}
              x={n.x}
              y={n.y}
              reached={stage >= 0 && (STAGES[stage]?.panel ?? -1) >= i}
              current={phase.focus === i}
            />
          ))}
        </svg>

        {PANELS.map((Panel, i) => (
          <PanelSlot
            key={i}
            p={p}
            i={i}
            dim={
              phase.focus < 0 || phase.focus === i ? 'none' : i < phase.focus ? 'behind' : 'ahead'
            }
          >
            <Panel step={phase.step} />
          </PanelSlot>
        ))}

        {CAPABILITIES.map((c, i) => (
          <motion.div
            key={c.index}
            className="absolute -translate-x-1/2 text-center whitespace-nowrap"
            style={{ left: NODES[i]?.x, top: (NODES[i]?.y ?? 0) + 34, opacity: labels }}
          >
            <p className="font-sans text-[26px] font-semibold tracking-[0.18em] text-mint">
              {c.index}
            </p>
            <p className="type-headline mt-2 text-[58px] text-snow">{c.verb}</p>
            <p className="mt-2 text-[26px] text-fog">{c.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function Node({
  p,
  x,
  y,
  reached,
  current,
}: {
  p: P;
  x: number;
  y: number;
  reached: boolean;
  current: boolean;
}) {
  const at = (x - CURVE_START) / (CURVE_END - CURVE_START);
  const shown = useTransform(p, [0.27 + at * 0.15 - 0.004, 0.27 + at * 0.15 + 0.01], [0, 1]);
  return (
    <motion.g style={{ opacity: shown }}>
      {current ? (
        <circle
          cx={x}
          cy={y}
          r="9"
          fill="var(--site-mint)"
          className="pulse-ring"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ) : null}
      <circle
        cx={x}
        cy={y}
        r="9"
        fill={reached ? 'var(--site-mint)' : 'var(--site-night)'}
        stroke={reached ? 'var(--site-mint)' : 'rgb(238 242 247 / 0.5)'}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        className="transition-[fill,stroke] duration-500"
      />
    </motion.g>
  );
}

function PanelSlot({
  p,
  i,
  dim,
  children,
}: {
  p: P;
  i: number;
  dim: 'none' | 'behind' | 'ahead';
  children: ReactNode;
}) {
  const start = 0.215 + i * 0.016;
  const opacity = useTransform(p, [start, start + 0.06], [0, 1]);
  const y = useTransform(p, [start, start + 0.08], [140, 0]);
  const rotateX = useTransform(p, [start, start + 0.08], [58, 0]);
  // In the overview the panels fan gently towards the centre, like a curved display; they
  // flatten as the camera moves in.
  const fan = (2 - i) * 9;
  const rotateY = useTransform(p, [start, start + 0.08, 0.45, 0.5], [fan * 1.6, fan, fan, 0]);
  return (
    <div
      className={cn(
        'absolute transition-opacity duration-700 ease-site',
        dim === 'none' ? 'opacity-100' : dim === 'ahead' ? 'opacity-[0.12]' : 'opacity-0',
      )}
      style={{ left: panelX(i), top: panelY(i), width: PW, height: PH }}
    >
      <motion.div
        className="h-full w-full"
        style={{
          opacity,
          y,
          rotateX,
          rotateY,
          transformPerspective: 1600,
          transformOrigin: '50% 100%',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function Scrim({ p }: { p: P }) {
  const opacity = useTransform(p, [0.455, 0.5], [0, 1]);
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[44vw]"
      style={{
        opacity,
        background:
          'linear-gradient(90deg, var(--site-night) 0%, var(--site-night) 66%, rgb(9 14 21 / 0.6) 86%, transparent 100%)',
      }}
    />
  );
}

/* ── Typography layers ───────────────────────────────────────────────────── */

/** A line that enters and/or exits through a mask. `range` = [inStart, inEnd, outStart, outEnd];
 *  pass only [outStart, outEnd] for a line that is already in place at the top of the page. */
function MaskedLine({
  p,
  range,
  children,
  enterDelay,
}: {
  p: P;
  range: readonly [number, number] | readonly [number, number, number, number];
  children: ReactNode;
  enterDelay?: string;
}) {
  const y = useTransform(
    p,
    [...range],
    range.length === 2 ? ['0%', '-112%'] : ['112%', '0%', '0%', '-112%'],
  );
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <motion.span className="block" style={{ y }}>
        <span
          className={cn('block', enterDelay && 'enter-rise')}
          style={enterDelay ? { ['--d' as string]: enterDelay } : undefined}
        >
          {children}
        </span>
      </motion.span>
    </span>
  );
}

function HeroCopy({ p }: { p: P }) {
  const fade = useTransform(p, [0, 0.045], [1, 0]);
  const lift = useTransform(p, [0, 0.05], [0, -36]);
  const visibility = useTransform(p, (v) => (v > 0.05 ? 'hidden' : 'visible'));
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-center px-[6vw] pt-[7vh]">
      <motion.p
        className="type-eyebrow enter-fade-up text-mint"
        style={{ opacity: fade, ['--d' as string]: '150ms' }}
      >
        {HERO.eyebrow}
      </motion.p>
      <h1
        id="tour-title"
        className="type-display mt-6 text-[clamp(4.75rem,8.4vw,10.5rem)] text-snow"
      >
        {HERO.lines.map((line, i) => (
          <MaskedLine
            key={line}
            p={p}
            range={[0.008 + i * 0.008, 0.05 + i * 0.008]}
            enterDelay={`${220 + i * 110}ms`}
          >
            {line}
          </MaskedLine>
        ))}
      </h1>
      <motion.div style={{ opacity: fade, y: lift, visibility }}>
        <p
          className="type-lede enter-fade-up mt-8 max-w-[30ch] text-fog"
          style={{ ['--d' as string]: '560ms' }}
        >
          {HERO.body}
        </p>
        <div
          className="enter-fade-up pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
          style={{ ['--d' as string]: '700ms' }}
        >
          <DemoLink size="lg">{HERO.primary}</DemoLink>
          <TourLink
            section="explore"
            className="inline-flex h-14 items-center gap-2 rounded-full px-6 text-[16px] font-semibold text-snow shadow-[inset_0_0_0_1px_rgb(238_242_247/0.2)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_rgb(238_242_247/0.55)]"
          >
            {HERO.secondary}
          </TourLink>
        </div>
      </motion.div>
    </div>
  );
}

function SceneTitle({
  p,
  range,
  title,
  body,
  index,
}: {
  p: P;
  range: readonly [number, number, number, number];
  title: string;
  body: readonly string[];
  index: string;
}) {
  const [a, b, c, d] = range;
  const opacity = useTransform(p, [a + 0.015, b + 0.01, c, d], [0, 1, 1, 0]);
  return (
    <div className="pointer-events-none absolute inset-x-[6vw] top-[8vh] z-30 flex items-end justify-between gap-10">
      <h2 className="type-headline text-[clamp(3rem,5.4vw,6.25rem)] text-snow">
        <motion.span className="type-eyebrow mb-5 block text-mint" style={{ opacity }}>
          {index}
        </motion.span>
        <MaskedLine p={p} range={range}>
          {title}
        </MaskedLine>
      </h2>
      <motion.p className="type-lede pb-2 text-right text-fog" style={{ opacity }}>
        {body.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </motion.p>
    </div>
  );
}

function JourneyCopy({ p, phase }: { p: P; phase: Phase }) {
  const opacity = useTransform(p, [0.47, 0.5], [0, 1]);
  const active = Math.max(0, stageOf(phase.step));
  return (
    <motion.div
      className="pointer-events-none absolute inset-y-0 left-[6vw] z-30 flex w-[min(34vw,470px)] flex-col justify-center pt-[4vh]"
      style={{ opacity }}
    >
      <p className="type-eyebrow text-mint">04</p>
      <h2 className="type-headline mt-5 text-[clamp(2.75rem,4.3vw,4.75rem)] text-snow">
        {OUTCOME.lines.map((line, i) => (
          <MaskedLine key={line} p={p} range={[0.465 + i * 0.008, 0.505 + i * 0.008, 2, 3]}>
            {line}
          </MaskedLine>
        ))}
      </h2>
      <ol className="mt-[5vh] grid">
        {STAGES.map((s, i) => {
          const isActive = phase.step > 0 && i === active;
          const done = phase.step > 0 && i < active;
          return (
            <li
              key={s.index}
              aria-current={isActive ? 'step' : undefined}
              className={cn(
                'grid grid-cols-[2.75rem_1fr] border-t border-hair py-3.5 transition-opacity duration-500',
                isActive ? 'opacity-100' : done ? 'opacity-55' : 'opacity-35',
              )}
            >
              <span
                className={cn(
                  'tnum pt-1 text-[12px] font-semibold tracking-[0.12em]',
                  isActive || done ? 'text-mint' : 'text-fog',
                )}
              >
                {s.index}
              </span>
              <div>
                <p className="text-[12px] font-semibold tracking-[0.14em] text-fog uppercase">
                  {s.name}
                </p>
                <p className="mt-1 font-display text-[clamp(1.25rem,1.6vw,1.6rem)] font-semibold tracking-[-0.02em] text-snow">
                  {s.title}
                </p>
                <div
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-700 ease-site',
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <p className="min-h-0 overflow-hidden text-[15px] leading-relaxed text-fog">
                    <span className="block pt-2">{s.body}</span>
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </motion.div>
  );
}

/* ── Orientation ─────────────────────────────────────────────────────────── */

function Rail({ scene }: { scene: number }) {
  return (
    <ol
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-[1.6vw] z-30 grid -translate-y-1/2 justify-items-end gap-3.5"
    >
      {[0, 1, 2, 3].map((i) => (
        <li
          key={i}
          className={cn(
            'block h-px transition-all duration-500 ease-site',
            i === scene ? 'w-7 bg-mint' : 'w-3.5 bg-mist',
          )}
        />
      ))}
    </ol>
  );
}

function Footnote({ p }: { p: P }) {
  const opacity = useTransform(p, [0.25, 0.3], [0, 1]);
  return (
    <motion.p
      className="pointer-events-none absolute bottom-[3vh] left-[6vw] z-30 max-w-[68ch] text-[12px] leading-snug text-fog"
      style={{ opacity }}
    >
      {DISCLAIMER}
    </motion.p>
  );
}

function ScrollCue({ p }: { p: P }) {
  const opacity = useTransform(p, [0, 0.02], [1, 0]);
  return (
    <motion.div
      aria-hidden="true"
      className="enter-fade pointer-events-none absolute bottom-[3.5vh] left-[6vw] z-30 flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-mist uppercase"
      style={{ opacity, ['--d' as string]: '1400ms' }}
    >
      <span className="relative block h-9 w-px overflow-hidden bg-hair">
        <span className="scroll-cue-line absolute inset-0 bg-mint" />
      </span>
      Scroll to explore
    </motion.div>
  );
}
