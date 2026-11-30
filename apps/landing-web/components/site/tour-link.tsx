'use client';

import type { ComponentProps, MouseEvent } from 'react';

/**
 * Section anchors exist twice on the home page: once in the static story (`#product`) and once
 * as a scroll position inside the cinematic tour (`#product-tour`). Only one of the two is ever
 * displayed, so links target the story id and are redirected to the tour marker when the tour is
 * the visible experience. Without JavaScript the plain anchor works.
 */
export function scrollToSection(id: string): boolean {
  const tourMarker = document.getElementById(`${id}-tour`);
  const target = tourMarker && tourMarker.offsetParent !== null ? tourMarker : null;
  if (!target) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
  return true;
}

export function TourLink({
  section,
  onNavigate,
  onClick,
  ...props
}: Omit<ComponentProps<'a'>, 'href'> & { section: string; onNavigate?: () => void }) {
  return (
    <a
      {...props}
      href={`#${section}`}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (scrollToSection(section)) event.preventDefault();
        onNavigate?.();
      }}
    />
  );
}
