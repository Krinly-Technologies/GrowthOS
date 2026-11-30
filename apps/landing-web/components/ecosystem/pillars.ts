import type { IconName } from '@krinly/ui/components/icon';

/**
 * The six marketing pillars of GrowthOS (Phase 09B). These group the merchant-web modules for
 * storytelling only — they are not the product's information architecture.
 *
 * Every capability listed here has an implemented interface in merchant-web's development
 * preview. Integrations (calendars, payment gateways, messaging channels) are deliberately not
 * named: they exist only as preview settings, not as working connections.
 */

export type PillarId = 'acquire' | 'engage' | 'convert' | 'automate' | 'intelligence' | 'measure';

export interface Pillar {
  id: PillarId;
  index: string;
  name: string;
  icon: IconName;
  /** The commercial benefit, as a headline. */
  benefit: string;
  explanation: string;
  capabilities: readonly string[];
  /** merchant-web modules this pillar draws on — highlighted in the explorer's sidebar. */
  modules: readonly ModuleId[];
  /** Captions for the illustrative demonstration, one per step. */
  steps: readonly string[];
  connects: readonly { to: PillarId; how: string }[];
}

export type ModuleId =
  | 'today'
  | 'acquisition'
  | 'inbox'
  | 'leads'
  | 'quotations'
  | 'bookings'
  | 'payments'
  | 'automation'
  | 'knowledge'
  | 'assistant'
  | 'growth'
  | 'settings';

