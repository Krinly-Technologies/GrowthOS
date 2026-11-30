'use client';

import { Icon, type IconName } from '@krinly/ui/components/icon';
import { formatINR } from '@krinly/ui/lib/format';
import { cn } from '@krinly/ui/lib/utils';
import { VerificationStatus } from '@krinly/ui/patterns/money';
import { ThreadIndicator } from '@krinly/ui/patterns/thread';
import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { AnimatedINR } from '@/components/product/animated-inr';
import { CUSTOMER, LEAD_STAGES, OWNER, PAYMENT, QUOTE } from '@/components/product/journey';
import { Avatar, Bubble, Chip } from '@/components/product/panels';
import type { PillarId } from './pillars';

/*
 * One illustrative composition per pillar, drawn from the matching merchant-web modules.
 * Each is a pure function of `step`, so stepping backwards and forwards is always consistent.
 * Layout adapts with container queries; motion comes from Motion's layout animations and the
 * shared site easing. Nothing here is interactive — the explorer owns all controls.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const appear = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.5, ease: EASE },
};

function Card({
  title,
  aside,
  children,
  className,
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-[16px] bg-surface p-4 shadow-[0_0_0_1px_var(--line-soft),0_1px_2px_rgb(17_28_45/0.05)]',
        className,
      )}
    >
      {title ? (
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="font-display text-[14.5px] font-semibold tracking-tight">{title}</p>
          {aside}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function Lit({
  on,
  children,
  className,
}: {
  on: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <li
      data-on={on}
      className={cn(
        'transition-[box-shadow,background-color] duration-500',
        'data-[on=true]:bg-[#edf8f1] data-[on=true]:shadow-[inset_3px_0_0_var(--accent-strong)]',
        className,
      )}
    >
      {children}
    </li>
  );
}

/* ── 01 Acquire ─────────────────────────────────────────────────────────── */

const LINKS: { icon: IconName; name: string; url: string; opens: string }[] = [
  {
    icon: 'globe',
    name: 'Search · team plans',
    url: 'meridian.example/q/team',
    opens: 'Website form',
  },
  { icon: 'ticket', name: 'Expo stall', url: 'meridian.example/q/expo', opens: 'Website form' },
  {
    icon: 'referral',
    name: 'Partner referrals',
    url: 'meridian.example/q/partners',
    opens: 'Website form',
  },
];

function QrMotif({ seed = 7, size = 64 }: { seed?: number; size?: number }) {
  // A QR-style illustration (finder squares plus deterministic modules). It is not scannable.
  const n = 21;
  const cells: ReactNode[] = [];
  let s = seed;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const finder = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
      if (finder) continue;
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      if (s % 100 < 46) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  }
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="var(--surface)" />
      <rect x={x + 2} y={y + 2} width="3" height="3" />
    </g>
  );
  return (
    <svg
      viewBox={`-1 -1 ${n + 2} ${n + 2}`}
      width={size}
      height={size}
      fill="var(--ink)"
      aria-hidden="true"
      className="shrink-0 rounded-md bg-surface"
    >
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
      {cells}
    </svg>
  );
}

