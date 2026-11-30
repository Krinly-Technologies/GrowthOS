import { cn } from '@krinly/ui/lib/utils';

/** Krinly's mark: a growth curve on mint. Same geometry as the product's wordmark. */
export function KrinlyMark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="26" height="26" rx="8" fill="var(--site-mint)" />
      <path
        d="M6 18.5c3.5 0 4.5-7 8-7s3 3.5 6 3.5"
        fill="none"
        stroke="var(--site-midnight)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="15" r="2.2" fill="var(--site-midnight)" />
    </svg>
  );
}

/** "GrowthOS by Krinly" lockup for site chrome. */
export function Brand({
  tone = 'night',
  className,
}: {
  tone?: 'night' | 'ivory';
  className?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <KrinlyMark />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={cn(
            'font-display text-[19px] font-semibold tracking-[-0.02em]',
            tone === 'night' ? 'text-snow' : 'text-site-ink',
          )}
        >
          GrowthOS
        </span>{' '}
        <span
          className={cn(
            'text-[12.5px] font-medium',
            tone === 'night' ? 'text-fog' : 'text-site-ink-2',
          )}
        >
          by Krinly
        </span>
      </span>
    </span>
  );
}