export const MODULES: readonly { id: ModuleId; label: string; icon: IconName }[] = [
  { id: 'today', label: 'Today', icon: 'today' },
  { id: 'acquisition', label: 'Acquisition', icon: 'megaphone' },
  { id: 'inbox', label: 'Inbox', icon: 'inbox' },
  { id: 'leads', label: 'Leads', icon: 'leads' },
  { id: 'quotations', label: 'Quotations', icon: 'note' },
  { id: 'bookings', label: 'Bookings', icon: 'bookings' },
  { id: 'payments', label: 'Payments', icon: 'payments' },
  { id: 'automation', label: 'Automation', icon: 'automation' },
  { id: 'knowledge', label: 'Knowledge', icon: 'knowledge' },
  { id: 'assistant', label: 'Assistant', icon: 'assistant' },
  { id: 'growth', label: 'Growth', icon: 'sparkline' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const PILLARS: readonly Pillar[] = [
  {
    id: 'acquire',
    index: '01',
    name: 'Acquire',
    icon: 'megaphone',
    benefit: 'Know where every customer comes from.',
    explanation:
      'Capture enquiries through forms, links and QR codes, and keep the source attached from the very first moment.',
    capabilities: [
      'Enquiry forms',
      'Tracking links and QR codes',
      'Source attribution',
      'Source performance',
    ],
    modules: ['acquisition'],
    steps: [
      'Every channel gets its own link and QR code.',
      'Ananya fills in the website form.',
      'Her enquiry arrives with its source attached.',
      'Source performance updates. Nobody typed a thing.',
    ],
    connects: [
      { to: 'engage', how: 'New enquiries open as conversations' },
      { to: 'measure', how: 'Sources are credited with verified revenue' },
    ],
  },
  {
    id: 'engage',
    index: '02',
    name: 'Engage',
    icon: 'inbox',
    benefit: 'Reply faster, without losing the personal touch.',
    explanation:
      'Every conversation sits beside the customer’s context. The assistant prepares; your team decides what is sent.',
    capabilities: [
      'Shared inbox',
      'Customer context',
      'AI-suggested replies',
      'Qualification prompts',
      'Human handoff',
    ],
    modules: ['inbox', 'assistant'],
    steps: [
      'Ananya’s message lands in the shared inbox.',
      'The assistant summarises what she needs.',
      'It drafts a reply from your approved information.',
      'Arjun reviews it and sends it. A person always decides.',
    ],
    connects: [
      { to: 'convert', how: 'Qualified conversations become opportunities' },
      { to: 'intelligence', how: 'Suggestions draw on your knowledge base' },
    ],
  },
  {
    id: 'convert',
    index: '03',
    name: 'Convert',
    icon: 'leads',
    benefit: 'Move every opportunity forward.',
    explanation:
      'Pipeline, follow-ups, quotations, bookings and payments share one customer record. Use the parts your business needs.',
    capabilities: [
      'Pipeline and stages',
      'Follow-up reminders',
      'Quotations',
      'Bookings, where relevant',
      'Payment requests',
    ],
    modules: ['leads', 'quotations', 'bookings', 'payments'],
    steps: [
      'Qualified, with a follow-up already set.',
      'A quotation goes out from the same record.',
      'Accepted. The opportunity is won.',
      'Need a booking? Schedule it. Don’t? Skip it.',
      'A payment request follows the accepted quote.',
    ],
    connects: [
      { to: 'measure', how: 'Payments flow into revenue once verified' },
      { to: 'automate', how: 'Follow-ups and reminders can run themselves' },
    ],
  },
  {
    id: 'automate',
    index: '04',
    name: 'Automate',
    icon: 'automation',
    benefit: 'Let routine work run itself.',
    explanation:
      'Pick a trigger, add conditions, choose actions. Every run is logged, and anything consequential waits for a person.',
    capabilities: ['Triggers', 'Conditions', 'Actions', 'Ready-made templates', 'Run history'],
    modules: ['automation'],
    steps: [
      'Choose a trigger, a condition and actions.',
      'Kaveri Labs hasn’t heard back in 24 hours.',
      'The condition checks the opportunity’s value.',
      'A follow-up task is created and the team is told.',
    ],
    connects: [
      { to: 'convert', how: 'Creates follow-ups on the customer record' },
      { to: 'engage', how: 'Escalates conversations to a teammate' },
    ],
  },
  {
    id: 'intelligence',
    index: '05',
    name: 'Intelligence',
    icon: 'assistant',
    benefit: 'An assistant that knows your business.',
    explanation:
      'Teach GrowthOS your services, policies and tone. Its suggestions draw on what you have approved — and it knows when to hand over.',
    capabilities: [
      'Business knowledge base',
      'Tone and languages',
      'Qualification questions',
      'Handoff rules',
      'Approval for consequential actions',
    ],
    modules: ['knowledge', 'assistant'],
    steps: [
      'Teach GrowthOS your services and policies.',
      'Set the assistant’s tone. Its draft adapts.',
      'Ananya asks for a discount.',
      'Handoff rule: discounts go to a person.',
    ],
    connects: [
      { to: 'engage', how: 'Shapes every suggested reply' },
      { to: 'automate', how: 'Low-confidence replies can trigger a handoff' },
    ],
  },
  {
    id: 'measure',
    index: '06',
    name: 'Measure',
    icon: 'sparkline',
    benefit: 'See what is real, and what is driving it.',
    explanation:
      'Potential, accepted, recorded and verified money are never blended. Revenue counts once verified, credited to where the customer came from.',
    capabilities: [
      'Verified revenue',
      'Outstanding payments',
      'Conversion funnel',
      'Source attribution',
      'Exports',
    ],
    modules: ['growth', 'payments', 'today'],
    steps: [
      'Potential, accepted, recorded, verified — kept apart.',
      'Quote accepted: potential becomes accepted value.',
      'Advance recorded. Still not revenue.',
      'Verified. It counts once, credited to its source.',
    ],
    connects: [
      { to: 'acquire', how: 'Shows which sources produce paying customers' },
      { to: 'convert', how: 'Highlights payments still outstanding' },
    ],
  },
];

export const pillarById = (id: PillarId): Pillar =>
  PILLARS.find((p) => p.id === id) ?? (PILLARS[0] as Pillar);

/** Custom event the ecosystem index uses to open a pillar in the explorer. */
export const PILLAR_EVENT = 'growthos:pillar';

export const EXPLORER_NOTE =
  'Illustrative demonstrations of GrowthOS interfaces with fictional data. GrowthOS is in private development — nothing here is a live account, a real message or a real payment.';