export function AcquireStage({ step }: { step: number }) {
  const submitted = step >= 2;
  const filled = step >= 1;
  const counted = step >= 3;
  return (
    <div className="grid h-full gap-4 @[620px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <Card title="Links and QR codes" aside={<Chip>3 active</Chip>}>
        <ul className="grid [&>*]:min-w-0">
          {LINKS.map((l, i) => (
            <Lit key={l.name} on={i === 0 && filled} className="-mx-2 rounded-[10px] px-2">
              <div className="flex items-center gap-3 border-b border-line-soft py-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-canvas-2 text-ink-2">
                  <Icon name={l.icon} size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-semibold">{l.name}</span>
                  <span className="block truncate font-mono text-[10.5px] text-ink-3">{l.url}</span>
                </span>
                <span className="hidden text-[10.5px] text-ink-3 @[420px]:block">
                  opens {l.opens}
                </span>
              </div>
            </Lit>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-3 rounded-[12px] bg-canvas p-3">
          <QrMotif />
          <div className="min-w-0">
            <p className="text-[12px] font-semibold">Expo stall QR code</p>
            <p className="text-[11px] leading-snug text-ink-3">
              Printed at the stand. Enquiries are credited to “Expo stall” automatically.
            </p>
          </div>
        </div>
      </Card>

      <div className="relative grid min-w-0 content-start gap-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {!submitted ? (
            <motion.div key="form" {...appear} className="min-w-0">
              <Card
                title="Request a proposal"
                aside={
                  <span className="text-[10.5px] text-ink-3">
                    Meridian &amp; Co. · website form
                  </span>
                }
              >
                <div className="grid gap-2.5">
                  {[
                    ['Your name', CUSTOMER.name],
                    ['Company', CUSTOMER.company],
                    ['Team size', '40'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[11px] font-semibold text-ink-3">{label}</p>
                      <p className="mt-1 h-8 rounded-[8px] bg-canvas px-2.5 text-[12.5px] leading-8 shadow-[inset_0_0_0_1px_var(--line)]">
                        <motion.span
                          className="inline-block overflow-hidden whitespace-nowrap align-bottom"
                          initial={false}
                          animate={{ maxWidth: filled ? 260 : 0 }}
                          transition={{ duration: 0.9, ease: EASE }}
                        >
                          {value}
                        </motion.span>
                      </p>
                    </div>
                  ))}
                  <div>
                    <p className="text-[11px] font-semibold text-ink-3">How can we help?</p>
                    <p className="mt-1 min-h-12 rounded-[8px] bg-canvas p-2.5 text-[12px] leading-snug text-ink-2 shadow-[inset_0_0_0_1px_var(--line)]">
                      <motion.span
                        initial={false}
                        animate={{ opacity: filled ? 1 : 0 }}
                        transition={{ duration: 0.6, delay: filled ? 0.5 : 0 }}
                      >
                        A proposal for our team, starting in January.
                      </motion.span>
                    </p>
                  </div>
                  <span
                    className={cn(
                      'mt-1 justify-self-start rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-500',
                      filled
                        ? 'bg-brand text-on-brand shadow-[0_0_0_3px_rgb(168_230_191/0.6)]'
                        : 'bg-canvas-2 text-ink-3',
                    )}
                  >
                    Send enquiry
                  </span>
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div key="list" {...appear} className="grid min-w-0 gap-4">
              <Card title="New enquiries" aside={<Chip tone="mint">1 new</Chip>}>
                <motion.div layout className="grid [&>*]:min-w-0">
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="mb-1.5 flex items-center gap-3 rounded-[12px] bg-[#edf8f1] p-2.5 shadow-[inset_3px_0_0_var(--accent-strong)]"
                  >
                    <Avatar initials={CUSTOMER.initials} tone="mint" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold">
                        {CUSTOMER.name} · {CUSTOMER.company}
                      </p>
                      <p className="truncate text-[11px] text-ink-3">
                        First source: Website form · Search · team plans
                      </p>
                    </div>
                    <span className="tnum text-[10.5px] text-ink-3">10:42</span>
                  </motion.div>
                  {[
                    ['RD', 'Rohan Desai', 'Partner referrals'],
                    ['MK', 'Meera Kapoor', 'Expo stall'],
                  ].map(([initials, name, source]) => (
                    <motion.div
                      layout
                      key={name}
                      className="flex items-center gap-3 border-b border-line-soft py-2 last:border-0"
                    >
                      <Avatar initials={initials ?? ''} />
                      <p className="min-w-0 flex-1 truncate text-[12.5px] font-semibold">{name}</p>
                      <Chip>{source}</Chip>
                    </motion.div>
                  ))}
                </motion.div>
              </Card>
              <Card
                title="Source performance"
                aside={<span className="text-[10.5px] text-ink-3">This month</span>}
              >
                <ul className="grid gap-2 text-[12px]">
                  {[
                    { label: 'Website form', value: counted ? 22 : 21, on: true },
                    { label: 'Partner referrals', value: 16 },
                    { label: 'Expo stall', value: 12 },
                  ].map((s) => (
                    <li
                      key={s.label}
                      className="grid grid-cols-[110px_1fr_28px] items-center gap-2"
                    >
                      <span className={cn('font-semibold', s.on ? 'text-ink' : 'text-ink-2')}>
                        {s.label}
                      </span>
                      <span className="h-1.5 rounded-full bg-canvas-2">
                        <motion.span
                          className={cn(
                            'block h-full rounded-full',
                            s.on && counted ? 'bg-accent-strong' : 'bg-step-1',
                          )}
                          initial={false}
                          animate={{ width: `${(s.value / 24) * 100}%` }}
                          transition={{ duration: 0.8, ease: EASE }}
                        />
                      </span>
                      <span className="tnum text-right font-semibold">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── 02 Engage ──────────────────────────────────────────────────────────── */

const DRAFT =
  'Thanks, Ananya! Happy to put a proposal together for 40 people starting in January. Could we do a 20-minute call on Thursday at 11?';

export function EngageStage({ step }: { step: number }) {
  const summarised = step >= 1;
  const drafted = step === 2;
  const sent = step >= 3;
  return (
    <div className="grid h-full gap-4 @[700px]:grid-cols-[150px_minmax(0,1fr)_minmax(0,0.9fr)]">
      <ul className="hidden content-start gap-1 @[700px]:grid">
        {[
          {
            name: CUSTOMER.name,
            preview: 'Could you share a proposal…',
            unread: !sent,
            active: true,
          },
          { name: 'Rohan Desai', preview: 'Is next week possible?' },
          { name: 'Meera Kapoor', preview: 'Thanks, received.' },
          { name: 'Vikram Shah', preview: 'Sending the details now' },
        ].map((c) => (
          <li
            key={c.name}
            className={cn(
              'rounded-[12px] p-2.5',
              c.active && 'bg-surface shadow-[0_0_0_1px_var(--line-soft)]',
            )}
          >
            <p className="flex items-center gap-1.5 truncate text-[12px] font-semibold">
              {c.unread ? (
                <span className="size-1.5 shrink-0 rounded-full bg-accent-strong" />
              ) : null}
              {c.name}
            </p>
            <p className="truncate text-[11px] text-ink-3">{c.preview}</p>
          </li>
        ))}
      </ul>

      <Card className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5 border-b border-line-soft pb-3">
          <Avatar initials={CUSTOMER.initials} tone="mint" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">{CUSTOMER.name}</p>
            <p className="truncate text-[11px] text-ink-3">
              {CUSTOMER.company} · first came from {CUSTOMER.source}
            </p>
          </div>
        </div>
        <Bubble from="them" time="10:42">
          Hi — we&rsquo;re a team of 40 and want to get started in January. Could you share a
          proposal and your earliest availability?
        </Bubble>
        <AnimatePresence initial={false}>
          {sent ? (
            <motion.div key="sent" {...appear} className="grid">
              <Bubble from="us" time="10:46" by={`${OWNER.first} · approved from a suggestion`}>
                {DRAFT}
              </Bubble>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Card>

      <Card
        title="AI sales assistant"
        aside={<Icon name="assistant" size={15} className="text-ink-3" />}
        className="flex flex-col"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!summarised ? (
            <motion.p key="wait" {...appear} className="text-[12px] leading-relaxed text-ink-3">
              Reading the conversation…
            </motion.p>
          ) : (
            <motion.div key="summary" layout {...appear} className="grid gap-2.5">
              <div className="rounded-[12px] bg-canvas p-3">
                <p className="text-[11px] font-semibold text-ink-3">Summary</p>
                <p className="mt-1 text-[12.5px] leading-snug">
                  Wants a proposal for 40 people, starting in January.
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Chip tone="verified">Proposal request</Chip>
                  <Chip tone="attention">Ask: budget window</Chip>
                </div>
              </div>
              <AnimatePresence mode="popLayout" initial={false}>
                {drafted ? (
                  <motion.div
                    key="draft"
                    {...appear}
                    className="rounded-[12px] p-3 shadow-[inset_0_0_0_1px_var(--line)]"
                  >
                    <p className="text-[11px] font-semibold text-ink-3">
                      Suggested reply · review before sending
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-ink-2">{DRAFT}</p>
                    <div className="mt-2.5 flex justify-end gap-2 text-[11px] font-semibold">
                      <span className="rounded-full px-3 py-1.5 text-ink-2 shadow-ring">Edit</span>
                      <span className="rounded-full bg-brand px-3 py-1.5 text-on-brand shadow-[0_0_0_3px_rgb(168_230_191/0.6)]">
                        Approve &amp; send
                      </span>
                    </div>
                  </motion.div>
                ) : sent ? (
                  <motion.p
                    key="done"
                    {...appear}
                    className="flex items-start gap-2 rounded-[12px] bg-verified-soft p-3 text-[11.5px] font-semibold text-verified"
                  >
                    <Icon name="user" size={14} className="mt-px shrink-0" />
                    {OWNER.first} reviewed and sent this reply. Nothing is sent without a person.
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}

/* ── 03 Convert ─────────────────────────────────────────────────────────── */

const COLUMNS = ['Replied', 'Qualified', 'Proposal', 'Won'] as const;
const OTHERS: Record<(typeof COLUMNS)[number], string[]> = {
  Replied: ['Rohan Desai', 'Ira Menon'],
  Qualified: ['Meera Kapoor'],
  Proposal: ['Vikram Shah'],
  Won: ['Northfield'],
};

export function ConvertStage({ step }: { step: number }) {
  const column = step >= 2 ? 'Won' : step >= 1 ? 'Proposal' : 'Qualified';
  const stage: number = step >= 2 ? 4 : step >= 1 ? 3 : 2;
  const items: {
    key: string;
    on: boolean;
    icon: IconName;
    title: string;
    detail: string;
    badge: ReactNode;
  }[] = [
    {
      key: 'task',
      on: true,
      icon: 'clock',
      title: 'Follow up: call on Thursday, 11:00',
      detail: `Owner ${OWNER.name}`,
      badge: <Chip tone={step >= 1 ? 'verified' : 'attention'}>{step >= 1 ? 'Done' : 'Due'}</Chip>,
    },
    {
      key: 'quote',
      on: step >= 1,
      icon: 'note',
      title: `Quotation ${QUOTE.id} · ${formatINR(QUOTE.total)}`,
      detail: 'Onboarding + annual plan',
      badge: (
        <Chip tone={step >= 2 ? 'verified' : 'attention'}>{step >= 2 ? 'Accepted' : 'Sent'}</Chip>
      ),
    },
    {
      key: 'booking',
      on: step >= 3,
      icon: 'bookings',
      title: 'Onboarding session · Mon, 10:00',
      detail: 'Bookings are optional — use them if you schedule work',
      badge: <Chip>Optional</Chip>,
    },
    {
      key: 'payment',
      on: step >= 4,
      icon: 'payments',
      title: `Payment request · ${formatINR(PAYMENT.amount)}`,
      detail: 'Advance on the accepted quotation',
      badge: <Chip tone="attention">Requested</Chip>,
    },
  ];
  return (
    <div className="grid h-full gap-4 @[700px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <Card title="Pipeline" aside={<Chip>5 open</Chip>}>
        <div className="grid grid-cols-4 gap-2">
          {COLUMNS.map((col) => (
            <div key={col} className="min-w-0 rounded-[12px] bg-canvas p-1.5">
              <p className="truncate px-1 pb-1.5 text-[10.5px] font-semibold text-ink-3">{col}</p>
              <div className="grid gap-1.5">
                {column === col ? (
                  <motion.div
                    layoutId="convert-kaveri"
                    transition={{ duration: 0.7, ease: EASE }}
                    className="rounded-[9px] bg-surface p-2 shadow-[0_0_0_1.5px_var(--accent-strong),0_8px_18px_-10px_rgb(17_28_45/0.4)]"
                  >
                    <p className="truncate text-[11px] font-semibold text-accent-strong">
                      {CUSTOMER.company}
                    </p>
                    <p className="tnum truncate text-[10px] text-ink-3">{formatINR(QUOTE.total)}</p>
                  </motion.div>
                ) : null}
                {OTHERS[col].map((name) => (
                  <div
                    key={name}
                    className="rounded-[9px] bg-surface p-2 shadow-[0_0_0_1px_var(--line-soft)]"
                  >
                    <p className="truncate text-[11px] font-semibold">{name}</p>
                    <p className="truncate text-[10px] text-ink-3">&nbsp;</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card
        title={CUSTOMER.company}
        aside={
          <span className="flex items-center gap-2 text-[11px] font-semibold">
            <ThreadIndicator steps={LEAD_STAGES} current={stage} />
            {LEAD_STAGES[stage]?.label}
          </span>
        }
      >
        <motion.ul layout className="grid gap-2 [&>*]:min-w-0">
          <AnimatePresence initial={false}>
            {items
              .filter((i) => i.on)
              .map((i) => (
                <motion.li
                  key={i.key}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex min-w-0 items-center gap-2.5 rounded-[12px] bg-canvas p-2.5"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-ink-2 shadow-ring">
                    <Icon name={i.icon} size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold">{i.title}</span>
                    <span className="block truncate text-[10.5px] text-ink-3">{i.detail}</span>
                  </span>
                  {i.badge}
                </motion.li>
              ))}
          </AnimatePresence>
        </motion.ul>
      </Card>
    </div>
  );
}

/* ── 04 Automate ────────────────────────────────────────────────────────── */

export function AutomateStage({ step }: { step: number }) {
  const at = step <= 0 ? -1 : step === 1 ? 0 : step === 2 ? 1 : 2;
  const nodes = [
    {
      kind: 'When',
      title: 'A customer hasn’t heard back in 24 hours',
      detail: step >= 1 ? 'Kaveri Labs · last reply 24 h ago' : 'Trigger',
    },
    {
      kind: 'If',
      title: 'Opportunity value is greater than ₹1,00,000',
      detail: step >= 2 ? `${formatINR(QUOTE.total)} — condition met` : 'Condition',
    },
  ] as const;
  return (
    <div className="grid h-full gap-4 @[700px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
      <Card
        title="Follow-up reminder"
        aside={<Chip tone="verified">Active</Chip>}
        className="relative"
      >
        <div className="relative grid gap-3 pl-6">
          <span aria-hidden="true" className="absolute top-4 bottom-10 left-[9px] w-px bg-line" />
          <motion.span
            aria-hidden="true"
            className="absolute left-[9px] w-px origin-top bg-accent-strong"
            style={{ top: 16 }}
            initial={false}
            animate={{ height: at < 0 ? 0 : at === 0 ? 8 : at === 1 ? '45%' : 'calc(100% - 56px)' }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          {nodes.map((n, i) => (
            <div key={n.kind} className="relative">
              <span
                className={cn(
                  'absolute top-3.5 -left-6 grid size-[19px] place-items-center rounded-full border-2 bg-surface transition-colors duration-500',
                  at >= i ? 'border-accent-strong' : 'border-line',
                )}
              >
                {at > i || (at === i && i === 1) ? (
                  <Icon name="check" size={11} className="text-accent-strong" />
                ) : null}
                {at === i && i === 0 ? (
                  <span className="size-2 rounded-full bg-accent-strong" />
                ) : null}
              </span>
              <div
                className={cn(
                  'rounded-[12px] p-3 transition-colors duration-500',
                  at === i ? 'bg-[#edf8f1]' : 'bg-canvas',
                )}
              >
                <p className="text-[10.5px] font-bold tracking-[0.1em] text-ink-3 uppercase">
                  {n.kind}
                </p>
                <p className="mt-0.5 text-[12.5px] font-semibold">{n.title}</p>
                <p
                  className={cn(
                    'mt-0.5 text-[11px]',
                    at >= i ? 'font-semibold text-accent-strong' : 'text-ink-3',
                  )}
                >
                  {n.detail}
                </p>
              </div>
            </div>
          ))}
          <div className="relative">
            <span
              className={cn(
                'absolute top-3.5 -left-6 grid size-[19px] place-items-center rounded-full border-2 bg-surface transition-colors duration-500',
                at >= 2 ? 'border-accent-strong' : 'border-line',
              )}
            >
              {at >= 2 ? <Icon name="check" size={11} className="text-accent-strong" /> : null}
            </span>
            <p className="pt-2 pb-1.5 text-[10.5px] font-bold tracking-[0.1em] text-ink-3 uppercase">
              Then
            </p>
            <div className="grid gap-2 @[460px]:grid-cols-2">
              {[
                {
                  icon: 'note' as IconName,
                  title: 'Create a follow-up task',
                  detail: 'For the opportunity owner',
                },
                { icon: 'bell' as IconName, title: 'Notify the team', detail: 'In GrowthOS' },
              ].map((a) => (
                <div
                  key={a.title}
                  className={cn(
                    'flex items-center gap-2.5 rounded-[12px] p-3 transition-colors duration-500',
                    at >= 2 ? 'bg-[#edf8f1]' : 'bg-canvas',
                  )}
                >
                  <Icon name={a.icon} size={15} className="shrink-0 text-ink-2" />
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold">{a.title}</span>
                    <span className="block text-[10.5px] text-ink-3">{a.detail}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid min-w-0 content-start gap-4">
        <Card
          title="Run history"
          aside={<span className="text-[10.5px] text-ink-3">Simulated</span>}
        >
          <motion.ul layout className="grid">
            <AnimatePresence initial={false}>
              {step >= 3 ? (
                <motion.li
                  key="new"
                  layout
                  {...appear}
                  className="mb-1 rounded-[10px] bg-[#edf8f1] p-2.5"
                >
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-accent-strong">
                    <Icon name="check" size={12} /> Just now · {CUSTOMER.company}
                  </p>
                  <p className="text-[11px] text-ink-2">
                    Task created for {OWNER.first} · team notified
                  </p>
                </motion.li>
              ) : null}
            </AnimatePresence>
            {[
              ['Yesterday · Shah Interiors', 'Task created for Arjun'],
              ['Monday · Desai Logistics', 'Skipped — value below ₹1,00,000'],
            ].map(([when, what]) => (
              <motion.li layout key={when} className="border-b border-line-soft py-2 last:border-0">
                <p className="text-[11.5px] font-semibold">{when}</p>
                <p className="text-[11px] text-ink-3">{what}</p>
              </motion.li>
            ))}
          </motion.ul>
        </Card>
        <Card title="Templates">
          <div className="flex flex-wrap gap-1.5">
            {[
              'New enquiry acknowledgement',
              'Follow-up reminder',
              'Outstanding payment reminder',
              'Human review escalation',
            ].map((t) => (
              <Chip key={t} tone={t === 'Follow-up reminder' ? 'mint' : 'neutral'}>
                {t}
              </Chip>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── 05 Intelligence ────────────────────────────────────────────────────── */

const TONES = {
  professional:
    'Hello Ananya, thank you for your enquiry. Our team plan suits 40 people, and onboarding takes about two weeks. May we schedule a call to confirm the details?',
  warm: 'Hi Ananya — lovely to hear from you! Our team plan is a great fit for 40 people, and onboarding usually takes about two weeks. Shall we find a time to chat this week?',
} as const;

export function IntelligenceStage({ step }: { step: number }) {
  const warm = step >= 1;
  const asked = step >= 2;
  const handedOff = step >= 3;
  return (
    <div className="grid h-full gap-4 @[700px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="grid min-w-0 content-start gap-4">
        <Card title="Knowledge" aside={<Chip>3 published</Chip>}>
          <ul className="grid gap-1.5 text-[12px]">
            {[
              [
                'Services & pricing',
                'Team plans',
                'For teams of 10–100 · onboarding in about two weeks',
                true,
              ],
              ['Policies', 'Discounts', 'Discounts and refunds are agreed by a person', false],
              ['FAQ', 'Getting started', 'What happens in the first week', false],
            ].map(([cat, title, body, fresh]) => (
              <li
                key={String(title)}
                className={cn(
                  'rounded-[10px] p-2.5',
                  fresh && step === 0 ? 'bg-[#edf8f1]' : 'bg-canvas',
                )}
              >
                <p className="text-[10.5px] text-ink-3">{cat}</p>
                <p className="font-semibold">{title}</p>
                <p className="truncate text-[11px] text-ink-3">{body}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Assistant">
          <div className="grid gap-3 text-[12px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-3">Tone</span>
              <span className="relative flex rounded-full bg-canvas p-0.5">
                {(['professional', 'warm'] as const).map((t) => {
                  const on = (t === 'warm') === warm;
                  return (
                    <span
                      key={t}
                      className={cn(
                        'relative rounded-full px-3 py-1 text-[11px] font-semibold capitalize',
                        on ? 'text-on-brand' : 'text-ink-2',
                      )}
                    >
                      {on ? (
                        <motion.span
                          layoutId="tone-pill"
                          transition={{ duration: 0.45, ease: EASE }}
                          className="absolute inset-0 rounded-full bg-brand"
                        />
                      ) : null}
                      <span className="relative">{t}</span>
                    </span>
                  );
                })}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-3">Languages</span>
              <span className="font-semibold">English · Hindi</span>
            </div>
            <div>
              <p className="text-ink-3">Hand over to a person when</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {['Discounts or refunds', 'Complaints', 'Low confidence'].map((r) => (
                  <Chip
                    key={r}
                    tone={handedOff && r === 'Discounts or refunds' ? 'attention' : 'neutral'}
                  >
                    {r}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card
        title="Suggestion preview"
        aside={<span className="text-[10.5px] text-ink-3">Proposal only</span>}
        className="flex flex-col gap-3"
      >
        <Bubble from="them" time="10:42">
          We&rsquo;re a team of 40 starting in January. What would you recommend?
        </Bubble>
        <div className="rounded-[12px] p-3 shadow-[inset_0_0_0_1px_var(--line)]">
          <p className="text-[11px] font-semibold text-ink-3">
            Suggested reply · {warm ? 'Warm' : 'Professional'}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={warm ? 'w' : 'p'}
              {...appear}
              className="mt-1 text-[12px] leading-relaxed text-ink-2"
            >
              {warm ? TONES.warm : TONES.professional}
            </motion.p>
          </AnimatePresence>
          <p className="mt-2 text-[10.5px] text-ink-3">Based on: Team plans · Getting started</p>
        </div>
        <AnimatePresence initial={false}>
          {asked ? (
            <motion.div key="ask" {...appear} className="grid gap-3">
              <Bubble from="them" time="10:51">
                Is there a discount if we pay for the year upfront?
              </Bubble>
              <AnimatePresence mode="popLayout" initial={false}>
                {handedOff ? (
                  <motion.div
                    key="handoff"
                    {...appear}
                    className="flex items-start gap-2.5 rounded-[12px] bg-attention-soft p-3"
                  >
                    <Icon name="user" size={15} className="mt-0.5 shrink-0 text-attention" />
                    <div>
                      <p className="text-[12px] font-semibold text-attention">
                        No reply drafted — handed to {OWNER.first}
                      </p>
                      <p className="text-[11px] text-ink-2">
                        Your rule: discounts and refunds are agreed by a person.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.p key="think" {...appear} className="text-[11.5px] text-ink-3">
                    Checking your rules…
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Card>
    </div>
  );
}

/* ── 06 Measure ─────────────────────────────────────────────────────────── */

const LADDER = [
  {
    key: 'potential',
    label: 'Potential',
    note: 'Open quotations',
    values: [615000, 375000, 375000, 375000],
  },
  {
    key: 'accepted',
    label: 'Accepted, not yet paid',
    note: 'Quotations customers said yes to',
    values: [110000, 350000, 230000, 230000],
  },
  {
    key: 'recorded',
    label: 'Recorded, not verified',
    note: 'Payments waiting for a check',
    values: [64000, 64000, 184000, 64000],
  },
] as const;

export function MeasureStage({ step }: { step: number }) {
  const s = Math.max(0, Math.min(3, step));
  const verified = s >= 3 ? 1840000 : 1720000;
  const token = s === 0 ? 'potential' : s === 1 ? 'accepted' : s === 2 ? 'recorded' : 'verified';
  const tokenLabel =
    s <= 1
      ? `${CUSTOMER.company} · ${formatINR(QUOTE.total)}`
      : `${CUSTOMER.company} · ${formatINR(PAYMENT.amount)}`;
  const tokenEl = (
    <motion.span
      layoutId="measure-token"
      transition={{ duration: 0.7, ease: EASE }}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-on-brand"
    >
      <span className="size-1.5 rounded-full bg-accent" />
      {tokenLabel}
    </motion.span>
  );
  return (
    <div className="grid h-full gap-4 @[700px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <Card
        title="Money this month"
        aside={<span className="text-[10.5px] text-ink-3">Never blended</span>}
      >
        <ul className="grid gap-2">
          {LADDER.map((row) => (
            <li key={row.key} className="flex items-center gap-3 rounded-[12px] bg-canvas p-3">
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold">{row.label}</p>
                <p className="truncate text-[10.5px] text-ink-3">{row.note}</p>
              </div>
              {token === row.key ? tokenEl : null}
              <span className="display-figure w-[92px] text-right text-[17px]">
                <AnimatedINR value={row.values[s] ?? 0} />
              </span>
            </li>
          ))}
          <li className="rounded-[14px] bg-brand p-4 text-on-brand">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[12px] font-semibold text-verified-on-brand">
                  <Icon name="seal" size={14} /> Verified revenue
                </p>
                <p className="text-[10.5px] text-on-brand-2">
                  The only figure that counts as revenue
                </p>
              </div>
              {token === 'verified' ? tokenEl : null}
            </div>
            <p className="display-figure mt-2 text-[34px] leading-none">
              <AnimatedINR value={verified} />
            </p>
          </li>
        </ul>
      </Card>

      <div className="grid min-w-0 content-start gap-4">
        <Card title="Verified revenue by source">
          <ul className="grid gap-2 text-[12px]">
            {[
              { label: 'Website form', value: s >= 3 ? 520000 : 400000, on: true },
              { label: 'Referral', value: 460000 },
              { label: 'Google Search', value: 390000 },
            ].map((r) => (
              <li key={r.label}>
                <div className="flex justify-between">
                  <span className={cn('font-semibold', r.on && s >= 3 && 'text-accent-strong')}>
                    {r.label}
                  </span>
                  <span className="tnum font-semibold">{formatINR(r.value)}</span>
                </div>
                <span className="mt-1 block h-1.5 rounded-full bg-canvas-2">
                  <motion.span
                    className={cn(
                      'block h-full rounded-full',
                      r.on && s >= 3 ? 'bg-accent-strong' : 'bg-step-2',
                    )}
                    initial={false}
                    animate={{ width: `${(r.value / 520000) * 100}%` }}
                    transition={{ duration: 0.8, ease: EASE }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Conversion this month">
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {[
              ['Enquired', '64'],
              ['Won', '11'],
              ['Paid & verified', s >= 3 ? '9' : '8'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[10px] bg-canvas p-2.5">
                <p className="text-ink-3">{k}</p>
                <p className="display-figure text-[20px]">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-[10px] p-2.5 text-[11px] shadow-[inset_0_0_0_1px_var(--line)]">
            <span className="text-ink-3">{PAYMENT.label}</span>
            <VerificationStatus
              verified={s >= 3}
              unverifiedLabel={s >= 2 ? 'Recorded' : 'Not yet paid'}
              className="text-[11px]"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

export const STAGES: Record<PillarId, (props: { step: number }) => ReactNode> = {
  acquire: AcquireStage,
  engage: EngageStage,
  convert: ConvertStage,
  automate: AutomateStage,
  intelligence: IntelligenceStage,
  measure: MeasureStage,
};
