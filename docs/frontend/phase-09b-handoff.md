# Phase 09B handoff — product ecosystem and interactive explorer

App: `apps/landing-web` (http://localhost:3002). Builds on Phase 09A (`phase-09a-handoff.md`),
whose opening tour, editorial chapter and demo preview are unchanged. Not committed, not deployed.

## What was added

| Section                                             | File                                | Surface |
| --------------------------------------------------- | ----------------------------------- | ------- |
| Chapter 06 — “One platform. Every stage of growth.” | `components/ecosystem/platform.tsx` | Ivory   |
| GrowthOS Explorer (six pillars)                     | `components/ecosystem/explorer.tsx` | Night   |

Page order is now: tour (01–04) → editorial (05) → platform (06) → explorer (06) → footer.

- **Platform** — an editorial index of the six pillars (Acquire, Engage, Convert, Automate,
  Intelligence, Measure), standing on a shared foundation band (one customer record, one
  workspace, people in control). On desktop, hovering or focusing a pillar shows its part of the
  product in a sticky preview; the default preview is the Today dashboard. Choosing a pillar opens
  it in the explorer.
- **Explorer** — the pillar index is the tab bar (shared `@krinly/ui` Tabs / Radix, arrow-key
  navigation); the active underline doubles as the demonstration's progress bar. Each pillar shows
  its benefit, explanation, capabilities, connections to other pillars (clickable), and a GrowthOS
  app window whose sidebar lights the merchant-web modules involved. Demonstrations are 4–5
  deterministic steps that autoplay only while the stage is on screen, can be paused, replayed or
  stepped directly, and show their finished state when reduced motion is preferred.

Data and copy live in `components/ecosystem/pillars.ts`; compositions in `stages.tsx` (pure
functions of `step`), the app frame in `stage-window.tsx`.

### Navigation

Header: Platform (`#platform`) · Explore (`#explore`) · How it works (tour journey) · Company ·
Book a demo. The hero's “Explore GrowthOS” now opens the explorer; the explorer links back to the
customer journey (“Or follow one customer from start to finish”). Footer links updated likewise.

## Capability coverage (honest status)

Every capability shown has an implemented interface in merchant-web. Only workspace/team management
and AI enquiry triage have operational backend endpoints today (core-api: organizations, members,
invitations, `ai/enquiry-triage`). Everything else is a development-preview interface over
provisional models — see `phase-04/06/07-handoff.md` and `qa-backlog-phase-10-11.md`.

| Pillar       | Capabilities shown                                                              | merchant-web interface   | Backend                                         |
| ------------ | ------------------------------------------------------------------------------- | ------------------------ | ----------------------------------------------- |
| Acquire      | Enquiry forms, tracking links, QR codes, source attribution, performance        | Preview                  | Not yet                                         |
| Engage       | Shared inbox, customer context, AI-suggested replies, qualification, handoff    | Preview                  | Triage endpoint exists; inbox/messaging not yet |
| Convert      | Pipeline, follow-ups, quotations, bookings (optional), payment requests         | Preview                  | Not yet                                         |
| Automate     | Triggers, conditions, actions, templates, run history                           | Preview (simulated runs) | Not yet                                         |
| Intelligence | Knowledge base, tone and languages, qualification questions, handoff, approvals | Preview                  | Not yet                                         |
| Measure      | Verified revenue, outstanding payments, funnel, attribution, exports            | Preview                  | Not yet                                         |
| Foundation   | Workspace, members, roles, invitations                                          | Implemented              | Operational                                     |

On the site this is stated once under the explorer: illustrative demonstrations, fictional data,
private development, no live accounts, messages or payments. Each app window carries an
“Illustrative” label. Integrations (calendars, payment gateways, messaging channels, Zapier) are
not named anywhere: they exist only as preview settings. The QR code in Acquire is a drawn motif,
not a scannable code, and all link URLs use the reserved `example` domain.

### Demonstration integrity

- One fictional, industry-neutral thread (Ananya Iyer, Kaveri Labs → Meridian & Co.) shared with
  the tour; figures reconcile with the tour and the hero dashboard (verified ₹17,20,000 →
  ₹18,40,000; Website form ₹4,00,000 → ₹5,20,000; recorded-not-verified ₹64,000).
- Measure keeps potential, accepted, recorded and verified apart and recomputes from the step —
  verified in-browser stepping 3→0→2→3→1→3; each state is identical on every visit.
- Bookings are presented as optional in Convert.
- AI output is always a proposal approved by a person; Intelligence demonstrates a handoff rule
  (discount requests go to a person, no reply drafted).

## Reused, not built

Motion (already adopted in 09A) for layout animations (`layoutId` pipeline card, money token,
tone toggle, tab underline), `AnimatePresence` transitions and `useInView` autoplay;
`@krinly/ui` Tabs (Radix), Icon, ThreadIndicator, VerificationStatus, tokens; 09A product
primitives (`Chip`, `Avatar`, `Bubble`, `AnimatedINR`, `Scaled`). No new dependencies.

## Validation performed

Typecheck, lint, Prettier and production build for landing-web. In Chrome at 1440×900 and
390×844: every pillar's first and final step, a mid-transition frame, platform hover previews,
reduced motion, keyboard (arrow keys between tabs, visible mint focus), axe on `main` (no
violations desktop/mobile/reduced), no console errors or hydration warnings, no horizontal
overflow, mobile autoplay when the stage is visible, and the 09A regression checks (tour revenue
determinism, anchors, demo form sends nothing).

## Assets

None needed. The section is built from product interfaces; photography or video would add weight
without adding understanding here. Human, industry-scenario imagery belongs to Chapter 09.

## Known limitations

- The platform's hover preview is desktop only; on phones the index links straight to the explorer.
- Demonstration steps are timed, not scroll-linked; at 390px each stage is a tall stacked layout.
- Within a pillar, entering content waits for the outgoing copy to fade (`mode="wait"`), so the
  left column is briefly empty during a switch.
- Firefox shows the ivory/night section openings without their scroll-driven animation.
