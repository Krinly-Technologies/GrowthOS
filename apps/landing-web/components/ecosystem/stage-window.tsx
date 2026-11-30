import { Icon } from '@krinly/ui/components/icon';
import { cn } from '@krinly/ui/lib/utils';
import type { ReactNode } from 'react';
import { BUSINESS } from '@/components/product/journey';
import { MODULES, type Pillar } from './pillars';

/**
 * The GrowthOS app frame every pillar is shown inside. Its sidebar lists the real merchant-web
 * modules and lights the ones the selected pillar draws on, so switching pillars reads as moving
 * around one product rather than between separate tools.
 */
export function StageWindow({
  pillar,
  children,
  className,
}: {
  pillar: Pillar;
  children: ReactNode;
  className?: string;
}) {
  const primary = MODULES.find((m) => m.id === pillar.modules[0]);
  return (
    <div
      className={cn(
        '@container overflow-hidden rounded-[22px] bg-canvas text-left text-ink antialiased',
        'shadow-[0_70px_140px_-60px_rgb(0_0_0/0.95),0_0_0_1px_rgb(238_242_247/0.09)]',
        className,
      )}
    >
      <div className="flex h-full">
        <aside className="hidden w-[168px] shrink-0 flex-col bg-brand px-2.5 pt-3.5 pb-3 text-on-brand @[780px]:flex">
          <div className="flex items-center gap-2 px-2">
            <span className="grid size-[22px] place-items-center rounded-[7px] bg-accent">
              <svg width="13" height="10" viewBox="4 9 18 12" aria-hidden="true">
                <path
                  d="M6 18.5c3.5 0 4.5-7 8-7s3 3.5 6 3.5"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight">Krinly</span>
          </div>
          <p className="mt-4 truncate rounded-[9px] bg-brand-raised px-2.5 py-2 text-[11.5px] font-semibold">
            {BUSINESS.name}
          </p>
          <ul className="mt-3 grid gap-px">
            {MODULES.map((m) => {
              const on = pillar.modules.includes(m.id);
              return (
                <li
                  key={m.id}
                  data-on={on}
                  className={cn(
                    'flex items-center gap-2.5 rounded-[9px] px-2.5 py-[7px] text-[12px] transition-colors duration-500',
                    on ? 'bg-brand-raised font-semibold text-on-brand' : 'text-on-brand-2',
                  )}
                >
                  <Icon name={m.icon} size={14} />
                  <span className="flex-1 truncate">{m.label}</span>
                  <span
                    className={cn(
                      'size-1.5 rounded-full bg-accent transition-opacity duration-500',
                      on ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-line-soft px-4">
            <span className="grid size-7 place-items-center rounded-full bg-brand text-accent">
              <Icon name={primary?.icon ?? pillar.icon} size={14} />
            </span>
            <span className="font-display text-[14px] font-semibold tracking-tight">
              {primary?.label}
            </span>
            <span className="hidden truncate text-[11.5px] text-ink-3 @[520px]:inline">
              · {BUSINESS.name}
            </span>
            <span className="ml-auto rounded-full bg-attention-soft px-2 py-0.5 text-[10.5px] font-semibold text-attention">
              Illustrative
            </span>
          </div>
          <div className="min-h-0 flex-1 p-3 @[520px]:p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
