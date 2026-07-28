# Build Spec — Single-Page Studio Portfolio
### Automation-first software studio · scroll-driven 3D · horizontal project rail

> **How to use this file.** Paste it whole into your coding agent as the brief. It is written to be executed top-to-bottom without follow-up questions. Every token, timing curve, copy line, and file path below is a decision — not a suggestion. Where a value is wrapped in `{{ }}`, replace it once in `site.config.ts` and never again.

---

## 0. Config — fill these first

```ts
// site.config.ts
export const site = {
  name: "{{STUDIO_NAME}}",
  tagline: "We automate the work nobody should be doing.",
  email: "{{HELLO@DOMAIN.COM}}",
  phone: "{{+92...}}",
  calendly: "{{BOOKING_URL}}",
  location: "Lahore, PK — working with teams worldwide",
  socials: { github: "{{}}", linkedin: "{{}}", x: "{{}}" },
  foundedYear: 2023,
};
```

---

## 1. The thesis

This is not an agency site with a hero and three service cards. **The page is a workflow, and scrolling executes it.**

A single continuous wire enters at the top of the viewport, threads behind every section in 3D space, turns horizontal to carry you through the project rail, and terminates at a success node in the footer. Scroll position drives a pulse of light down that wire. Each section is a node on it — dim until the pulse arrives, lit once it has passed.

That is the whole idea. Everything else on the page stays quiet so the wire can be loud.

**Why it's right for this client:** the studio sells automation. Their vernacular is nodes, triggers, webhooks, edges, retries, execution logs. Rendering the page itself as an execution trace is the argument for the service, made without a single sentence of marketing copy. It also gives the horizontal scroll a *reason to exist* — you scroll sideways through the project rail because that is how you pan an automation canvas.

**One risk taken, deliberately:** the site alternates between two material worlds. Dark sections are **runtime** (the wire is live, telemetry is streaming, type is set in mono). Light sections are **specification** — a cyanotype blueprint wash where the wire is drawn as a flat technical linework diagram instead of a lit 3D tube. Same object, two representations: running vs. documented. This is the thing people will remember, and it is the thing to protect if the budget gets cut.

---

## 2. Design tokens

### 2.1 Color

Six values. Nothing outside this list ships.

| Token | Hex | Role |
|---|---|---|
| `--void` | `#080A0F` | Runtime canvas. Page background for dark sections. |
| `--panel` | `#131923` | Raised surfaces: node cards, project cards, inputs. |
| `--wire` | `#3D5063` | Idle connections, 1px borders, secondary text, disabled state. |
| `--signal` | `#FFB03A` | **The only accent.** Active execution, the pulse, focus rings, hover. |
| `--blueprint` | `#C6D2DC` | Background for specification sections. Cool cyanotype paper. |
| `--ink` | `#0F1A22` | Text and linework on `--blueprint`. |

Derived, allowed:
```css
--signal-dim:   color-mix(in oklch, var(--signal) 35%, transparent);
--signal-glow:  color-mix(in oklch, var(--signal) 18%, transparent);
--wire-faint:   color-mix(in oklch, var(--wire) 40%, transparent);
```

**Rules.**
- No second accent. No gradients as decoration — the only gradient in the build is the shader falloff on the pulse.
- Amber is *earned*: an element goes amber when it is active, focused, or currently executing. Never for emphasis alone.
- Never place `--signal` on `--blueprint` at text sizes (contrast fails). On blueprint, active state = `--ink` at 700 weight plus a 2px `--ink` underline.

### 2.2 Type

Three roles, three faces. Load via Fontshare + Google Fonts, `display=swap`, subset to latin.

```
Display  — Archivo (variable), wdth 112–125, wght 700–800
           Industrial signage. Headlines only. Never below 32px.
Body     — Satoshi, wght 400/500/700
           Paragraphs, card copy, buttons.
Utility  — Martian Mono, wght 400/600, letter-spacing 0.08em, UPPERCASE
           Node IDs, timestamps, labels, metrics, log lines, eyebrows.
```

Scale (fluid, `clamp()` against a 390 → 1440 viewport):

