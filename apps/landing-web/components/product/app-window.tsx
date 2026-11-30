import { Icon, type IconName } from '@krinly/ui/components/icon';
import { formatINR } from '@krinly/ui/lib/format';
import { cn } from '@krinly/ui/lib/utils';
import { BUSINESS, OWNER } from './journey';

/**
 * A faithful, sanitized composition of the GrowthOS "Today" workspace (merchant-web
 * features/today), drawn at a fixed 1280×800 design size and scaled by its container.
 * Presentational only: no providers, no data fetching, nothing interactive.
 */
export const WINDOW_W = 1280;
export const WINDOW_H = 800;

const NAV: { icon: IconName; label: string; count?: number; active?: boolean }[] = [
  { icon: 'today', label: 'Today', active: true },
  { icon: 'inbox', label: 'Inbox', count: 4 },
  { icon: 'leads', label: 'Leads' },
  { icon: 'megaphone', label: 'Acquisition' },
  { icon: 'note', label: 'Quotations' },
  { icon: 'payments', label: 'Payments' },
  { icon: 'growth', label: 'Growth' },
  { icon: 'assistant', label: 'Assistant' },
  { icon: 'automation', label: 'Automation' },
];

const SOURCES = [
  { label: 'Website form', detail: '9 paying customers', amount: 520000 },
  { label: 'Referral', detail: '7 paying customers', amount: 460000 },
  { label: 'Google Search', detail: '6 paying customers', amount: 390000 },
  { label: 'Events', detail: '4 paying customers', amount: 270000 },
  { label: 'Social', detail: '5 paying customers', amount: 200000 },
];

const FLOW = [
  ['Enquired', 64, 'the whole cohort'],
  ['Replied to', 58, '91% of enquiries'],
  ['Qualified', 31, '53% of the step before'],
  ['Proposal', 18, '58% of the step before'],
  ['Won', 11, '61% of the step before'],
  ['Paid & verified', 9, '82% of the step before'],
] as const;

// Cumulative verified revenue (lakhs) by day, this month and last month.
const THIS_MONTH = [
  0, 0.6, 1.4, 2.1, 3.6, 4.2, 5.9, 6.8, 8.1, 9.0, 10.7, 12.2, 13.0, 14.6, 15.4, 17.2, 18.4,
];
const LAST_MONTH = [
  0, 0.9, 1.6, 2.2, 3.0, 4.4, 5.1, 6.0, 7.6, 8.5, 9.1, 10.4, 11.8, 12.9, 14.1, 15.0, 16.25,
];

