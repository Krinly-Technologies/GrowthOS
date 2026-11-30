# Phase 09A handoff — public website: creative foundation (Scenes 01–05)

App: `apps/landing-web` (`pnpm --filter @krinly/landing-web dev` → http://localhost:3002).
Status: built for creative review. Not committed, not deployed, `robots: noindex`.

## What exists

| Route   | Content                                                                                |
| ------- | -------------------------------------------------------------------------------------- |
| `/`     | Navigation, Scenes 01–04 (one pinned product tour), Scene 05 (ivory editorial), footer |
| `/demo` | Demo request — **development preview**, nothing is sent (see below)                    |

### Two renderings of the same story

- **Cinematic tour** (`components/story/tour.tsx`) — shown when JavaScript runs, the viewport is
  ≥1024×600 and the visitor allows motion. One sticky stage (680vh) driven by scroll progress.
- **Static story** (`components/story/story.tsx`) — phones, reduced motion and no-JS. Same copy,
  same product compositions, every journey stage shown in its finished state.

Only one is displayed at a time; the switch is pure CSS (`.tour` / `.story` in `globals.css`) so
there is no layout flash. In-page links (`#product`, `#how-it-works`) are redirected to markers
inside the tour when it is the visible experience (`components/site/tour-link.tsx`).

### Scene timeline (tour progress 0→1, `components/story/timeline.ts`)

01 Arrival at 0 · 02 Enter the product 0–0.20 · 03 Everything connected 0.20–0.46 ·
04 From opportunity to outcome 0.46–1.00 (five stages, eight steps).

### Demonstration integrity

- One fictional, industry-neutral journey (`components/product/journey.ts`): Ananya Iyer of
  Kaveri Labs → Meridian & Co. Enquiry (website form, source recorded) → AI-suggested reply that a
  person approves → qualified → quotation accepted → payment recorded → payment verified.
- Every figure is a pure function of the step. Verified revenue is ₹17,20,000 before and
  ₹18,40,000 after verification, whichever way and however often you scroll (checked in-browser:
  0.3→0.97→0.8→0.97→0.5→1→0→0.97 gives 17.2 L / 18.4 L every time).
- Quoted, accepted, recorded and verified money are shown separately and labelled.
- On-page disclaimer: fictional business, customer and figures; no real payment or AI model.

## Reused, not built

| Need                          | Choice                                                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scroll orchestration, springs | **Motion 14.14.0** (MIT), the one animation runtime. GSAP was not adopted: its licence is not MIT/Apache/BSD, so CLAUDE.md would require approval. No Lenis — native scroll is never smoothed or hijacked. |
| Simple reveals, ivory opening | CSS scroll-driven animations (progressive enhancement, zero JS)                                                                                                                                            |
| Entrance choreography         | CSS keyframes (runs before hydration, never hides content)                                                                                                                                                 |
| Mobile menu dialog            | `@krinly/ui` `Sheet` (Radix: focus trap, Escape, focus return)                                                                                                                                             |
| Product UI pieces             | `@krinly/ui` tokens, `Icon`, `ThreadIndicator`, `VerificationStatus`, `formatINR`                                                                                                                          |
| Fonts                         | Bricolage Grotesque + Manrope (brand), Instrument Serif for editorial accents — all OFL via `next/font`                                                                                                    |

Product compositions (`components/product/*`) are lightweight re-drawings of merchant-web Today,
Acquisition, Inbox + AI assistant, Leads, Quotations and Growth. merchant-web code isn't imported
because its features depend on preview models, providers and toasts. merchant-web and admin-web
are untouched.

## Demo request — backend integration needed

There is no supported lead or contact endpoint in core-api. `/demo` validates locally and states that
nothing was sent. It makes no network request (verified) and clears the fields. The fieldset stays
disabled until hydration so a script-less submit can't put details into the URL. To go live:

1. A public, rate-limited endpoint (or an approved form provider) taking name, work email, business
   and an optional interest — with abuse protection and a privacy notice.
2. Replace `onSubmit` in `components/site/demo-form.tsx` and change the preview copy to a truthful
   confirmation.

## Asset requests for the next iteration

The scenes don't depend on new media. One asset is worth trying; video and image sequences are
not recommended until a still backplate has proven it adds something.

**A-01 — Hero environment backplate (optional)**

- Scene/placement: Scene 01–02 tour background, behind the product (replaces the CSS key light).
- Purpose: real photographic depth — a lit studio floor the product appears to hover above.
- Prompt: _"Empty, dark, minimal photographic studio at night. A single very soft overhead key
  light falling on a matte, faintly reflective charcoal-navy floor, light pooling slightly right of
  centre and fading into near-black (#090E15) at all edges. Subtle atmospheric haze, fine film
  grain, cool navy tones with the faintest mint-green bounce on the floor. No objects, no people, no
  text, no logos, no screens, no lens flares, no neon, no bokeh orbs. Shot on a medium-format camera,
  35mm, eye level, very low contrast, cinematic."_
- Aspect ratio / resolution: 16:9, 3840×2160 (export AVIF + WebP ≤350 KB).
- Subject positioning: light pool centred at ~62% x, ~70% y; left 45% of the frame must stay
  near-black for the headline.
- Mobile: 9:16 crop, 1440×2560, light pool at ~55% x, ~78% y.
- Animation: static image; parallax of a few percent driven by the existing scroll progress.
- Filename/path: `apps/landing-web/public/media/hero-backplate.avif` (+ `-mobile.avif`).

## Known limitations and trade-offs

- The tour needs ≥1024px wide; smaller screens get the static story by design, not a reduced tour.
- During the overview the panels are rendered at ~0.4 scale, so their detail is texture rather than
  readable text; text becomes legible in Scene 04.
- Firefox has no CSS view timelines yet, so the ivory "opening" and editorial reveals don't animate
  there — the content shows in its final state.
- Hidden duplicate markup (tour plus static story) adds some HTML weight. It's the cost of no layout
  flash and a no-JS fallback.
- The footer is a minimal close; Chapter 10 (closing CTA) and Chapters 06–09 are out of scope.
- `next dev` generated `apps/landing-web/AGENTS.md`, as it has for the other apps. It's untracked.