```css
--fs-hero:  clamp(3.25rem, 9vw, 8.5rem);   /* display, wdth 125, 0.92 lh, -0.03em */
--fs-h2:    clamp(2.25rem, 5vw, 4.5rem);   /* display, wdth 118, 0.98 lh, -0.02em */
--fs-h3:    clamp(1.375rem, 2vw, 1.75rem); /* display, wdth 112 */
--fs-body:  clamp(1rem, 1.1vw, 1.125rem);  /* satoshi, 1.6 lh */
--fs-small: 0.875rem;
--fs-mono:  0.6875rem;                     /* martian, 0.14em tracking */
```

Display type sets **tight and expanded** — that width axis is doing real work, don't leave it at 100.

### 2.3 Space, radius, line

```css
--sp: 8px;                       /* everything is a multiple */
--gutter: clamp(20px, 5vw, 88px);
--section-y: clamp(96px, 14vh, 200px);
--maxw: 1440px;

--r-card: 4px;                   /* near-square. This is engineering hardware, not a SaaS pastel */
--r-pill: 999px;                 /* mono chips only */
--hair: 1px solid var(--wire-faint);
```

### 2.4 Motion

```css
--e-out:   cubic-bezier(0.16, 1, 0.3, 1);      /* reveals, the default */
--e-inout: cubic-bezier(0.65, 0, 0.35, 1);     /* pins, transforms */
--e-snap:  cubic-bezier(0.34, 1.56, 0.64, 1);  /* node latch — use twice on the page, max */

--d-fast: 180ms;   --d-base: 420ms;   --d-slow: 900ms;
```

Scroll-linked motion is **always** driven by progress, never by duration. Duration-based animation is only for hover, focus, and enter/exit.

---

## 3. Stack

```
Next.js 15 (App Router, TS)      — one route, static export capable
Tailwind CSS v4                  — tokens as @theme vars, no config bloat
GSAP 3 + ScrollTrigger           — pinning, horizontal rail, scrubbed timelines
Lenis                            — smooth scroll, synced to ScrollTrigger's ticker
@react-three/fiber + drei        — the wire, hero node, ambient particulate
three                            — CatmullRomCurve3, TubeGeometry, custom ShaderMaterial
motion (framer-motion)           — micro-interactions only, not scroll
```

Nothing else. No UI kit, no icon library beyond a hand-rolled 12-icon SVG sprite, no animation library layered on top of GSAP.

**Lenis ↔ GSAP wiring is non-negotiable** — do this once in a `SmoothScrollProvider`, or every ScrollTrigger on the page will drift:

```ts
const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

---

## 4. File structure

```
app/
  layout.tsx
  page.tsx                      — composes sections in order, nothing else
  globals.css                   — @theme tokens, base reset, font faces
components/
  providers/
    SmoothScrollProvider.tsx
    ScrollProgressProvider.tsx  — context: 0→1 page progress + active node index
  three/
    WireCanvas.tsx              — fixed, full-viewport, z-0, pointer-events-none
    Wire.tsx                    — CatmullRomCurve3 → TubeGeometry
    wire.frag / wire.vert       — pulse shader
    TriggerNode.tsx             — hero 3D object
    Particulate.tsx             — 400 instanced points, drift
  sections/
    Boot.tsx                    — preloader / execution start
    Hero.tsx
    Ticker.tsx
    Capabilities.tsx
    ProjectRail.tsx             — ★ the centerpiece
    ProjectCard.tsx
    Process.tsx                 — blueprint section
    Stack.tsx
    Impact.tsx
    Contact.tsx
    Footer.tsx
  ui/
    NodeLabel.tsx               — `NODE_04 · 128ms` eyebrow
    ExecutionLog.tsx            — fixed left rail, appends per section
    MonoChip.tsx
    MagneticButton.tsx
    VideoFrame.tsx              — ★ handles the empty-URL state
hooks/
  useVideoSources.ts            — fetches /videos.json
  useSectionNode.ts             — registers a section with the wire + log
  usePrefersReducedMotion.ts
data/
  projects.ts                   — all project copy, typed
  capabilities.ts
  process.ts
public/
  videos.json                   — ★ you edit this, nothing else
  posters/<slug>.jpg            — 1600×900, first frame, ~120KB
  fonts/
