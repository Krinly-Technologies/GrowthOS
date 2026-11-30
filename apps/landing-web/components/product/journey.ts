/**
 * One illustrative, industry-neutral customer journey, told the same way everywhere on the site.
 *
 * The demonstration is a pure function of `step`: every figure is derived, never accumulated, so
 * scrolling backwards and forwards can never count the payment twice. Nothing here talks to an
 * API, a payment provider or an AI model.
 */

/** 0 nothing yet · 1 enquiry · 2 reply drafted · 3 reply sent · 4 qualified · 5 offer accepted ·
 *  6 payment recorded · 7 payment verified. */
export type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const BUSINESS = { name: 'Meridian & Co.', initials: 'M' } as const;

export const CUSTOMER = {
  name: 'Ananya Iyer',
  initials: 'AI',
  company: 'Kaveri Labs',
  teamSize: '40 people',
  start: 'January',
  source: 'Website form',
  campaign: 'Search · team plans',
} as const;

export const OWNER = { name: 'Arjun Rao', first: 'Arjun', initials: 'AR' } as const;

export const QUOTE = { id: 'Q-1042', total: 240000 } as const;
export const PAYMENT = {
  amount: 120000,
  method: 'Bank transfer',
  label: 'Advance on Q-1042',
} as const;

/** Verified revenue this month before the journey's payment is verified. */
export const REVENUE_BEFORE = 1720000;

export function verifiedRevenue(step: Step): number {
  return step >= 7 ? REVENUE_BEFORE + PAYMENT.amount : REVENUE_BEFORE;
}

/** Recorded money that does not count yet. */
export function recordedNotVerified(step: Step): number {
  return step === 6 ? PAYMENT.amount : 0;
}

/** Accepted quotation value still to be paid (the recorded advance is no longer outstanding). */
export function acceptedUnpaid(step: Step): number {
  if (step < 5) return 0;
  return step === 5 ? QUOTE.total : QUOTE.total - PAYMENT.amount;
}

export const LEAD_STAGES = [
  { id: 'enquired', label: 'Enquired' },
  { id: 'replied', label: 'Replied' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'won', label: 'Won' },
] as const;

export function leadStage(step: Step): number {
  if (step >= 5) return 4;
  if (step >= 4) return 3;
  if (step >= 3) return 1;
  return 0;
}

export interface Stage {
  index: string;
  name: string;
  title: string;
  body: string;
  /** Which product panel shows this stage. */
  panel: number;
  /** The step at which the stage is complete — what the static story shows. */
  shows: Step;
}

export const STAGES: readonly Stage[] = [
  {
    index: '01',
    name: 'Acquisition',
    title: 'An enquiry arrives.',
    body: 'Ananya asks for a proposal through the website form. GrowthOS records where she came from before anyone replies.',
    panel: 0,
    shows: 1,
  },
  {
    index: '02',
    name: 'Communication',
    title: 'A reply, prepared.',
    body: 'The assistant drafts a response from your own information. Arjun reviews it and decides to send it.',
    panel: 1,
    shows: 3,
  },
  {
    index: '03',
    name: 'Qualification',
    title: 'An opportunity takes shape.',
    body: 'Team size, timing, owner and the next step sit on one record, so nobody has to ask twice.',
    panel: 2,
    shows: 4,
  },
  {
    index: '04',
    name: 'Conversion',
    title: 'The offer is accepted.',
    body: 'The quotation is accepted. Its value is tracked — and not yet counted as revenue.',
    panel: 3,
    shows: 5,
  },
  {
    index: '05',
    name: 'Verified revenue',
    title: 'Revenue, verified.',
    body: 'The payment is recorded, then checked. Only then does it count — once, credited to where Ananya came from.',
    panel: 4,
    shows: 7,
  },
];

/** Index into STAGES for a step; -1 before the journey starts. */
export function stageOf(step: Step): number {
  if (step === 0) return -1;
  if (step === 1) return 0;
  if (step <= 3) return 1;
  if (step === 4) return 2;
  if (step === 5) return 3;
  return 4;
}

export const CAPABILITIES = [
  { index: '01', verb: 'Acquire', name: 'Customer acquisition' },
  { index: '02', verb: 'Converse', name: 'Conversations & AI assistance' },
  { index: '03', verb: 'Relate', name: 'Customer relationships' },
  { index: '04', verb: 'Convert', name: 'Quotations & conversion' },
  { index: '05', verb: 'Measure', name: 'Revenue intelligence' },
] as const;

export const DISCLAIMER =
  'Illustrative product demonstration. The business, customer and figures are fictional — no real customer, payment or AI model is running on this page.';
