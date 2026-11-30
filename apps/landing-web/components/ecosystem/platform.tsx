'use client';

import { Icon } from '@krinly/ui/components/icon';
import { cn } from '@krinly/ui/lib/utils';
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from 'motion/react';
import { useState } from 'react';
import { AppWindow, WINDOW_H, WINDOW_W } from '@/components/product/app-window';
import { Scaled } from '@/components/story/scaled';
import { MODULES, PILLAR_EVENT, PILLARS, type PillarId, pillarById } from './pillars';
import { StageWindow } from './stage-window';
import { STAGES } from './stages';

const EASE = [0.16, 1, 0.3, 1] as const;
const PREVIEW_W = 860;
const PREVIEW_H = 580;

const FOUNDATION = [
  ['One customer record', 'Every enquiry, message, quote and payment on the same timeline.'],
  ['One workspace', 'Your team, roles and invitations in one place.'],
  ['People in control', 'Suggestions and automations wait for a person where it matters.'],
] as const;

/**
 * Chapter 06 — the whole platform at a glance. An editorial index of the six pillars sitting on one
 * shared foundation; hovering or focusing a pillar shows its part of the product, and choosing one
 * opens it in the explorer below.
 */
export function Platform() {
  const [hover, setHover] = useState<PillarId | null>(null);
  const shown = hover ? pillarById(hover) : null;
  const Stage = hover ? STAGES[hover] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="platform"
        aria-labelledby="platform-title"
        data-header-theme="light"
        className="on-light relative bg-ivory text-site-ink"
      >
        <div className="mx-auto max-w-[1680px] px-5 pt-[clamp(2rem,6vh,5rem)] pb-[clamp(6rem,18vh,13rem)] sm:px-[6vw]">
          <div className="grid gap-x-6 gap-y-10 border-t border-[rgb(17_28_45/0.14)] pt-[clamp(4rem,12vh,8rem)] lg:grid-cols-12">
            <h2
              id="platform-title"
              className="type-display text-[clamp(3rem,8vw,9.5rem)] lg:col-span-8"
            >
              <span className="type-eyebrow scroll-reveal mb-8 block text-site-green">
                06 · The platform
              </span>
              <span className="scroll-reveal block">One platform.</span>
              <span className="type-serif scroll-reveal mt-[0.08em] block text-[0.82em] leading-[0.98] text-site-ink-2 italic">
                Every stage of growth.
              </span>
            </h2>
            <p className="scroll-reveal max-w-[34ch] self-end text-[clamp(1.125rem,1.4vw,1.375rem)] leading-[1.5] text-site-ink-2 lg:col-span-4 lg:pb-4">
              From finding your next customer to understanding what drives your revenue, GrowthOS
              connects the tools, intelligence and actions that move a business forward.
            </p>
          </div>

          <div className="mt-[clamp(4rem,10vh,7rem)] grid gap-x-12 lg:grid-cols-12">
            <ol
              className="lg:col-span-7"
              onMouseLeave={() => {
                setHover(null);
              }}
            >
              {PILLARS.map((p) => {
                const on = hover === p.id;
                const dim = hover !== null && !on;
                return (
                  <li
                    key={p.id}
                    className="scroll-reveal border-t border-[rgb(17_28_45/0.14)] last:border-b"
                  >
                    <a
                      href="#explore"
                      onMouseEnter={() => {
                        setHover(p.id);
                      }}
                      onFocus={() => {
                        setHover(p.id);
                      }}
                      onBlur={() => {
                        setHover(null);
                      }}
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent(PILLAR_EVENT, { detail: p.id }));
                      }}
                      className={cn(
                        'group/row grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-5 transition-opacity duration-500 sm:grid-cols-[3.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] sm:py-6',
                        dim ? 'opacity-40' : 'opacity-100',
                      )}
                    >
                      <span className="tnum text-[12px] font-semibold tracking-[0.14em] text-site-green">
                        {p.index}
                      </span>
                      <span className="type-headline block text-[clamp(2.4rem,4.6vw,4.75rem)] transition-transform duration-500 ease-site group-hover/row:translate-x-2 group-focus-visible/row:translate-x-2">
                        {p.name}
                      </span>
                      <span className="col-span-2 col-start-2 mt-2 text-[14px] leading-snug text-site-ink-2 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:mt-0">
                        {p.capabilities.slice(0, 4).join(' · ')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="col-start-3 row-start-1 grid size-10 place-items-center justify-self-end rounded-full text-site-ink shadow-[inset_0_0_0_1px_rgb(17_28_45/0.18)] transition-all duration-500 group-hover/row:bg-midnight group-hover/row:text-mint sm:col-start-4"
                      >
                        <Icon name="arrow-right" size={16} />
                      </span>
                      <span className="sr-only">— open {p.name} in the explorer</span>
                    </a>
                  </li>
                );
              })}
            </ol>

            {/* The product, following the pointer through the index (desktop). */}
            <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-28">
                <LayoutGroup id="platform-preview">
                  <div className="relative overflow-hidden rounded-[22px] shadow-[0_50px_100px_-50px_rgb(17_28_45/0.55),0_0_0_1px_rgb(17_28_45/0.08)]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={hover ?? 'all'}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        {shown && Stage ? (
                          <Scaled width={PREVIEW_W} height={PREVIEW_H}>
                            <StageWindow pillar={shown} className="h-full rounded-none shadow-none">
                              <Stage step={shown.steps.length - 1} />
                            </StageWindow>
                          </Scaled>
                        ) : (
                          <Scaled
                            width={WINDOW_W}
                            height={WINDOW_H}
                            aspect={`${PREVIEW_W} / ${PREVIEW_H}`}
                            zoom={1.2}
                          >
                            <AppWindow className="rounded-none" />
                          </Scaled>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </LayoutGroup>
                <p className="mt-4 flex items-baseline gap-3 text-[14px] text-site-ink-2">
                  <span className="tnum text-[12px] font-semibold tracking-[0.14em] text-site-green">
                    {shown ? shown.index : '00'}
                  </span>
                  {shown
                    ? `${shown.name} · ${shown.modules.map((m) => MODULES.find((x) => x.id === m)?.label).join(', ')}`
                    : 'Today · the whole business at a glance'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-[clamp(3rem,8vh,5rem)] rounded-[28px] bg-midnight p-7 text-snow sm:p-10">
            <p className="type-eyebrow text-mint">Underneath all six</p>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-10">
              {FOUNDATION.map(([title, body]) => (
                <div key={title} className="scroll-reveal border-t border-hair pt-5">
                  <dt className="font-display text-[22px] font-semibold tracking-[-0.02em]">
                    {title}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-fog">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