site.config.ts
```

---

## 5. The video system

### 5.1 `public/videos.json`

Flat map, slug → hosted URL. Ships with empty strings. Drop links in later; **no rebuild required** — it's fetched at runtime.

```json
{
  "sms-automation": "",
  "institute-management-system": "",
  "sentrix-ai-security": "",
  "twilio-communication-platform": "",
  "flowbase-automation-suite": ""
}
```

Keys **must** match `project.slug` in `data/projects.ts` exactly. Add a dev-only assertion that throws on mismatch so a typo surfaces immediately instead of silently rendering an empty card.

### 5.2 `useVideoSources`

```ts
// returns { sources, status } where status: "loading" | "ready" | "error"
// - fetch("/videos.json", { cache: "no-store" }) on mount
// - on error: return empty map, do NOT crash the rail
// - expose helper: getSource(slug) -> string | null   (null when "" or missing)
```

### 5.3 `VideoFrame` — three states

The card must look finished in all three. This is the "rest of the flow" work.

**A · Awaiting source** (`getSource() === null`)
Poster image at 100% if `/posters/<slug>.jpg` exists, otherwise a `--panel` fill with a 24px `--wire-faint` grid. Over it, centered: a mono label reading `AWAITING SOURCE` in `--wire`, and a 1px amber scanline that sweeps top→bottom every 3.2s. Nothing is broken-looking. No play button.

**B · Loaded, out of focus**
Poster shown, `<video preload="metadata">` mounted but paused. Card is at reduced opacity/scale per rail position (§7.4).

**C · Loaded, in focus**
`play()` on the video once the card crosses 60% focus. `muted playsInline loop autoPlay` + `object-fit: cover`. Crossfade poster → video over 320ms. On leaving focus, `pause()` — never let five videos decode at once.

Detail that sells it: a mono strip along the card's bottom edge showing `REC ● 00:0X / 00:XX` driven by `timeupdate`, in `--signal`. It reads as a capture device, not a media player.

**Controls.** No native chrome. A single mute toggle appears bottom-right on hover (videos are muted by default and stay muted — the toggle unmutes). Click anywhere on the video → opens a lightbox with real controls, `Esc` to close, focus trapped and restored.

---

## 6. Section map

| # | Node ID | Section | Ground | Wire behavior |
|---|---|---|---|---|
| 0 | `boot` | Boot sequence | void | Wire draws in from zero length |
| 1 | `trigger` | Hero | void | Pulse emitted |
| 2 | — | Ticker | void | Pass-through, no node |
| 3 | `fn_01` | Capabilities | void | Branches into 4 stubs, rejoins |
| 4 | `wf_01–05` | **Project rail** | void | Wire rotates to horizontal, becomes the rail's spine |
| 5 | `spec` | Process | **blueprint** | Wire renders as flat 2D linework |
| 6 | `deps` | Stack | void | Returns to 3D |
| 7 | `out` | Impact | void | Pulse brightens |
| 8 | `hook` | Contact | void | Terminates in success node |
| 9 | — | Footer | void | Static |

Persistent overlays: **ExecutionLog** (fixed left, desktop ≥1280px only) and a **progress hairline** on the right edge, `--wire` track with a `--signal` fill.

---

## 7. Section specs

### 7.0 Boot — max 1400ms, skippable

Full-bleed `--void`. Center-left, mono, monospaced lines type on at ~28ms/char:

```
> init {{STUDIO_NAME}}.runtime
> loading nodes ......... 12
> resolving media source /videos.json
> ready
```

The last line resolves to `ready` regardless of whether videos.json has URLs — never surface an infra failure to a visitor.

Exit: log block scales to 0.94 and fades; a 1px amber line draws horizontally across the viewport center, then splits vertically into the hero wire. Hard cap 1400ms even if fonts are slow. `Skip` link (mono, bottom-right, keyboard-focusable first).

Runs **once per session** (`sessionStorage`). Fully bypassed under `prefers-reduced-motion` — go straight to hero.

### 7.1 Hero

Layout: asymmetric. Type occupies columns 1–7 of a 12-col grid, sitting on the **lower** third. The 3D trigger node floats in columns 8–12, vertically centered. Top-left holds a mono status block.

```
┌─────────────────────────────────────────────────┐
│ ● RUNTIME ACTIVE                                │
│ node_00 · trigger                    ╭─────╮    │
│                                      │  ◉  │←3D │
│                                      ╰──┬──╯    │
│                                         │       │
│  WE AUTOMATE THE                        │       │
│  WORK NOBODY                            │       │
│  SHOULD BE DOING.                       │       │
│                                         │       │
│  Automation-first studio. We also ──────┘       │
│  build the web and mobile products              │
│  the automations run through.                   │
│                                                 │
│  [ Start a workflow ]  [ See the work ↓ ]       │
└─────────────────────────────────────────────────┘
```

**Headline animation.** Split to lines, mask each with `overflow:hidden`, translateY 105%→0, stagger 90ms, `--e-out`, 900ms. Simultaneously animate the display font's `wdth` axis 100→125 over 1100ms. The type physically widens as it lands — that's the moment. Do it once; never again on the page.

**Trigger node (3D).** An icosahedron, `--panel` matte with `--signal` emissive edges, slow-rotating (0.15 rad/s), floating ±8px on a 4s sine. On pointer-move within the hero it tilts toward the cursor, max 12°, damped `lerp 0.06`. On scroll, it drops toward the wire's entry point and the emissive ramps to 1.0 — this is the click of the trigger firing.

**Buttons.** Primary is a `MagneticButton`: 1px `--signal` border, transparent fill; on hover the fill wipes in from the left over 260ms and the label flips to `--void`. Cursor magnetism max 8px offset. Secondary is a text link with an animated down-arrow.

**Scroll cue.** Mono, `SCROLL TO EXECUTE`, with a 1px vertical line that grows and resets on a 2s loop.

### 7.2 Ticker

Full-bleed strip, `--panel`, 1px `--wire-faint` top and bottom. Display face, wdth 125, uppercase, running at 42px, translating on a GSAP infinite tween. Direction inverts with scroll direction (`ScrollTrigger.onUpdate → self.direction`), velocity-boosted up to 3× then eased back — the strip reacts to you.

Content — these are the things they take off your plate, separated by a small amber ◆:

`LEAD ROUTING ◆ SUPPORT TRIAGE ◆ SMS CAMPAIGNS ◆ FAILED PAYMENT RECOVERY ◆ ATTENDANCE SYNC ◆ ONBOARDING ◆ INVOICE CHASING ◆ REPORT DELIVERY ◆ INCIDENT ESCALATION ◆ CRM HYGIENE ◆`

### 7.3 Capabilities

Eyebrow: `NODE_01 · FUNCTION`. Headline: **Automation is the practice. The rest is what it needs to run.**

Four rows, not cards — full-width rows separated by 1px `--wire-faint` hairlines, in an intentional hierarchy:

| | Row | Body |
|---|---|---|
| **01** | **Workflow Automation** *(primary — 2× the vertical space, display at `--fs-h3`)* | n8n, webhooks, event pipelines, AI-in-the-loop decisions, third-party orchestration. If a person is copying data between two tools, that's a workflow we delete. |
| 02 | Web Development | React and Next.js products — dashboards, portals, marketing sites. Built to be the surface your automations report to. |
| 03 | Mobile & App Development | Cross-platform apps where the workflow needs to reach a pocket, not an inbox. |
| 04 | AI Integration | Scoring, classification, summarisation and drafting wired directly into the pipeline — not bolted on as a chatbot. |

**Row interaction.** Hover: the hairline above the row draws left→right in `--signal` over 320ms; the row number swaps `--wire` → `--signal`; body copy lifts 4px. On scroll-in, the wire visibly branches into four stubs that terminate at each row's left edge, then rejoins below. Rows reveal on a 120ms stagger.

### 7.4 ★ Project rail — horizontal, pinned, 3D

The centerpiece. Budget your effort here.

**Structure**

```
<section id="work" ref={pinRef}>            ← pinned, height = (cards+2) * 100vh
  <div className="track">                    ← 100vh, overflow hidden, perspective: 1600px
    <div className="rail" ref={railRef}>     ← flex, transform-style: preserve-3d
      <IntroPanel />                         ← "05 workflows in production"
      <ProjectCard × 5 />
      <OutroPanel />                         ← "Yours is the sixth." → CTA
    </div>
  </div>