function chartPath(values: readonly number[], w: number, h: number, max: number) {
  const step = w / (values.length - 1);
  return values
    .map(
      (v, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`,
    )
    .join(' ');
}

export function AppWindow({ className }: { className?: string }) {
  const max = 22;
  const cw = 372;
  const ch = 150;
  const current = chartPath(THIS_MONTH, cw, ch, max);
  const previous = chartPath(LAST_MONTH, cw, ch, max);
  const sourceMax = SOURCES[0]?.amount ?? 1;

  return (
    <div
      className={cn(
        'relative flex overflow-hidden rounded-[20px] bg-canvas text-left text-ink antialiased',
        className,
      )}
      style={{ width: WINDOW_W, height: WINDOW_H }}
    >
      {/* Sidebar */}
      <aside className="flex w-[212px] shrink-0 flex-col bg-brand px-3 pt-4 pb-3 text-on-brand">
        <div className="flex items-center gap-2 px-2">
          <span className="grid size-[26px] place-items-center rounded-[8px] bg-accent">
            <svg width="16" height="12" viewBox="4 9 18 12" aria-hidden="true">
              <path
                d="M6 18.5c3.5 0 4.5-7 8-7s3 3.5 6 3.5"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-[18px] font-semibold tracking-tight">Krinly</span>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-[10px] bg-brand-raised px-3 py-2.5">
          <span className="text-[13px] font-semibold">{BUSINESS.name}</span>
          <Icon name="chevron-down" size={14} className="text-on-brand-2" />
        </div>
        <ul className="mt-4 grid gap-0.5">
          {NAV.map((item) => (
            <li
              key={item.label}
              className={cn(
                'flex items-center gap-3 rounded-[10px] px-3 py-2 text-[13.5px]',
                item.active ? 'bg-brand-raised font-semibold text-on-brand' : 'text-on-brand-2',
              )}
            >
              <Icon name={item.icon} size={17} />
              <span className="flex-1">{item.label}</span>
              {item.count ? (
                <span className="rounded-full bg-accent px-1.5 text-[11px] font-bold text-brand">
                  {item.count}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-2.5 border-t border-brand-line px-2 pt-3">
          <span className="grid size-7 place-items-center rounded-full bg-brand-raised text-[11px] font-bold">
            {OWNER.initials}
          </span>
          <span className="text-[12.5px] text-on-brand-2">{OWNER.name}</span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-[58px] shrink-0 items-center gap-3 border-b border-line-soft px-7">
          <div className="flex h-9 w-[380px] items-center gap-2 rounded-full bg-surface px-3.5 text-[13px] text-ink-3 shadow-ring">
            <Icon name="search" size={15} />
            <span className="flex-1">Search workspace</span>
            <span className="rounded-md bg-canvas-2 px-1.5 py-0.5 font-mono text-[10.5px]">
              Ctrl K
            </span>
          </div>
          <span className="ml-auto grid size-9 place-items-center rounded-full text-ink-2">
            <Icon name="bell" size={18} />
          </span>
          <span className="grid size-8 place-items-center rounded-full bg-brand text-[11px] font-bold text-on-brand">
            {OWNER.initials}
          </span>
        </div>

        <div className="grid gap-5 px-7 pt-6">
          {/* Hero */}
          <section className="grid grid-cols-12 gap-8 rounded-[22px] bg-brand px-8 py-7 text-on-brand">
            <div className="col-span-7">
              <div className="flex items-center gap-3">
                <p className="font-display text-[15px] font-semibold text-on-brand-2">
                  Today · Monday, 30 November
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-raised px-3 py-1 text-[12.5px] font-semibold">
                  <Icon name="calendar" size={13} /> This month{' '}
                  <Icon name="chevron-down" size={12} />
                </span>
              </div>
              <p className="display-figure mt-5 text-[66px] leading-[0.95]">{formatINR(1840000)}</p>
              <div className="mt-3 flex items-center gap-3 text-[14.5px]">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="seal" size={17} className="text-verified-on-brand" /> verified this
                  month
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-raised px-2.5 py-1 text-[12.5px] font-semibold">
                  <Icon name="arrow-up" size={12} /> {formatINR(215000)} more than October
                </span>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[13.5px] text-on-brand-2">
                <span className="size-2 rounded-full bg-attention-dot" />
                <span className="font-semibold text-on-brand">{formatINR(64000)}</span> more
                recorded, not counted until verified ·
                <span className="font-semibold text-accent underline decoration-accent/40 underline-offset-2">
                  Review 2 payments
                </span>
              </p>
              <div className="mt-5 flex gap-2">
                {['4 to reply', '3 proposals out', '5 follow-ups'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold shadow-[inset_0_0_0_1px_var(--brand-line)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="col-span-5">
              <div className="flex items-center justify-between">
                <p className="font-display text-[15px] font-semibold">Up next</p>
                <span className="text-[12px] text-on-brand-2">1 of 5</span>
              </div>
              <div className="relative mt-4">
                <div className="absolute inset-x-3 -top-2 h-6 rounded-t-[14px] bg-brand-line/70" />
                <div className="relative rounded-[16px] bg-surface p-4 text-ink shadow-floating">
                  <div className="flex gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-attention-soft text-attention">
                      <Icon name="message" size={17} />
                    </span>
                    <div>
                      <p className="font-display text-[16px] font-semibold tracking-tight">
                        4 enquiries need a reply
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-ink-3">
                        Rohan has waited 40 min · Meera, Vikram and 1 more
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center">
                    <div className="flex -space-x-1.5">
                      {['RD', 'MK', 'VS', '+1'].map((a) => (
                        <span
                          key={a}
                          className="grid size-7 place-items-center rounded-full bg-canvas-2 text-[10px] font-bold text-ink-2 ring-2 ring-surface"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <span className="ml-auto px-3 text-[12.5px] font-semibold text-ink-2">
                      Later
                    </span>
                    <span className="rounded-full bg-brand px-3.5 py-1.5 text-[12.5px] font-semibold text-on-brand">
                      See who
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-12 gap-5">
            {/* Money */}
            <section className="col-span-7 rounded-[20px] bg-surface p-6 shadow-card">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[17px] font-semibold tracking-tight">
                  Money this month
                </p>
                <span className="flex items-center gap-3 text-[11.5px] text-ink-3">
                  <span className="flex items-center gap-1.5">
                    <span className="h-0.5 w-4 bg-chart-current" />
                    This month
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-0.5 w-4 bg-chart-previous" />
                    October
                  </span>
                </span>
              </div>
              <div className="mt-4 grid grid-cols-[180px_1fr] gap-6">
                <div className="grid content-start gap-3 text-[13px]">
                  <div>
                    <span className="flex items-center gap-1.5 text-verified">
                      <Icon name="seal" size={14} />
                      Verified
                    </span>
                    <span className="display-figure text-[22px]">{formatINR(1840000)}</span>
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-ink-2">
                      <span className="size-2 rounded-full bg-attention-dot" />
                      Recorded, not verified
                    </span>
                    <span className="display-figure text-[22px]">{formatINR(64000)}</span>
                  </div>
                  <div className="mt-1 flex h-1.5 overflow-hidden rounded-full bg-canvas-2">
                    <span className="w-[96.6%] bg-chart-current" />
                    <span className="flex-1 bg-[#d9b47a]" />
                  </div>
                </div>
                <svg
                  viewBox={`0 -6 ${cw} ${ch + 12}`}
                  className="h-[150px] w-full overflow-visible"
                  aria-hidden="true"
                >
                  {[0, 0.5, 1].map((t) => (
                    <line
                      key={t}
                      x1="0"
                      x2={cw}
                      y1={ch * t}
                      y2={ch * t}
                      stroke="var(--chart-grid)"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d={`${current} L${cw} ${ch} L0 ${ch} Z`}
                    fill="var(--verified-soft)"
                    opacity="0.55"
                  />
                  <path d={previous} fill="none" stroke="var(--chart-previous)" strokeWidth="1.6" />
                  <path d={current} fill="none" stroke="var(--chart-current)" strokeWidth="2.2" />
                  <circle
                    cx={cw}
                    cy={ch - (18.4 / max) * ch}
                    r="4"
                    fill="var(--chart-current)"
                    stroke="var(--surface)"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </section>

            {/* Sources */}
            <section className="col-span-5 rounded-[20px] bg-surface p-6 shadow-card">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[17px] font-semibold tracking-tight">
                  Where customers came from
                </p>
                <span className="text-[12px] font-semibold text-accent-strong">
                  Verified revenue
                </span>
              </div>
              <ul className="mt-4 grid gap-3">
                {SOURCES.map((s) => (
                  <li key={s.label} className="grid grid-cols-[120px_1fr_auto] items-center gap-3">
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold">{s.label}</span>
                      <span className="block truncate text-[11px] text-ink-3">{s.detail}</span>
                    </span>
                    <span className="h-2 rounded-full bg-canvas-2">
                      <span
                        className="block h-full rounded-full bg-chart-current"
                        style={{ width: `${(s.amount / sourceMax) * 100}%` }}
                      />
                    </span>
                    <span className="tnum text-[12.5px] font-semibold">{formatINR(s.amount)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* The flow (continues below the fold of the window) */}
          <section className="rounded-[20px] bg-surface p-6 shadow-card">
            <p className="font-display text-[17px] font-semibold tracking-tight">
              How far this month&rsquo;s enquiries got
            </p>
            <div className="mt-4 grid grid-cols-6 gap-2.5">
              {FLOW.map(([label, value, note]) => (
                <div key={label} className="rounded-[12px] bg-canvas p-3">
                  <p className="text-[11.5px] text-ink-3">{label}</p>
                  <p className="display-figure text-[22px]">{value}</p>
                  <p className="text-[10.5px] text-ink-3">{note}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/** Small interface layers that float in front of the window in the opening scene. */
export function FloatAssist() {
  return (
    <div className="w-[300px] rounded-[18px] bg-surface p-4 text-left text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7),0_0_0_1px_rgb(17_28_45/0.06)]">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-canvas-2 text-ink-2">
          <Icon name="assistant" size={16} />
        </span>
        <div>
          <p className="font-display text-[14px] font-semibold tracking-tight">
            Suggested reply ready
          </p>
          <p className="text-[11.5px] text-ink-3">A proposal — review before sending</p>
        </div>
      </div>
      <p className="mt-3 rounded-[12px] bg-canvas p-3 text-[12.5px] leading-relaxed text-ink-2">
        Thanks, Ananya! Happy to put a proposal together for a team of 40…
      </p>
      <div className="mt-3 flex justify-end gap-2 text-[12px] font-semibold">
        <span className="rounded-full px-3 py-1.5 text-ink-2 shadow-ring">Edit</span>
        <span className="rounded-full bg-brand px-3 py-1.5 text-on-brand">Approve &amp; send</span>
      </div>
    </div>
  );
}

export function FloatVerified() {
  return (
    <div className="flex w-[270px] items-center gap-3 rounded-[18px] bg-brand p-4 text-left text-on-brand shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8),0_0_0_1px_rgb(168_230_191/0.18)]">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-verified-on-brand/15 text-verified-on-brand">
        <Icon name="seal" size={20} />
      </span>
      <div className="min-w-0">
        <p className="display-figure text-[20px] leading-tight">{formatINR(120000)} verified</p>
        <p className="truncate text-[11.5px] text-on-brand-2">
          Kaveri Labs · credited to Website form
        </p>
      </div>
    </div>
  );
}
