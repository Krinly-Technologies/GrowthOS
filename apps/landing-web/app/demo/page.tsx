import type { Metadata } from 'next';
import { DemoForm } from '@/components/site/demo-form';
import { SiteFooter } from '@/components/site/footer';
import { SiteHeader } from '@/components/site/header';

export const metadata: Metadata = {
  title: 'Book a demo — GrowthOS by Krinly',
  description:
    'See how GrowthOS connects acquisition, conversations, conversion and verified revenue.',
};

const EXPECT = [
  [
    'Your journey, end to end',
    'We follow one of your customer journeys from first enquiry to verified revenue.',
  ],
  ['Where it fits today', 'How GrowthOS sits alongside the way your team already works.'],
  [
    'What exists, what is next',
    'A clear line between what GrowthOS does now and what is still to come.',
  ],
] as const;

export default function DemoPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-mint px-4 py-2 text-[14px] font-semibold text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden bg-night">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute top-[-20vh] left-[-25vw] h-[100vh] w-[90vw] bg-[radial-gradient(40%_40%_at_50%_50%,rgb(43_58_82/0.6),transparent_75%)]" />
          <div className="site-grain absolute inset-0" />
        </div>
        <div className="relative mx-auto grid max-w-[1680px] gap-16 px-5 pt-32 pb-24 sm:px-[6vw] sm:pt-44 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="type-eyebrow enter-fade-up text-mint">Book a demo</p>
            <h1 className="type-display mt-6 text-[clamp(3.25rem,7.4vw,7.75rem)] text-snow">
              {['See GrowthOS', 'around your', 'business.'].map((line, i) => (
                <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <span
                    className="enter-rise block"
                    style={{ ['--d' as string]: `${150 + i * 100}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p
              className="type-lede enter-fade-up mt-8 max-w-[36ch] text-fog"
              style={{ ['--d' as string]: '450ms' }}
            >
              A guided conversation with the people building GrowthOS — shaped around how your
              business finds, wins and keeps customers.
            </p>
            <ol
              className="enter-fade-up mt-12 grid max-w-[520px]"
              style={{ ['--d' as string]: '600ms' }}
            >
              {EXPECT.map(([title, body], i) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-hair py-5">
                  <span className="tnum pt-0.5 text-[12px] font-semibold tracking-[0.14em] text-mint">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-[19px] font-semibold tracking-[-0.015em] text-snow">
                      {title}
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-fog">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div
            className="enter-fade-up lg:col-span-5 lg:col-start-8 lg:pt-6"
            style={{ ['--d' as string]: '350ms' }}
          >
            <div className="rounded-[28px] bg-night-2 p-6 shadow-[0_0_0_1px_rgb(238_242_247/0.08),0_60px_120px_-60px_rgb(0_0_0/0.9)] sm:p-10">
              <h2 className="type-headline text-[32px] text-snow">Tell us about you</h2>
              <p className="mt-2 mb-8 text-[15px] text-fog">
                Three details, and one optional question.
              </p>
              <DemoForm />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