</section>
```

**ScrollTrigger**

```ts
gsap.to(railRef.current, {
  x: () => -(railRef.current.scrollWidth - innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: pinRef.current,
    pin: true,
    scrub: 1,                                 // 1s catch-up = weight
    start: "top top",
    end: () => "+=" + (railRef.current.scrollWidth - innerWidth),
    invalidateOnRefresh: true,
    anticipatePin: 1,
  },
});
```

**The 3D flow.** Each card's transform is a pure function of its distance from viewport centre, `d ∈ [-1, 1]`:

```
rotateY   = -18° * d            // cards angle away from centre — you're looking down a corridor
translateZ = -220px * |d|       // and recede into it
scale      =  1 - 0.14 * |d|
opacity    =  1 - 0.55 * |d|
blur       =  3px * |d|         // desktop only; drop on mobile and on GPU-constrained devices
```

Compute per-frame in the ScrollTrigger `onUpdate` — one loop over card refs, write with `gsap.quickSetter` for transform and filter. Never per-card ScrollTriggers.

The card at `|d| < 0.2` is **in focus**: video plays, `--signal` border lights, node label goes live.

**The wire, here.** As the pin engages, the 3D wire rotates from vertical to horizontal over the first 15% of rail progress and runs along the cards' base, entering each card's left port and exiting its right. The pulse travels the rail at your scroll speed. This is the single clearest expression of the thesis — get it right.

**Card anatomy** (aspect ratio 3:4 on a 62vh height, `--panel`, `--r-card`, 1px `--wire-faint`):

```
┌────────────────────────────────────┐
│ wf-03 · vision            ACTIVE ● │  ← mono header, amber when focused
├────────────────────────────────────┤
│                                    │
│        [ VideoFrame 16:9 ]         │  ← §5.3
│                                    │
│  REC ● 00:04 / 00:38               │
├────────────────────────────────────┤
│ SentriX AI                         │  ← display, --fs-h3
│ Security Platform                  │
│                                    │
│ Turns recorded CCTV into a queue   │  ← body, 2–3 lines max
│ of ranked incidents...             │
│                                    │
│ ◇ Python  ◇ OpenCV  ◇ React        │  ← MonoChips
│                                    │
│ 6 modules · confidence-scored      │  ← mono metric line
│ Read the case →                    │
└────────────────────────────────────┘
```

**Progress affordance.** Fixed bottom-centre during pin: five 32px segments in `--wire`, the active one filling `--signal`. Clicking a segment tweens scroll to that card (`gsap.to(window, { scrollTo })`, 900ms, `--e-inout`). Also show `wf-0X / 05` in mono beside it.

**Keyboard.** `←` `→` step between cards. `Tab` into a card scrolls it to centre before focusing its link — a pinned horizontal section that traps keyboard users is a failed section.

**Mobile & reduced motion.** Below 1024px, or with `prefers-reduced-motion`: kill the pin entirely, render cards as a vertical stack with a simple fade+8px rise on entry. Videos still autoplay on focus but only one at a time. **Test this path first, not last** — it's the one most builds ship broken.

### 7.5 Process — the blueprint section

Background flips to `--blueprint`, text to `--ink`. The transition is a hard edge, not a gradient: as the section's top hits the viewport bottom, a `clip-path` inset wipes the light ground upward over the dark, scrubbed to scroll. The 3D wire cross-fades to a flat SVG technical drawing of the same curve — 1.5px `--ink` stroke, `stroke-dasharray` drawn on scroll, with dimension ticks and a mono callout on each node. Same object, documented instead of running.

Content — four steps, genuinely sequential, so numbering is honest here:

```
01  MAP        We sit with the team for a day and write down every
               manual handoff. Most clients are surprised by the count.
