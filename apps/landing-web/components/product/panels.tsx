import { Icon, type IconName } from '@krinly/ui/components/icon';
import { formatINR } from '@krinly/ui/lib/format';
import { cn } from '@krinly/ui/lib/utils';
import { VerificationStatus } from '@krinly/ui/patterns/money';
import { ThreadIndicator } from '@krinly/ui/patterns/thread';
import type { ReactNode } from 'react';
import { AnimatedINR } from './animated-inr';
import {
  acceptedUnpaid,
  CUSTOMER,
  LEAD_STAGES,
  leadStage,
  OWNER,
  PAYMENT,
  QUOTE,
  recordedNotVerified,
  type Step,
  verifiedRevenue,
} from './journey';

/*
 * Five product panels, one per capability, each a lightweight composition of the matching
 * merchant-web module (Acquisition, Inbox + AI assistant, Leads, Quotations, Growth). Each takes
 * the journey `step` and shows what that module would show at that moment. State changes are CSS
 * transitions keyed off data attributes, so they run identically forwards and backwards.
 */

const EASE = 'transition-all duration-700 ease-site';

/** Collapses to nothing until `on`; expands and fades in when it becomes true. */
export function Reveal({
  on,
  children,
  className,
}: {
  on: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-on={on}
      className={cn(
        'grid grid-rows-[0fr] opacity-0 data-[on=true]:grid-rows-[1fr] data-[on=true]:opacity-100',
        'transition-[grid-template-rows,opacity] duration-700 ease-site',
        className,
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

export function Avatar({
  initials,
  tone = 'neutral',
}: {
  initials: string;
  tone?: 'neutral' | 'mint';
}) {
  return (
    <span
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold',
        tone === 'mint' ? 'bg-accent text-brand' : 'bg-canvas-2 text-ink-2',
      )}
    >
      {initials}
    </span>
  );
}

export function Chip({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'mint' | 'attention' | 'verified';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap',
        tone === 'neutral' && 'bg-canvas-2 text-ink-2',
        tone === 'mint' && 'bg-accent text-brand',
        tone === 'attention' && 'bg-attention-soft text-attention',
        tone === 'verified' && 'bg-verified-soft text-verified',
      )}
    >
      {children}
    </span>
  );
}

export function PanelFrame({
  icon,
  module,
  crumb,
  children,
  className,
}: {
  icon: IconName;
  module: string;
  crumb: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        '@container flex h-full w-full flex-col overflow-hidden rounded-[22px] bg-surface text-left text-ink antialiased',
        'shadow-[0_50px_100px_-40px_rgb(0_0_0/0.75),0_0_0_1px_rgb(17_28_45/0.06)]',
        className,
      )}
    >
      <div className="flex items-center gap-2.5 border-b border-line-soft px-5 py-3.5">
        <span className="grid size-7 place-items-center rounded-full bg-brand text-accent">
          <Icon name={icon} size={15} />
        </span>
        <span className="font-display text-[14.5px] font-semibold tracking-tight">{module}</span>
        <span className="truncate text-[12px] text-ink-3">· {crumb}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-5">{children}</div>
    </div>
  );
}

/* ── 01 Acquisition ─────────────────────────────────────────────────────── */

const RECENT = [
  { name: 'Rohan Desai', initials: 'RD', source: 'Referral', time: '9:58' },
  { name: 'Meera Kapoor', initials: 'MK', source: 'Google Search', time: '9:31' },
  { name: 'Vikram Shah', initials: 'VS', source: 'Events', time: '8:47' },
];

