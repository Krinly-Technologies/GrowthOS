import { EDITORIAL } from './copy';

/**
 * Scene 05 — the first light chapter. After the cinematic sequence the page deliberately goes
 * quiet: ivory, oversized type, space. The surface opens out to full bleed as it arrives (a CSS
 * scroll-driven animation where supported; otherwise it is simply there).
 */
export function Editorial() {
  return (
    <section
      id="editorial"
      aria-labelledby="editorial-title"
      data-header-theme="light"
      className="on-light editorial-open relative bg-ivory text-site-ink"
    >
      <div className="mx-auto grid max-w-[1680px] grid-cols-12 gap-x-6 px-5 pt-[clamp(6rem,18vh,13rem)] pb-[clamp(6rem,20vh,15rem)] sm:px-[6vw]">
        <p className="type-eyebrow scroll-reveal col-span-12 text-site-green">05</p>

        <h2
          id="editorial-title"
          className="type-display col-span-12 mt-8 text-[clamp(3.1rem,9.4vw,11rem)] text-site-ink lg:col-span-11"
        >
          {EDITORIAL.lines.map((line) => (
            <span key={line} className="scroll-reveal block">
              {line}
            </span>
          ))}
          <span className="type-serif scroll-reveal mt-[0.3em] block text-[0.56em] leading-[1.02] text-site-ink-2 italic">
            {EDITORIAL.turn}
          </span>
        </h2>

        <div className="col-span-12 mt-[clamp(4.5rem,14vh,10rem)] grid grid-cols-12 gap-x-6 gap-y-12">
          <p className="scroll-reveal col-span-12 max-w-[22ch] text-[15px] leading-relaxed text-site-ink-2 md:col-span-4 lg:col-span-3">
            What gets in the way of growing, for almost every kind of business:
          </p>
          <ul className="col-span-12 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {EDITORIAL.problems.map((problem, i) => (
              <li
                key={problem}
                className="scroll-reveal grid grid-cols-[3rem_1fr] items-baseline border-t border-[rgb(17_28_45/0.14)] py-5 last:border-b sm:py-6"
              >
                <span className="tnum text-[12px] font-semibold tracking-[0.14em] text-site-ink-2">
                  0{i + 1}
                </span>
                <span className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.025em] text-site-ink/55">
                  {problem}
                </span>
              </li>
            ))}
          </ul>

          <div className="scroll-reveal col-span-12 md:col-span-8 md:col-start-5 lg:col-span-6 lg:col-start-6">
            <span
              aria-hidden="true"
              className="mb-8 block h-[3px] w-14 rounded-full bg-accent-strong"
            />
            <p className="text-[clamp(1.375rem,2.1vw,1.9rem)] leading-[1.38] font-medium tracking-[-0.018em] text-site-ink">
              {EDITORIAL.resolution}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