02  DESIGN     You get the workflow diagram and the expected time saved
               before a line of code exists.
03  BUILD      n8n graph, integrations, AI nodes, dashboard. Two-week
               cycles with something runnable at the end of each.
04  HAND OVER  Documentation, error alerting, and a walkthrough. You own
               the workflows. We stay reachable, not required.
```

Layout: numbers set huge in display at wdth 125 (`--fs-h2`), in `--ink` at 12% opacity, sitting *behind* the step copy. Steps reveal on scrub, each with a technical-drawing bracket that draws in.

### 7.6 Stack

Back to `--void`. Eyebrow `NODE_05 · DEPENDENCIES`. Not logo soup — a mono-labelled grid, grouped, each item a text row that lights `--signal` on hover with a 1px underline drawing in.

```
AUTOMATION    n8n · Webhooks · Cron · Queues · Zapier
AI            OpenAI API · GPT models · Embeddings · Vector search
FRONTEND      React · Next.js · Vite · Tailwind CSS · TypeScript
BACKEND       Node.js · Python · FastAPI · REST · WebSockets
DATA          PostgreSQL · Google Sheets · Redis · Supabase
COMMS         Twilio · Slack · SMTP · Push
VISION        OpenCV · face-recognition · YOLO
INFRA         Docker · Vercel · Nginx · GitHub Actions
```

Reveal: each group's label slides in from the left, its items stagger 40ms.

### 7.7 Impact

Four counters, mono labels, display numerals at `--fs-h2`. Count up on scroll-in over 1600ms with `--e-out`; freeze once complete (never re-run). Replace these with the studio's real figures before launch — placeholder metrics on a portfolio are the fastest way to lose a technical buyer:

```
{{5}} workflows in production   ·   {{40k+}} tasks automated per month
{{6}} integrated platforms      ·   {{<2min}} average incident escalation
```

### 7.8 Contact

The terminal node. Left: display headline **Tell us what your team keeps doing by hand.** and a short paragraph. Right: a form styled as a config panel — mono labels above `--panel` inputs with 1px `--wire` bottom borders that go `--signal` on focus (2px, and the label shifts up 4px).

Fields: `NAME`, `EMAIL`, `COMPANY`, `WHAT'S THE MANUAL PROCESS?` (textarea), plus a mono multi-select of chips: `Automation` `Web` `Mobile` `AI` `Not sure yet`.

