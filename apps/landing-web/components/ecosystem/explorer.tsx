'use client';

import { Icon } from '@krinly/ui/components/icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@krinly/ui/components/tabs';
import { cn } from '@krinly/ui/lib/utils';
import { AnimatePresence, LayoutGroup, motion, MotionConfig, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { DemoLink } from '@/components/site/cta';
import { TourLink } from '@/components/site/tour-link';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';
import { EXPLORER_NOTE, PILLAR_EVENT, PILLARS, type PillarId, pillarById } from './pillars';
import { StageWindow } from './stage-window';
import { STAGES } from './stages';

const STEP_MS = 2800;
const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The GrowthOS Explorer: six pillars, each with a benefit, its capabilities, an authentic interface
 * composition and a short illustrative demonstration. Demonstrations are deterministic step
 * sequences; they autoplay only while visible and when motion is allowed, and every step can be
 * reached directly from the keyboard.
 */
export function Explorer() {
  // Autoplay while the product stage itself is on screen (the section is several screens tall
  // on phones, so the section can never be mostly visible).
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.5 });
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState<PillarId>('acquire');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const pillar = pillarById(active);
  const last = pillar.steps.length - 1;
  // Without motion, show each demonstration finished and let the visitor step through it.
  const shownStep = reduce && playing ? last : step;

  const select = (id: PillarId) => {
    setActive(id);
    setStep(0);
    setPlaying(true);
  };

  // The ecosystem index (and anything else) can open a pillar here.
  useEffect(() => {
    const onPillar = (event: Event) => {
      const id = (event as CustomEvent<PillarId>).detail;
      if (PILLARS.some((p) => p.id === id)) {
        setActive(id);
        setStep(0);
        setPlaying(true);
      }
    };
    window.addEventListener(PILLAR_EVENT, onPillar);
    return () => {
      window.removeEventListener(PILLAR_EVENT, onPillar);
    };
  }, []);

  useEffect(() => {
    if (!playing || reduce || !inView) return;
    const timer = window.setTimeout(
      () => {
        if (step >= last) setPlaying(false);
        else setStep(step + 1);
      },
      step >= last ? STEP_MS * 0.6 : STEP_MS,
    );
    return () => {
      window.clearTimeout(timer);
    };
  }, [playing, reduce, inView, step, last]);

  const Stage = STAGES[active];
  const progress = (shownStep + 1) / pillar.steps.length;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="explore"
        aria-labelledby="explore-title"
        className="editorial-open relative overflow-hidden bg-night text-snow"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute top-[10%] right-[-20vw] h-[90%] w-[80vw] bg-[radial-gradient(40%_40%_at_50%_50%,rgb(43_58_82/0.5),transparent_75%)]" />
          <div className="site-grain absolute inset-0" />
        </div>

        <div className="relative mx-auto max-w-[1680px] px-5 pt-[clamp(5rem,14vh,10rem)] pb-[clamp(5rem,12vh,8rem)] sm:px-[6vw]">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2
              id="explore-title"
              className="type-display text-[clamp(3rem,7.4vw,8.5rem)] lg:col-span-8"
            >
              <span className="type-eyebrow mb-6 block text-mint">06 · Explore</span>
              Explore GrowthOS.
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end lg:pb-3 lg:text-right">
              <p className="type-lede text-fog">Choose a stage of growth. Watch it work.</p>
              <TourLink
                section="how-it-works"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-snow underline decoration-hair underline-offset-4 transition-colors hover:decoration-mint"
              >
                Or follow one customer from start to finish
              </TourLink>
            </div>
          </div>

          <Tabs
            value={active}
            onValueChange={(value) => {
              select(value as PillarId);
            }}
            className="mt-12 sm:mt-16"
          >
            <LayoutGroup id="explorer">
              <TabsList
                aria-label="GrowthOS capabilities"
                className="-mx-5 flex w-auto outline-none focus-visible:outline-none max-w-none snap-x snap-mandatory gap-0 overflow-x-auto rounded-none bg-transparent p-0 px-5 shadow-none! [scrollbar-width:none] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-6"
              >
                {PILLARS.map((p) => {
                  const on = p.id === active;
                  return (
                    <TabsTrigger
                      key={p.id}
                      value={p.id}
                      className={cn(
                        'group/tab relative h-auto min-w-[9.5rem] shrink-0 snap-start rounded-none bg-transparent px-0 pt-0 pr-6 pb-5 text-left font-normal whitespace-normal',
                        'data-[state=active]:bg-transparent data-[state=active]:text-snow',
                        on ? 'text-snow' : 'text-fog hover:text-snow',
                      )}
                    >
                      <span className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em]">
                        <span className={on ? 'text-mint' : 'text-mist group-hover/tab:text-fog'}>
                          {p.index}
                        </span>
                      </span>
                      <span className="type-headline mt-2 block text-[clamp(1.6rem,2.3vw,2.4rem)]">
                        {p.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px bg-hair"
                      />
                      {on ? (
                        <motion.span
                          aria-hidden="true"
                          layoutId="explorer-underline"
                          transition={{ duration: 0.5, ease: EASE }}
                          className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-[rgb(168_230_191/0.25)]"
                        >
                          <motion.span
                            className="block h-full origin-left bg-mint"
                            initial={false}
                            animate={{ scaleX: progress }}
                            transition={{ duration: 0.6, ease: EASE }}
                          />
                        </motion.span>
                      ) : null}
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              <TabsContent
                value={active}
                forceMount
                className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8"
              >
                {/* What it is */}
                <div className="lg:col-span-4 lg:row-start-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.75rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-snow">
                        {pillar.benefit}
                      </h3>
                      <p className="mt-5 max-w-[40ch] text-[16.5px] leading-relaxed text-fog">
                        {pillar.explanation}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* See it work */}
                <div
                  ref={stageRef}
                  className="min-w-0 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1"
                >
                  {/* Illustrative interface: the benefit and step captions carry the story for
                      assistive technology. */}
                  <div aria-hidden="true">
                    <StageWindow pillar={pillar}>
                      <div className="relative @[780px]:h-[520px]">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.div
                            key={active}
                            className="h-full"
                            initial={{ opacity: 0, y: 26, scale: 0.985 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -18, scale: 0.99 }}
                            transition={{ duration: 0.55, ease: EASE }}
                          >
                            <Stage step={shownStep} />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </StageWindow>
                  </div>

                  <div className="mt-6 flex items-start gap-4">
                    {reduce ? null : (
                      <button
                        type="button"
                        onClick={() => {
                          if (shownStep >= last && !playing) {
                            setStep(0);
                            setPlaying(true);
                          } else if (playing) {
                            setPlaying(false);
                          } else {
                            setPlaying(true);
                          }
                        }}
                        aria-label={
                          playing
                            ? 'Pause demonstration'
                            : shownStep >= last
                              ? 'Replay demonstration'
                              : 'Play demonstration'
                        }
                        className="grid size-11 shrink-0 place-items-center rounded-full text-snow shadow-[inset_0_0_0_1px_rgb(238_242_247/0.2)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(168_230_191/0.6)]"
                      >
                        {playing ? (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            aria-hidden="true"
                            fill="currentColor"
                          >
                            <rect x="3" y="2" width="3" height="10" rx="1" />
                            <rect x="8" y="2" width="3" height="10" rx="1" />
                          </svg>
                        ) : shownStep >= last ? (
                          <Icon name="undo" size={16} />
                        ) : (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            aria-hidden="true"
                            fill="currentColor"
                          >
                            <path d="M4 2.5v9l7.5-4.5z" />
                          </svg>
                        )}
                      </button>
                    )}
                    <div className="min-w-0 flex-1">
                      <ol className="flex gap-1.5" aria-label="Demonstration steps">
                        {pillar.steps.map((caption, i) => (
                          <li key={caption} className="flex-1">
                            <button
                              type="button"
                              onClick={() => {
                                setStep(i);
                                setPlaying(false);
                              }}
                              aria-label={`Step ${i + 1} of ${pillar.steps.length}: ${caption}`}
                              aria-current={i === shownStep ? 'step' : undefined}
                              className="group/step block w-full py-3"
                            >
                              <span className="block h-[3px] overflow-hidden rounded-full bg-hair">
                                <span
                                  className={cn(
                                    'block h-full rounded-full transition-all duration-500',
                                    i <= shownStep ? 'w-full bg-mint' : 'w-0 bg-mint',
                                    i !== shownStep && 'group-hover/step:bg-fog',
                                  )}
                                />
                              </span>
                            </button>
                          </li>
                        ))}
                      </ol>
                      <p
                        className="mt-1 flex items-baseline gap-3 text-[15px] text-snow"
                        aria-live={playing ? 'off' : 'polite'}
                      >
                        <span className="tnum shrink-0 text-[12px] font-semibold tracking-[0.12em] text-mint">
                          {shownStep + 1}/{pillar.steps.length}
                        </span>
                        <span>{pillar.steps[shownStep]}</span>
                      </p>
                    </div>
                  </div>
                </div>
                {/* What it includes, and what it connects to */}
                <div className="lg:col-span-4 lg:row-start-2">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <ul className="grid border-t border-hair">
                        {pillar.capabilities.map((c) => (
                          <li
                            key={c}
                            className="flex items-center gap-3 border-b border-hair py-3 text-[15px] text-snow"
                          >
                            <Icon name="check" size={15} className="shrink-0 text-mint" />
                            {c}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <p className="text-[12px] font-semibold tracking-[0.14em] text-fog uppercase">
                          Connected to
                        </p>
                        <ul className="mt-3 grid gap-2">
                          {pillar.connects.map((c) => {
                            const to = pillarById(c.to);
                            return (
                              <li key={c.to}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    select(c.to);
                                  }}
                                  className="group/link flex w-full items-center gap-3 rounded-[14px] p-3 text-left shadow-[inset_0_0_0_1px_rgb(238_242_247/0.1)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_rgb(168_230_191/0.5)]"
                                >
                                  <span className="tnum text-[12px] font-semibold text-mint">
                                    {to.index}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-[14px] font-semibold text-snow">
                                      {to.name}
                                    </span>
                                    <span className="block text-[13px] text-fog">{c.how}</span>
                                  </span>
                                  <Icon
                                    name="arrow-right"
                                    size={16}
                                    className="shrink-0 text-fog transition-transform duration-300 group-hover/link:translate-x-1"
                                  />
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </TabsContent>
            </LayoutGroup>
          </Tabs>

          <div className="mt-16 flex flex-col gap-6 border-t border-hair pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[70ch] text-[13px] leading-relaxed text-fog">{EXPLORER_NOTE}</p>
            <DemoLink className="self-start sm:self-auto">See it with your business</DemoLink>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
