'use client';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@krinly/ui/components/overlay';
import { cn } from '@krinly/ui/lib/utils';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Brand } from './brand';
import { DemoLink } from './cta';
import { scrollToSection, TourLink } from './tour-link';

const LINKS = [
  { section: 'platform', label: 'Platform' },
  { section: 'explore', label: 'Explore' },
  { section: 'how-it-works', label: 'How it works' },
  { section: 'company', label: 'Company' },
] as const;

/**
 * Site navigation. Transparent over the opening scene, a solid night (or ivory, over light
 * chapters) bar once the page moves, and it steps out of the way while reading downwards —
 * any upward scroll, focus inside it or an open menu brings it straight back.
 */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const focusInside = ref.current?.contains(document.activeElement) ?? false;
      if (y < 320 || focusInside) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
      // Theme follows whichever chapter sits under the bar.
      const probe = document.elementsFromPoint(window.innerWidth / 2, 36);
      setLight(probe.some((el) => el.closest('[data-header-theme="light"]')));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Deep links such as /#how-it-works land inside the tour when the tour is the visible experience.
  useEffect(() => {
    if (!home) return;
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => scrollToSection(id));
  }, [home]);

  const tone = light ? 'ivory' : 'night';
  const linkClass = cn(
    'relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300',
    'after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-site hover:after:scale-x-100',
    light
      ? 'text-site-ink-2 hover:text-site-ink after:bg-site-ink'
      : 'text-fog hover:text-snow after:bg-snow',
  );

  return (
    <header
      ref={ref}
      onFocus={() => {
        setHidden(false);
      }}
      className={cn(
        'enter-fade fixed inset-x-0 top-0 z-40 transition-[transform,background-color,box-shadow] duration-500 ease-site',
        hidden && !menuOpen && '-translate-y-full',
        scrolled &&
          (light
            ? 'on-light bg-ivory/90 shadow-[0_1px_0_rgb(17_28_45/0.08)] backdrop-blur-md'
            : 'bg-night/85 shadow-[0_1px_0_rgb(238_242_247/0.07)] backdrop-blur-md'),
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1680px] items-center gap-4 px-[clamp(20px,4vw,64px)] sm:h-[76px]">
        <Link href="/" className="-m-1 rounded-lg p-1">
          <Brand tone={tone} />
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.section}>
                {home ? (
                  <TourLink section={link.section} className={linkClass}>
                    {link.label}
                  </TourLink>
                ) : (
                  <Link href={`/#${link.section}`} className={linkClass}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <DemoLink size="sm" tone={tone} className="ml-auto hidden sm:inline-flex md:ml-3" />

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            className={cn(
              'ml-auto grid size-11 place-items-center rounded-full sm:ml-1 md:hidden',
              light ? 'text-site-ink' : 'text-snow',
            )}
            aria-label="Open menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M3.5 8h15M3.5 14h15" />
            </svg>
          </SheetTrigger>
          <SheetContent
            label="Site navigation"
            className="site border-0 bg-night text-snow sm:w-[420px]"
          >
            <div className="flex h-[68px] items-center justify-between px-5">
              <Brand />
              <SheetClose
                className="grid size-11 place-items-center rounded-full text-snow"
                aria-label="Close menu"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </SheetClose>
            </div>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav
              aria-label="Primary"
              className="flex flex-1 flex-col justify-between px-5 pt-10 pb-8"
            >
              <ul className="grid">
                {LINKS.map((link, i) => (
                  <li key={link.section} className="border-b border-hair">
                    <SheetClose asChild>
                      {home ? (
                        <TourLink
                          section={link.section}
                          className="flex items-baseline justify-between py-5 type-headline text-[40px] text-snow"
                        >
                          {link.label}
                          <span className="font-sans text-[13px] font-medium tracking-normal text-fog">
                            0{i + 1}
                          </span>
                        </TourLink>
                      ) : (
                        <Link
                          href={`/#${link.section}`}
                          className="flex items-baseline justify-between py-5 type-headline text-[40px] text-snow"
                        >
                          {link.label}
                          <span className="font-sans text-[13px] font-medium tracking-normal text-fog">
                            0{i + 1}
                          </span>
                        </Link>
                      )}
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <DemoLink size="lg" className="w-full justify-between" />
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