Submit button reads **Send it over** → on success the panel is replaced by a mono block:

```
✓ received · we reply within one working day
```

Errors are specific and unapologetic: `Add an email so we can reply.` Never "Oops, something went wrong."

Below the form: direct email and a booking link, because half the people who want this will not use a form.

### 7.9 Footer

Thin. `{{STUDIO_NAME}}` in display at wdth 125 spanning full width as a baseline-cropped wordmark, socials in mono, and a final log line: `> exec complete · 0 errors`. The wire terminates in a small filled amber circle at the wordmark's last letter.

---

## 8. Persistent UI

### ExecutionLog (desktop ≥1280px)

Fixed left, 24px from edge, vertically centred, `--fs-mono`, `--wire`. As each section enters, one line appends with a 1-char-at-a-time type-on. Max 6 lines; oldest fades out. Current line is `--signal`.

```
  00:00  trigger fired
  00:04  fn_01 · capabilities resolved
▸ 00:09  wf_03 · sentrix-ai streaming
```

Timestamps are derived from scroll progress, not wall clock — they're a fiction, but a consistent one, and they must never tick while the page is idle.

### Cursor (desktop, pointer: fine)

Replace nothing by default. On interactive elements only, an 32px `--signal` ring with `mix-blend-mode: difference` scales in, lerped at 0.18. Over the rail it becomes a mono label `DRAG` / `PLAY`. Hidden entirely on touch and under reduced motion.

---

## 9. Project copy — final, use verbatim

Typed in `data/projects.ts`:

```ts
type Project = {
  slug: string; node: string; kind: string;
  title: string; subtitle: string;
  summary: string;               // 2–3 lines, shown on card
  detail: string[];              // paragraphs, shown in case view
  highlights: string[];          // 3–5 bullets
  stack: string[];
  metric: string;                // mono line on card
};
```

---

**`wf-01` · messaging — `sms-automation`**
### SMS Automation for Membership Platform
*Lifecycle messaging that runs without anyone remembering to send it*

**Summary (card):** Members get renewal reminders, payment nudges and event alerts on time, every time — triggered by platform events instead of a person with a spreadsheet.

**Detail:** The platform's own events drive the messaging. A membership approaching expiry, a failed charge, a new event announcement — each fires a webhook that resolves the right template, personalises it, and queues the send. Delivery receipts flow back into the member record, and opt-outs are honoured at the queue level so a member can never be messaged after unsubscribing.

**Highlights**
- Event-triggered sends — renewals, expiry, payment retries, event notices
- Templated messages with per-member personalisation and merge fields
- Scheduled and recurring campaigns with timezone-aware delivery windows
- Delivery, failure and opt-out tracking written back to the member record
- Retry logic on carrier failure, with escalation after repeated bounces

**Stack:** `Node.js` `Twilio` `Webhooks` `PostgreSQL` `Cron`
**Metric:** `event-triggered · opt-out safe · delivery receipts`

---

**`wf-02` · platform — `institute-management-system`**
### Institute Management System
*One system for admissions, attendance, fees and results*

**Summary (card):** Replaces the stack of spreadsheets an institute runs on. Students, staff, classes, fees and results in one place, with the routine paperwork automated out.

**Detail:** Built around the operational reality of a teaching institute rather than a generic CRM. Admissions produce a student record that flows straight into class rosters and fee schedules. Attendance is captured per session and rolls up into the reports administrators actually get asked for. Fee status drives automatic reminders, so collections stop depending on someone manually reviewing a ledger.

