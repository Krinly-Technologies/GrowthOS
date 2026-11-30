import { cn } from '@krinly/ui/lib/utils';
import { AppWindow, FloatVerified, WINDOW_H, WINDOW_W } from '@/components/product/app-window';
import { CAPABILITIES, DISCLAIMER, STAGES } from '@/components/product/journey';
import { PANELS } from '@/components/product/panels';
import { DemoLink } from '@/components/site/cta';
import { CONNECTED, ENTER, HERO, OUTCOME } from './copy';
import { Scaled } from './scaled';

/**
 * Scenes 01–04 as a complete static narrative: phones, reduced motion, and visitors without
 * JavaScript. Same copy and the same product compositions as the cinematic tour, laid out for
 * reading. Each journey stage shows the product in its finished state for that stage.
 */
export function Story() {
  return (
    <div className="story relative overflow-hidden bg-night">
      <Glow />

      {/* 01 — Arrival */}
      <section
        aria-labelledby="story-title"
        className="relative px-5 pt-32 pb-14 sm:px-[6vw] sm:pt-40"
      >
        <p className="type-eyebrow enter-fade-up text-mint" style={{ ['--d' as string]: '150ms' }}>
          {HERO.eyebrow}
        </p>
        <h1 id="story-title" className="type-display mt-5 text-[clamp(3.6rem,15vw,9rem)] text-snow">
          {HERO.lines.map((line, i) => (
            <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span
                className="enter-rise block"
                style={{ ['--d' as string]: `${220 + i * 110}ms` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p
          className="type-lede enter-fade-up mt-7 max-w-[32ch] text-fog"
          style={{ ['--d' as string]: '560ms' }}
        >
          {HERO.body}
        </p>
        <div
          className="enter-fade-up mt-8 flex flex-wrap items-center gap-3"
          style={{ ['--d' as string]: '700ms' }}
        >
          <DemoLink size="lg">{HERO.primary}</DemoLink>
          <a
            href="#explore"
            className="inline-flex h-14 items-center rounded-full px-6 text-[16px] font-semibold text-snow shadow-[inset_0_0_0_1px_rgb(238_242_247/0.2)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(238_242_247/0.55)]"
          >
            {HERO.secondary}
          </a>
        </div>

        {/* The product emerging, cropped in on what matters at phone size. */}
        <div
          aria-hidden="true"
          className="enter-emerge relative mt-14 -mr-5 sm:mt-20 sm:-mr-[6vw]"
          style={{ ['--d' as string]: '600ms' }}
        >
          <div className="[perspective:1600px]">
            <div className="origin-left [transform:rotateY(-14deg)_rotateX(6deg)] sm:[transform:rotateY(-10deg)_rotateX(5deg)]">
              <Scaled
                width={WINDOW_W}
                height={WINDOW_H}
                zoom={1.55}
                aspect="1.12 / 1"
                className="rounded-l-[14px] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)] sm:hidden"
              >
                <AppWindow />
              </Scaled>
              <Scaled
                width={WINDOW_W}
                height={WINDOW_H}
                zoom={1.08}
                aspect="1.5 / 1"
                className="hidden rounded-l-[18px] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)] sm:block"
              >
                <AppWindow />
              </Scaled>
              <div className="pointer-events-none absolute inset-0 rounded-l-[14px] bg-[linear-gradient(112deg,rgb(255_255_255/0.12),transparent_38%),linear-gradient(to_bottom,transparent_60%,var(--site-night))]" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-0 scale-[0.82] sm:left-[4vw] sm:scale-100">
            <FloatVerified />
          </div>
        </div>
      </section>

      {/* 02 — See the whole picture */}
      <section
        id="product"
        aria-labelledby="story-enter"
        className="relative scroll-mt-20 px-5 py-20 sm:px-[6vw] sm:py-28"
      >
        <SceneHeading index="02" id="story-enter" title={ENTER.title} body={ENTER.body} />
        <div aria-hidden="true" className="mt-12">
          <Scaled
            width={WINDOW_W}
            height={WINDOW_H}
            className="rounded-[12px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(238_242_247/0.08)] sm:rounded-[18px]"
          >
            <AppWindow />
          </Scaled>
        </div>
      </section>

      {/* 03 — Everything connected */}
      <section
        aria-labelledby="story-connected"
        className="relative px-5 py-20 sm:px-[6vw] sm:py-28"
      >
        <SceneHeading
          index="03"
          id="story-connected"
          title={CONNECTED.title}
          body={CONNECTED.body}
        />
        <ol className="relative mt-12 grid max-w-[920px] gap-0 lg:grid-cols-5 lg:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-[linear-gradient(to_bottom,var(--site-mint),rgb(168_230_191/0.15))] lg:hidden"
          />
          {CAPABILITIES.map((c) => (
            <li
              key={c.index}
              className="relative grid grid-cols-[2.25rem_1fr] py-4 lg:block lg:border-t lg:border-hair lg:pt-5"
            >
              <span
                aria-hidden="true"
                className="relative z-[1] mt-1.5 size-[15px] rounded-full border border-mint bg-night lg:hidden"
              />
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] text-mint">{c.index}</p>
                <p className="type-headline mt-1 text-[clamp(2rem,6vw,2.6rem)] text-snow">
                  {c.verb}
                </p>
                <p className="mt-1 text-[15px] text-fog">{c.name}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 04 — From opportunity to outcome */}
      <section
        id="how-it-works"
        aria-labelledby="story-outcome"
        className="relative scroll-mt-20 px-5 pt-20 pb-28 sm:px-[6vw] sm:pt-28"
      >
        <p className="type-eyebrow text-mint">04</p>
        <h2
          id="story-outcome"
          className="type-headline mt-4 text-[clamp(2.75rem,10vw,5.5rem)] text-snow"
        >
          {OUTCOME.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-[60ch] text-[13px] leading-relaxed text-fog">{DISCLAIMER}</p>

        <ol className="mt-14 grid gap-16 sm:gap-24">
          {STAGES.map((s) => {
            const Panel = PANELS[s.panel] ?? PANELS[0];
            return (
              <li key={s.index} className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
                <div
                  className={cn('lg:col-span-5', s.panel % 2 === 1 && 'lg:order-2 lg:col-start-8')}
                >
                  <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] uppercase">
                    <span className="text-mint">{s.index}</span>
                    <span className="text-fog">{s.name}</span>
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-snow">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-fog">{s.body}</p>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    'lg:col-span-6',
                    s.panel % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7',
                  )}
                >
                  <div className="mx-auto max-w-[540px]">
                    <Panel step={s.shows} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

function SceneHeading({
  index,
  id,
  title,
  body,
}: {
  index: string;
  id: string;
  title: string;
  body: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
      <h2
        id={id}
        className="type-headline text-[clamp(2.75rem,10vw,5.5rem)] text-snow lg:col-span-8"
      >
        <span className="type-eyebrow mb-4 block text-mint">{index}</span>
        {title}
      </h2>
      <p className="type-lede max-w-[28ch] text-fog lg:col-span-4 lg:justify-self-end lg:text-right">
        {body}
      </p>
    </div>
  );
}

function Glow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute top-[-10vh] right-[-30vw] h-[90vh] w-[120vw] bg-[radial-gradient(40%_40%_at_50%_50%,rgb(43_58_82/0.55),transparent_75%)]" />
      <div className="site-grain absolute inset-0" />
    </div>
  );
}
