import Link from 'next/link';
import { Brand } from './brand';
import { DemoLink } from './cta';

/** Compact close for Phase 09A; the full closing chapter (10) comes later. Holds #company. */
export function SiteFooter({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
    <footer id="company" className="relative scroll-mt-20 border-t border-hair bg-night text-snow">
      <div className="mx-auto grid max-w-[1680px] gap-14 px-5 pt-20 pb-10 sm:px-[6vw] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Brand />
          <h2 className="type-headline mt-10 max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)]">
            Krinly builds intelligent business infrastructure.
          </h2>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-fog">
            GrowthOS is our business growth platform, designed in India for growing businesses of
            every kind. It is in private development ahead of its public introduction.
          </p>
        </div>
        <div className="grid content-between gap-10 lg:col-span-5 lg:col-start-8">
          <nav aria-label="Footer">
            <ul className="grid gap-3 text-[15px]">
              <li>
                <Link
                  className="text-fog transition-colors hover:text-snow"
                  href={`${base}#platform`}
                >
                  Platform
                </Link>
              </li>
              <li>
                <Link
                  className="text-fog transition-colors hover:text-snow"
                  href={`${base}#explore`}
                >
                  Explore GrowthOS
                </Link>
              </li>
              <li>
                <Link
                  className="text-fog transition-colors hover:text-snow"
                  href={`${base}#how-it-works`}
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link className="text-fog transition-colors hover:text-snow" href="/demo">
                  Book a demo
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <DemoLink />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-hair pt-6 text-[12.5px] text-fog sm:flex-row sm:justify-between lg:col-span-12">
          <p>© 2026 Krinly</p>
          <p>Product demonstrations on this site use fictional businesses, people and figures.</p>
        </div>
      </div>
    </footer>
  );
}