**Highlights**
- Student, staff, course and batch records with role-based access
- Session-level attendance capture with automated defaulter reports
- Fee schedules, invoicing, payment status and automated reminders
- Exam entry, grading and shareable result sheets
- Admin dashboard covering enrolment, collection and attendance at a glance

**Stack:** `React` `Node.js` `PostgreSQL` `Tailwind CSS` `REST`
**Metric:** `admissions → attendance → fees → results`

---

**`wf-03` · vision — `sentrix-ai-security`**
### SentriX AI
*Security Platform — turns recorded footage into a queue of ranked incidents*

**Summary (card):** Instead of watching hours of CCTV, teams get a ranked list of what actually happened, each entry timestamped and carrying its own visual evidence.

**Detail:** SentriX processes recorded surveillance footage frame by frame, identifying objects, tracking movement and recognising security-relevant events with a confidence score attached to every detection. High-priority detections generate a formal incident automatically — timestamp, clip, confidence — and drop into a tracking pipeline where staff categorise, update and resolve them. Cameras and zones are configured centrally, so a server room and a public lobby can carry different rules. A built-in assistant answers plain questions about historical incidents, which is usually faster than searching a log.

**Highlights**
- Frame-by-frame analysis of uploaded footage with confidence-scored detections
- Automatic incident generation with timestamps and attached visual evidence
- Multi-camera management and per-zone security rules
- Attendance and personnel movement tracking from the same visual pipeline
- Conversational assistant over historical incident data
- Single dashboard for cameras, zones, incidents and access

**Stack:** `Python` `OpenCV` `face-recognition` `React` `PostgreSQL` `FastAPI`
**Metric:** `6 modules · confidence-scored · evidence attached`

---

**`wf-04` · comms — `twilio-communication-platform`**
### Twilio Communication Platform
*SMS, voice and WhatsApp behind one API surface*

**Summary (card):** A single communication layer other products call into — routing, templates, delivery tracking and logs handled once instead of rebuilt per project.

**Detail:** Applications shouldn't each carry their own messaging plumbing. This platform centralises it: one endpoint accepts a message intent, resolves the channel and template, sends via Twilio, and records the outcome. Inbound messages and voice events are routed back to the right consumer through webhooks. Because delivery data lives in one place, cost and failure reporting is a query rather than an export.

**Highlights**
- Unified send API across SMS, voice and WhatsApp
- Two-way messaging with inbound webhook routing
- Template management with variable substitution
- Delivery status, failure reasons and per-channel cost logging
- Rate limiting, queueing and retry handling
- Bulk sends with scheduling and per-recipient personalisation

**Stack:** `Twilio API` `Node.js` `Express` `Webhooks` `Redis` `PostgreSQL`
**Metric:** `SMS · voice · WhatsApp · one endpoint`

---

**`wf-05` · orchestration — `flowbase-automation-suite`**
### Flowbase Automation Suite
*n8n Workflow Automation Hub — five AI workflows, no traditional backend*

**Summary (card):** n8n *is* the backend. Webhooks in, AI decisions in the middle, Sheets and Slack out, and a React dashboard reading straight off the workflow APIs.

**Detail:** Flowbase is the argument for event-driven automation made in full. Rather than a server with endpoints, n8n owns the entire lifecycle: it receives events through webhooks, processes them with the OpenAI API, calls third-party services, stores results in Google Sheets, notifies teams over Slack, and exposes the APIs the dashboard consumes. Five workflows cover five business domains — sales, support, finance, customer success and operations — and the dashboard gives one place to watch all of them run.

**Highlights — the five workflows**
- **AI Lead Scoring** — scores and categorises new leads as Hot, Warm or Cold, writes to Sheets, pings sales in Slack for immediate follow-up
- **AI Support Ticket Triage** — classifies each ticket by category and priority, drafts a professional reply, logs it, and alerts support for review
- **AI Failed Payment Follow-up** — reads the failure reason, writes a personalised recovery message, logs the payment, notifies finance
- **Weekly Account Health Summary** — scores accounts on usage, support activity, payment history and engagement, then flags risk with actionable insight for customer success
- **AI Automation Error Monitoring** — catches workflow failures, diagnoses root cause, assigns severity, logs the incident and escalates to ops in Slack

