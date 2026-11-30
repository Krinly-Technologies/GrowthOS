import { cn } from '@krinly/ui/lib/utils';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

/**
 * Site call-to-action styles. `primary` is the one mint action (Book a demo); `quiet` is the
 * secondary, text-led action. Sizes keep a 44px minimum touch target.
 */
export function ctaClass({
  variant = 'primary',
  size = 'md',
  tone = 'night',
}: {
  variant?: 'primary' | 'quiet';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'night' | 'ivory';
} = {}) {
  return cn(
    'group/cta relative inline-flex items-center justify-center gap-3 rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap select-none',
    'transition-[background-color,color,box-shadow,transform] duration-300 ease-site active:scale-[0.98]',
    size === 'sm' && 'h-10 min-h-10 pr-1.5 pl-4 text-[14px]',
    size === 'md' && 'h-12 pr-1.5 pl-5 text-[15px]',
    size === 'lg' && 'h-14 pr-2 pl-6 text-[16px]',
    variant === 'primary' &&
      (tone === 'night'
        ? 'bg-mint text-midnight hover:bg-[#bdeecf] shadow-[0_0_0_1px_rgb(168_230_191/0.4),0_18px_40px_-18px_rgb(168_230_191/0.55)]'
        : 'bg-midnight text-snow hover:bg-[#1c2a40]'),
    variant === 'quiet' &&
      (tone === 'night'
        ? 'pr-5 pl-5 text-snow shadow-[inset_0_0_0_1px_rgb(238_242_247/0.18)] hover:shadow-[inset_0_0_0_1px_rgb(238_242_247/0.5)]'
        : 'pr-5 pl-5 text-site-ink shadow-[inset_0_0_0_1px_rgb(17_28_45/0.2)] hover:shadow-[inset_0_0_0_1px_rgb(17_28_45/0.55)]'),
  );
}

/** The arrow chip that rides inside a primary CTA and nudges forward on hover. */
export function CtaArrow({
  tone = 'night',
  size = 'md',
}: {
  tone?: 'night' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid place-items-center overflow-hidden rounded-full transition-transform duration-500 ease-site',
        size === 'sm' ? 'size-7' : size === 'lg' ? 'size-10' : 'size-9',
        tone === 'night' ? 'bg-midnight text-mint' : 'bg-mint text-midnight',
      )}
    >
      <span className="relative block size-4 overflow-hidden">
        <ArrowGlyph className="absolute inset-0 transition-transform duration-500 ease-site group-hover/cta:translate-x-[140%]" />
        <ArrowGlyph className="absolute inset-0 -translate-x-[140%] transition-transform duration-500 ease-site group-hover/cta:translate-x-0" />
      </span>
    </span>
  );
}

function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h9.5M8.5 4l4 4-4 4" />
    </svg>
  );
}

/** Primary "Book a demo" link. */
export function DemoLink({
  size = 'md',
  tone = 'night',
  className,
  children = 'Book a demo',
  ...props
}: Omit<ComponentProps<typeof Link>, 'href' | 'children'> & {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'night' | 'ivory';
  children?: ReactNode;
}) {
  return (
    <Link href="/demo" className={cn(ctaClass({ size, tone }), className)} {...props}>
      {children}
      <CtaArrow tone={tone} size={size} />
    </Link>
  );
}