export function AcquisitionPanel({ step }: { step: Step }) {
  const arrived = step >= 1;
  const sources = [
    { label: 'Website form', count: arrived ? 22 : 21, active: true },
    { label: 'Referral', count: 16 },
    { label: 'Google Search', count: 15 },
  ];
  return (
    <PanelFrame icon="megaphone" module="Acquisition" crumb="New enquiries">
      <div className="flex items-center justify-between">
        <p className="font-display text-[17px] font-semibold tracking-tight">
          Today&rsquo;s enquiries
        </p>
        <Chip>{arrived ? 4 : 3} new</Chip>
      </div>
      <div className="grid">
        <Reveal on={arrived}>
          <div className="mb-2 flex items-center gap-3 rounded-[14px] bg-[#edf8f1] p-3 shadow-[inset_3px_0_0_var(--accent-strong)]">
            <Avatar initials={CUSTOMER.initials} tone="mint" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-semibold">{CUSTOMER.name}</p>
              <p className="truncate text-[11.5px] text-ink-3">
                {CUSTOMER.company} · proposal for {CUSTOMER.teamSize}
              </p>
            </div>
            <div className="grid justify-items-end gap-1">
              <Chip tone="mint">New</Chip>
              <span className="tnum text-[11px] text-ink-3">10:42</span>
            </div>
          </div>
        </Reveal>
        <ul className="grid">
          {RECENT.map((r) => (
            <li
              key={r.name}
              className="flex items-center gap-3 border-b border-line-soft py-2.5 last:border-0"
            >
              <Avatar initials={r.initials} />
              <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">{r.name}</span>
              <Chip>{r.source}</Chip>
              <span className="tnum w-9 text-right text-[11px] text-ink-3">{r.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto rounded-[16px] bg-canvas p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold text-ink-3">Source attribution</p>
          <span
            data-on={arrived}
            className={cn(
              'text-[11.5px] font-semibold text-accent-strong opacity-0 data-[on=true]:opacity-100',
              EASE,
            )}
          >
            Recorded by the form
          </span>
        </div>
        <p
          data-on={arrived}
          className={cn(
            'mt-1 text-[13px] leading-snug text-ink-2 opacity-40 data-[on=true]:opacity-100',
            EASE,
          )}
        >
          {arrived ? (
            <>
              <span className="font-semibold text-ink">{CUSTOMER.name}</span> first came from the{' '}
              <span className="font-semibold text-ink">{CUSTOMER.source}</span> ·{' '}
              {CUSTOMER.campaign}
            </>
          ) : (
            'Every enquiry keeps the source it first came from.'
          )}
        </p>
        <ul className="mt-3 grid gap-2">
          {sources.map((s) => (
            <li
              key={s.label}
              className="grid grid-cols-[104px_1fr_28px] items-center gap-2 text-[12px]"
            >
              <span className={cn('font-semibold', s.active ? 'text-ink' : 'text-ink-2')}>
                {s.label}
              </span>
              <span className="h-1.5 rounded-full bg-canvas-2">
                <span
                  className={cn(
                    'block h-full rounded-full transition-[width] duration-700 ease-site',
                    s.active && arrived ? 'bg-accent-strong' : 'bg-step-1',
                  )}
                  style={{ width: `${(s.count / 24) * 100}%` }}
                />
              </span>
              <span className="tnum text-right font-semibold">{s.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </PanelFrame>
  );
}

/* ── 02 Conversation + AI assistance ───────────────────────────────────── */

export function InboxPanel({ step }: { step: Step }) {
  const hers = step >= 2;
  const drafted = step === 2;
  const sent = step >= 3;
  const people = [
    ...(step >= 1
      ? [
          {
            name: CUSTOMER.name,
            initials: CUSTOMER.initials,
            preview: 'Could you share a proposal…',
            unread: !hers,
            selected: hers,
          },
        ]
      : []),
    {
      name: 'Rohan Desai',
      initials: 'RD',
      preview: 'Is next week possible?',
      unread: false,
      selected: !hers,
    },
    {
      name: 'Meera Kapoor',
      initials: 'MK',
      preview: 'Thanks, received.',
      unread: false,
      selected: false,
    },
  ];
  return (
    <PanelFrame icon="inbox" module="Inbox" crumb={hers ? CUSTOMER.name : 'Rohan Desai'}>
      <div className="grid min-h-0 flex-1 gap-4 @[460px]:grid-cols-[150px_1fr]">
        <ul className="hidden content-start gap-1 @[460px]:grid">
          {people.map((p) => (
            <li
              key={p.name}
              className={cn(
                'rounded-[12px] p-2.5 transition-colors duration-500',
                p.selected ? 'bg-canvas' : '',
              )}
            >
              <p className="flex items-center gap-1.5 truncate text-[12px] font-semibold">
                {p.unread ? (
                  <span className="size-1.5 shrink-0 rounded-full bg-accent-strong" />
                ) : null}
                {p.name}
              </p>
              <p className="truncate text-[11px] text-ink-3">{p.preview}</p>
            </li>
          ))}
        </ul>

        <div className="relative flex min-h-0 flex-col">
          {/* Rohan's thread until Ananya's conversation is opened. */}
          <div
            data-on={!hers}
            className={cn(
              'absolute inset-0 grid content-start gap-3 opacity-0 data-[on=true]:opacity-100',
              EASE,
              hers && 'pointer-events-none',
            )}
          >
            <Bubble from="them" time="9:58">
              Is next week possible for the walkthrough?
            </Bubble>
            <Bubble from="us" time="10:05" by={OWNER.first}>
              Yes — Tuesday or Wednesday both work.
            </Bubble>
            <Bubble from="them" time="10:11">
              Wednesday at 3 would be perfect. Can two of my colleagues join?
            </Bubble>
            <Bubble from="us" time="10:14" by={OWNER.first}>
              Of course. I&rsquo;ll send an invite for all three of you.
            </Bubble>
          </div>

          <div
            data-on={hers}
            className={cn('flex flex-col gap-3 opacity-0 data-[on=true]:opacity-100', EASE)}
          >
            <Bubble from="them" time="10:42">
              Hi — we&rsquo;re a team of 40 and want to get started in January. Could you share a
              proposal and your earliest availability?
            </Bubble>

            <Reveal on={sent}>
              <Bubble from="us" time="10:46" by={`${OWNER.first} · approved from a suggestion`}>
                Thanks, Ananya! Happy to put a proposal together for 40 people starting in January.
                Could we do a 20-minute call on Thursday at 11?
              </Bubble>
            </Reveal>

            <Reveal on={drafted}>
              <div className="rounded-[16px] bg-canvas p-3.5 shadow-[inset_0_0_0_1px_var(--line)]">
                <div className="flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-full bg-surface text-ink-2 shadow-ring">
                    <Icon name="assistant" size={13} />
                  </span>
                  <p className="text-[12px] font-semibold">Suggested reply</p>
                  <span className="ml-auto text-[10.5px] text-ink-3">
                    Proposal · review before sending
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-2">
                  Thanks, Ananya! Happy to put a proposal together for 40 people starting in
                  January. Could we do a 20-minute call on Thursday at 11?
                </p>
                <p className="mt-2 text-[10.5px] text-ink-3">Based on: Team plans · Availability</p>
                <div className="mt-3 flex justify-end gap-2 text-[11.5px] font-semibold">
                  <span className="rounded-full px-3 py-1.5 text-ink-2 shadow-ring">Edit</span>
                  <span className="rounded-full bg-brand px-3 py-1.5 text-on-brand shadow-[0_0_0_3px_rgb(168_230_191/0.6)]">
                    Approve &amp; send
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal on={sent}>
              <p className="flex items-center gap-2 rounded-[12px] bg-verified-soft px-3 py-2 text-[11.5px] font-semibold text-verified">
                <Icon name="user" size={14} /> {OWNER.first} reviewed and sent this reply. Nothing
                is sent without a person.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

export function Bubble({
  from,
  time,
  by,
  children,
}: {
  from: 'them' | 'us';
  time: string;
  by?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'grid max-w-[92%] gap-1',
        from === 'us' ? 'justify-self-end' : 'justify-self-start',
      )}
    >
      <p
        className={cn(
          'rounded-[16px] px-3.5 py-2.5 text-[12.5px] leading-relaxed',
          from === 'us'
            ? 'rounded-br-[6px] bg-brand text-on-brand'
            : 'rounded-bl-[6px] bg-canvas text-ink',
        )}
      >
        {children}
      </p>
      <p className={cn('text-[10.5px] text-ink-3', from === 'us' && 'text-right')}>
        {by ? `${by} · ` : ''}
        {time}
      </p>
    </div>
  );
}

/* ── 03 Relationship / qualification ───────────────────────────────────── */

const OTHER_LEADS = [
  { name: 'Vikram Shah', company: 'Shah Interiors', stage: 3, value: 'Proposal sent' },
  { name: 'Meera Kapoor', company: 'Kapoor & Sons', stage: 2, value: 'Call on Friday' },
  { name: 'Rohan Desai', company: 'Desai Logistics', stage: 1, value: 'Waiting on reply' },
];

export function LeadPanel({ step }: { step: Step }) {
  const qualified = step >= 4;
  const stage = leadStage(step);
  return (
    <PanelFrame icon="leads" module="Leads" crumb={qualified ? CUSTOMER.name : 'Pipeline'}>
      <Reveal on={qualified}>
        <div className="rounded-[18px] bg-canvas p-4">
          <div className="flex items-center gap-3">
            <Avatar initials={CUSTOMER.initials} tone="mint" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[16px] font-semibold tracking-tight">
                {CUSTOMER.name}
              </p>
              <p className="text-[11.5px] text-ink-3">
                {CUSTOMER.company} · first came from {CUSTOMER.source}
              </p>
            </div>
            <Chip tone="verified">{LEAD_STAGES[stage]?.label}</Chip>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[12px] @[440px]:grid-cols-3">
            {[
              ['Team size', CUSTOMER.teamSize],
              ['Wants to start', CUSTOMER.start],
              ['Owner', OWNER.name],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-ink-3">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center gap-3 rounded-[12px] bg-surface p-3 shadow-ring">
            <span className="grid size-8 place-items-center rounded-full bg-attention-soft text-attention">
              <Icon name="clock" size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-ink-3">Next action</p>
              <p className="truncate text-[12.5px] font-semibold">
                Send proposal after Thursday&rsquo;s call
              </p>
            </div>
            <span className="text-[11px] text-ink-3">{OWNER.first}</span>
          </div>
        </div>
      </Reveal>

      <div>
        <p className="mb-1 text-[12px] font-semibold text-ink-3">Open opportunities</p>
        <ul className="grid">
          {step >= 1 ? (
            <LeadRow
              name={CUSTOMER.name}
              company={CUSTOMER.company}
              stage={stage}
              note={qualified ? 'Qualified by Arjun' : 'New enquiry'}
              highlight
            />
          ) : null}
          {OTHER_LEADS.map((l) => (
            <LeadRow
              key={l.name}
              name={l.name}
              company={l.company}
              stage={l.stage}
              note={l.value}
            />
          ))}
        </ul>
      </div>

      <dl className="mt-auto grid grid-cols-3 gap-2 rounded-[16px] bg-canvas p-3 text-[11.5px]">
        {[
          ['Open', step >= 1 ? 4 : 3],
          ['Qualified', qualified ? 3 : 2],
          ['Won this month', step >= 5 ? 12 : 11],
        ].map(([label, value]) => (
          <div key={label} className="px-1">
            <dt className="text-ink-3">{label}</dt>
            <dd className="display-figure text-[20px]">{value}</dd>
          </div>
        ))}
      </dl>
    </PanelFrame>
  );
}

function LeadRow({
  name,
  company,
  stage,
  note,
  highlight = false,
}: {
  name: string;
  company: string;
  stage: number;
  note: string;
  highlight?: boolean;
}) {
  return (
    <li className="flex items-center gap-3 border-b border-line-soft py-2.5 last:border-0">
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block truncate text-[13px] font-semibold',
            highlight && 'text-accent-strong',
          )}
        >
          {name}
        </span>
        <span className="block truncate text-[11px] text-ink-3">
          {company} · {note}
        </span>
      </span>
      <ThreadIndicator steps={LEAD_STAGES} current={stage} />
    </li>
  );
}

/* ── 04 Conversion ─────────────────────────────────────────────────────── */

export function QuotePanel({ step }: { step: Step }) {
  const sent = step >= 4;
  const accepted = step >= 5;
  return (
    <PanelFrame icon="note" module="Quotations" crumb={sent ? QUOTE.id : 'All quotations'}>
      <Reveal on={sent}>
        <div className="rounded-[18px] bg-canvas p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11.5px] font-semibold text-ink-3">Quotation {QUOTE.id}</p>
              <p className="font-display text-[16px] font-semibold tracking-tight">
                {CUSTOMER.company}
              </p>
            </div>
            <span className="relative grid">
              <span
                data-on={!accepted}
                className={cn(
                  'col-start-1 row-start-1 justify-self-end opacity-0 data-[on=true]:opacity-100',
                  EASE,
                )}
              >
                <Chip tone="attention">Sent · awaiting reply</Chip>
              </span>
              <span
                data-on={accepted}
                className={cn(
                  'col-start-1 row-start-1 justify-self-end opacity-0 data-[on=true]:opacity-100',
                  EASE,
                )}
              >
                <Chip tone="verified">
                  <Icon name="seal" size={12} /> Accepted
                </Chip>
              </span>
            </span>
          </div>
          <ul className="mt-3 grid gap-1.5 text-[12.5px]">
            <li className="flex justify-between">
              <span className="text-ink-2">Onboarding and setup</span>
              <span className="tnum">{formatINR(40000)}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-ink-2">Annual plan · {CUSTOMER.teamSize}</span>
              <span className="tnum">{formatINR(200000)}</span>
            </li>
            <li className="mt-1 flex justify-between border-t border-line pt-2 font-semibold">
              <span>Total</span>
              <span className="tnum">{formatINR(QUOTE.total)}</span>
            </li>
          </ul>
          <Reveal on={accepted}>
            <div className="mt-3 grid gap-2">
              <p className="flex items-center gap-2 text-[12px] text-ink-2">
                <Icon name="user" size={14} className="text-verified" /> Accepted by {CUSTOMER.name}{' '}
                · Thursday, 15:20
              </p>
              <p className="rounded-[10px] bg-surface px-3 py-2 text-[11.5px] leading-snug text-ink-3 shadow-ring">
                Accepted value is not revenue. It counts only once a payment is recorded and
                verified.
              </p>
            </div>
          </Reveal>
        </div>
      </Reveal>

      <div>
        <p className="mb-1 text-[12px] font-semibold text-ink-3">Recent quotations</p>
        <ul className="grid text-[12.5px]">
          {[
            { id: 'Q-1041', who: 'Shah Interiors', amount: 180000, status: 'Sent' },
            { id: 'Q-1039', who: 'Northfield Partners', amount: 95000, status: 'Accepted' },
          ].map((q) => (
            <li
              key={q.id}
              className="flex items-center gap-3 border-b border-line-soft py-2.5 last:border-0"
            >
              <span className="tnum w-14 text-[11px] text-ink-3">{q.id}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{q.who}</span>
              <span className="tnum">{formatINR(q.amount)}</span>
              <span className="w-16 text-right text-[11px] text-ink-3">{q.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex items-center justify-between rounded-[14px] bg-brand px-4 py-3 text-on-brand">
        <span className="text-[12px] text-on-brand-2">Lead stage</span>
        <span className="flex items-center gap-2 text-[12.5px] font-semibold">
          <ThreadIndicator steps={LEAD_STAGES} current={leadStage(step)} />
          {LEAD_STAGES[leadStage(step)]?.label}
        </span>
      </div>
    </PanelFrame>
  );
}

/* ── 05 Verified revenue ───────────────────────────────────────────────── */

// Cumulative verified revenue (lakhs) this month, before the journey's payment.
const MONTH = [0, 1.2, 2.6, 3.4, 5.1, 6.2, 7.9, 8.8, 10.4, 11.6, 12.9, 14.1, 15.3, 16.4, 17.2];

export function RevenuePanel({ step, animate = true }: { step: Step; animate?: boolean }) {
  const recorded = step >= 6;
  const verified = step >= 7;
  const revenue = verifiedRevenue(step);
  const pending = recordedNotVerified(step);
  const w = 460;
  const h = 110;
  const max = 20;
  const dx = w / MONTH.length;
  const y = (v: number) => h - (v / max) * h;
  const base = MONTH.map(
    (v, i) => `${i === 0 ? 'M' : 'L'}${(i * dx).toFixed(1)} ${y(v).toFixed(1)}`,
  ).join(' ');
  const lastX = (MONTH.length - 1) * dx;
  const last = MONTH[MONTH.length - 1] ?? 0;

  return (
    <PanelFrame icon="growth" module="Growth" crumb="Revenue intelligence">
      <div>
        <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-verified">
          <Icon name="seal" size={15} /> Verified revenue · this month
        </p>
        <p className="display-figure mt-1 text-[46px] leading-none">
          {animate ? <AnimatedINR value={revenue} /> : formatINR(revenue)}
        </p>
        <p
          data-on={verified}
          className={cn(
            'mt-2 text-[12.5px] font-semibold text-accent-strong opacity-0 data-[on=true]:opacity-100',
            EASE,
          )}
        >
          +{formatINR(PAYMENT.amount)} verified today · credited to {CUSTOMER.source}
        </p>
      </div>

      <svg
        viewBox={`0 -8 ${w} ${h + 16}`}
        className="h-[120px] w-full overflow-visible"
        aria-hidden="true"
      >
        {[0, 0.5, 1].map((t) => (
          <line key={t} x1="0" x2={w} y1={h * t} y2={h * t} stroke="var(--chart-grid)" />
        ))}
        <path d={base} fill="none" stroke="var(--chart-current)" strokeWidth="2.2" />
        <path
          d={`M${lastX.toFixed(1)} ${y(last).toFixed(1)} L${w} ${y(last + PAYMENT.amount / 100000).toFixed(1)}`}
          fill="none"
          stroke="var(--chart-current)"
          strokeWidth="2.2"
          strokeDasharray="60"
          strokeDashoffset={verified ? 0 : 60}
          className="transition-[stroke-dashoffset] duration-1000 ease-site"
        />
        <circle
          cx={verified ? w : lastX}
          cy={verified ? y(last + PAYMENT.amount / 100000) : y(last)}
          r="4.5"
          fill="var(--chart-current)"
          stroke="var(--surface)"
          strokeWidth="2"
          className="transition-all duration-1000 ease-site"
        />
      </svg>

      <Reveal on={recorded}>
        <div className="flex items-center gap-3 rounded-[16px] bg-canvas p-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-ink-2 shadow-ring">
            <Icon name="payments" size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold">
              {CUSTOMER.company} · {PAYMENT.label}
            </p>
            <p className="truncate text-[11px] text-ink-3">
              {PAYMENT.method} · recorded by {OWNER.first}
              {verified ? ` · checked by ${OWNER.first}` : ''}
            </p>
          </div>
          <div className="grid justify-items-end gap-0.5">
            <span className="tnum text-[13.5px] font-semibold">{formatINR(PAYMENT.amount)}</span>
            <VerificationStatus
              verified={verified}
              unverifiedLabel="Recorded"
              className="text-[11.5px]"
            />
          </div>
        </div>
      </Reveal>

      <div className="mt-auto grid grid-cols-2 gap-3 text-[12px]">
        <div className="rounded-[14px] bg-canvas p-3">
          <p className="flex items-center gap-1.5 text-ink-3">
            <span className="size-2 rounded-full bg-attention-dot" /> Recorded, not verified
          </p>
          <p className="display-figure mt-1 text-[18px]">{formatINR(pending)}</p>
        </div>
        <div className="rounded-[14px] bg-canvas p-3">
          <p className="text-ink-3">Accepted, not yet paid</p>
          <p className="display-figure mt-1 text-[18px]">{formatINR(acceptedUnpaid(step))}</p>
        </div>
      </div>
    </PanelFrame>
  );
}

export const PANELS = [AcquisitionPanel, InboxPanel, LeadPanel, QuotePanel, RevenuePanel] as const;