**Stack:** `n8n` `OpenAI API` `React` `Vite` `Tailwind CSS` `Google Sheets` `Slack` `Docker` `PostgreSQL` `Vercel`
**Metric:** `5 workflows · 5 domains · zero backend servers`

> **If you want six cards instead of five:** split this into `wf-05 N8N Workflow Automation Hub` (the engine, integrations, webhook architecture) and `wf-06 Flowbase Automation Suite` (the five workflows and the dashboard). The rail math is `cards + 2` panels — no other change needed.

---

## 10. Accessibility & performance floor

Non-negotiable, and cheaper to build in than to retrofit.

- **Reduced motion:** `usePrefersReducedMotion` kills the boot sequence, the pin, all scrub, the cursor and the 3D canvas. Content stays fully readable; reveals become instant. Verify by toggling the OS setting, not by trusting the code.
- **Keyboard:** every interactive element has a visible `--signal` 2px focus ring at 2px offset. Skip-to-content link is the first tabbable node. The pinned rail must not trap focus (§7.4).
- **Contrast:** body text on `--void` uses `#C9D2DC`, not `--wire`. `--wire` is for 1px lines and non-essential mono labels only.
- **Video:** always `muted playsInline`; never autoplay with sound; provide the lightbox with real controls; give each `<video>` an `aria-label` describing the project.
- **Canvas:** `aria-hidden`, `pointer-events: none`. It is decoration and must never be the only carrier of meaning.
- **Budgets:** LCP < 2.5s on 4G, CLS < 0.05, initial JS < 220KB gzipped. Dynamically import the three.js canvas with `ssr: false`. Cap DPR at `Math.min(devicePixelRatio, 2)`. Pause the render loop when the canvas is off-screen and on `visibilitychange`.
- **Degrade:** if WebGL is unavailable, render the wire as a static SVG path with the same amber pulse animated in CSS. The page must still make sense with the entire canvas removed.
- **SEO:** real `<h1>` in the hero, semantic `<section>` landmarks, OG image, JSON-LD `Organization`, sitemap. None of the display copy may live only inside canvas or CSS.

---

## 11. Build order

1. Tokens, fonts, layout shell, `site.config.ts`, `data/projects.ts` — no animation
2. All sections in static form, fully responsive, real copy. **Review this before adding motion.**
3. Lenis + ScrollTrigger wiring, section reveals, the ExecutionLog
4. `videos.json` + `useVideoSources` + `VideoFrame` all three states — with empty URLs, since that's the shipping condition
5. Project rail: pin and horizontal translate only
6. Rail 3D transforms, focus detection, video play/pause, progress segments, keyboard
7. Three.js wire + pulse shader + hero trigger node
8. Blueprint section transition, boot sequence, cursor
9. Reduced-motion and mobile passes; Lighthouse; keyboard-only walkthrough

---

## 12. Acceptance criteria

- [ ] Page renders complete and attractive with **every** `videos.json` value still `""`
- [ ] Adding one URL to `videos.json` makes that card play with **no code change and no rebuild**
- [ ] Rail pins, scrolls horizontally, and unpins cleanly — including after a browser resize (`invalidateOnRefresh`)
- [ ] At most one video is playing at any moment
- [ ] `prefers-reduced-motion` produces a fully readable, fully navigable page with no pin and no canvas
- [ ] Complete keyboard traversal top to footer without a trap
- [ ] Under 1024px: no pin, no horizontal scrollbar anywhere, no layout shift
- [ ] Lighthouse ≥ 90 performance, ≥ 95 accessibility on desktop
- [ ] Removing `WireCanvas` entirely still leaves a site worth shipping
- [ ] Nothing on the page uses a colour outside the six tokens

---

## 13. Things that would ruin this

Listed because they're the defaults an agent will drift toward:

- A second accent colour. There is one. It is amber.
- Purple/blue gradient meshes, glassmorphism cards, or a starfield. The canvas has one job: the wire.
- Scroll-jacking beyond the single rail pin. Everything else scrolls normally.
- Animating every element on entry. Reveals are for sections and rows, not for each chip and icon.
- Rounded, soft SaaS cards. `--r-card` is 4px on purpose.
- Stock photography or 3D blobs. If a slot has no asset, it gets the mono `AWAITING SOURCE` treatment (§5.3A) — which looks intentional, because it is.
- Marketing copy in place of specifics. Every claim on this page is a mechanism.
