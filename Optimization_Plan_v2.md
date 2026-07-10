# MIRA Waitlist Site — Optimization Plan v2 (Discovery-informed)

*Produced 2026-07-10 by the Fable discovery session (reference study → blind-spot pass → founder interview). Execution: **Sonnet session in `MIRA_Build/website/`**, one step per prompt, commit per step. `fable5_1` is the untouched copy-source. NO copy marked 🔒 may change; everything marked **PROPOSED COPY** requires Angelina's explicit sign-off before it ships.*

---

## DECISIONS (locked in the 2026-07-10 interview)

1. **Mobile hero = demo-first.** Desktop keeps the composed `MOCKUP_hero_desktop.png` layout. On mobile (≤760px), the animated MIRA thread (compact) is visible in/at the first viewport; model art moves lower.
2. **Founder gets name + photo.** "— Angelina, founder" + small editorial portrait beside the note. Note text itself stays FINAL, untouched.
3. **Phone capture stays, with SMS consent microcopy** at every phone field. Consent timestamp stored → documented A2P 10DLC opt-in evidence for the backend build.
4. **Q1 chips live in the hero.** The four undertone answers are tappable chips; a tap opens the quiz at Q2 with undertone pre-filled. "Get my read" button remains.
5. **Quiz payoff = one-line read-back now; shareable result card = v1.5.** Card's data schema is designed NOW (quiz payload forward-compatible with the `[Season] · [Venus] · [Execution]` v6 identity format) with an explicit placeholder hook so it can't get lost.
6. **Message-match hero variants: build now** — `?v=` param, default = locked H1, 2–3 campaign variants (strings need approval).
7. **Sonnet executes** this plan; Fable produced it. One prompt per step.

## REFERENCE PATTERNS BEING APPLIED (from the live walkthroughs)

- **Goodnight Tape:** desire-question-before-email capture (their "free gift" popup leads with "what do you need most?") → our hero Q1 chips. Headline-ized reviews + visible imperfection → future-proof pattern only, no fake proof.
- **Rayna:** one repeated signature marker (their score chip) → MIRA's **verdict stamp**. Verb-first labeling (already largely ours).
- **rhode:** rigid per-section grammar, pill-button consistency, lowercase display confidence, real counts as furniture (later).
- **Aesop:** two-word editorial kicker above each section H2; quiz framed as service ("let MIRA take the lead"); institutional trust lines; one quiet CTA per section.
- **Tatcha (NOT walked live — site blocked automation; from known design system):** calm percentage-proof formatting — reserved for when real quiz stats exist.

---

## EXECUTION STEPS (in order, one Sonnet prompt each)

### Step 0 — Share/head hygiene (zero-risk, do first)
- Add `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card` (summary_large_image) to `site/index.html`, `privacy.html`, `terms.html`.
- Add favicon (derive from `asset_logo_mira.png`).
- **Asset needed from Angelina:** a 1200×630 OG image (can be composed from mockup model + wordmark; Sonnet may draft it from existing assets for approval).
- Verify: paste the URL into an OG debugger / check `<head>` renders card correctly.

### Step 1 — Consent + trust microcopy
- At BOTH phone fields (quiz `data-step="phone"`, final form `#final-phone`), directly under the input:
  > **PROPOSED COPY:** "by sharing your number you agree MIRA may text you when doors open. reply STOP anytime. msg&data rates may apply."
- Capture `consent_ts` (ISO timestamp) in the form payload whenever phone is submitted.
- Keep "No spam. Just first access." at email capture points.
- Verify: microcopy visible on mobile without pushing the submit button below the fold.

### Step 2 — Section kicker grammar (Aesop pattern)
Small Inter uppercase kicker (letter-spaced, muted) above each section H2:
- demo section → **PROPOSED COPY:** "the proof"
- how-it-works → **PROPOSED COPY:** "the method"
- founder → keep existing "From the Founder" (already the kicker)
- final capture → **PROPOSED COPY:** "your spot"
- Hero gets NO kicker (H1 stands alone).
- Verify: consistent size/spacing token across all four; no new font weights loaded.

### Step 3 — Hero Q1 chips
- Under the hero subhead: four pill chips, verbatim 🔒 quiz Q1 answers: `warm` · `cool` · `neutral` · `no idea (that's what i'm for)`.
- Tap → records undertone answer → opens quiz overlay at Q2. "Get my read" still opens at Q1. The plain email capture stays as-is.
- Mobile: chips wrap 2×2; min 44px tap targets.
- Verify: chip tap pre-fills undertone in the payload; quiz progress dots reflect the skipped step.

### Step 4 — Quiz payload schema + read-back + resume + v1.5 hooks
**(a) Structured payload** (single source of truth for capture + future card):
```json
{
  "capture_version": 2,
  "undertone": "warm|cool|neutral|no idea",
  "hair": "straight|wavy|curly|coily|color-treated",
  "frustration": "shade|behave|suits|money",
  "goal": "daily|event|money|glowup",
  "email": "", "phone": "",
  "consent_ts": null,
  "profile_seeds": { "season": null, "venus": null, "execution": null }
}
```
`profile_seeds` fields are RESERVED for the v6 stacked identity (`[Season] · [Venus] · [Execution]`) — the quiz cannot produce them yet (Venus needs birth data; Execution needs photos). They exist so the v1.5 result card and the backend profile ingest the same object without a migration. Document the mapping note in code: undertone = season-axis seed, hair = execution-texture seed.

**(b) One-line read-back on the quiz "done" step**, assembled from their taps. Template:
> **PROPOSED COPY:** "[undertone] undertone. [hair] hair. [frustration echo] — you're exactly who MIRA reads best. your full read texts first."

Frustration echo table (**PROPOSED COPY**):
| answer | echo |
|---|---|
| shade never matches | "shades that keep missing" |
| hair won't behave | "hair that won't listen" |
| don't know what suits me | "no one's ever told you what suits you" |
| waste money | "money spent on other people's products" |

("no idea" undertone renders as "undertone: unread — yet.")

**(c) localStorage resume:** answers persist under a `mira_read_v2` key; abandoning at the email step and returning resumes the quiz where they left off.

**(d) v1.5 placeholders (must not get lost):**
```html
<!-- v1.5: shareable result card renders [Season] · [Venus] · [Execution] from profile_seeds. Do not remove. -->
<div id="result-card-hook" hidden></div>
```
placed beside the existing `#referral-hook` in both the quiz done-step and final thanks state.
- Verify: full quiz run produces the read-back with correct slots; refresh mid-quiz resumes; payload logs the full object.

### Step 5 — The verdict stamp (signature marker)
- In the demo thread, the key verdict sentence of each MIRA exchange ("skip hope." / "it's not the foundation. it's the prep.") gets one subtle, repeatable treatment — a thin brand-purple underline or a tiny "the verdict" micro-tag. ONE treatment, used identically everywhere it appears (demo now; SEO-page CTAs and result card later).
- Clinical, not sticker-y. If it fights the iMessage illusion, drop the tag form and keep the underline form.
- Verify: reads clearly on mobile at bubble font size; reduced-motion unaffected.

### Step 6 — Founder section upgrade
- Add editorial portrait (small, warm, not corporate) + signature line "— Angelina, founder of MIRA" beneath the tease quote.
- **Asset needed from Angelina: the photo.** Everything else in the note is 🔒 FINAL — no text edits.
- Verify: portrait lazy-loads; section weight stays light.

### Step 7 — Message-match hero variants
- `?v=` URL param swaps H1 + subhead ONLY (no layout shift). Unknown/absent param → 🔒 default "Beauty Advice, Texted." Never index variants (canonical stays `/`).
- **PROPOSED COPY (need approval):**
  - `?v=shade` → H1 "Your shade, matched." / sub "stop guessing at the counter. MIRA reads your undertone from one photo."
  - `?v=cakey` → H1 "Cakey by noon? It's not the foundation." / sub "MIRA reads what your skin actually needs — from one photo."
  - `?v=curls` → H1 "Curls that finally clump right." / sub "your hair, actually read — routine included."
- Verify: param swap works with JS, falls back clean without.

### Step 8 — Mobile demo-first hero restructure (biggest change, done last, isolated commit)
- **≤760px only:** compact demo phone (Demo A exchange only — 4 bubbles, auto-typing on load) appears within the first scroll after H1 + subhead + Q1 chips; model art moves to a reduced backdrop or a lower editorial moment. The full two-script thread stays in the demo section.
- **Desktop (>760px): unchanged** — mockup composition preserved exactly.
- Implementation guardrails: don't duplicate the full thread DOM — either a second minimal instance driven by the same JS, or CSS reordering of a shared component. No new image assets. First-viewport load stays <3s on throttled 4G (test it).
- The 4 feature callouts on mobile move below the compact demo (stacked or 2×2), never overlapping it.
- Verify: Lighthouse mobile before/after; CLS ≈ 0; reduced-motion shows the completed thread statically; JS-off shows static bubbles (noscript fallback), never an empty phone.

### Step 9 — Full verification pass (release gate)
- [ ] Lighthouse mobile: performance ≥ 90, <3s LCP on throttled 4G
- [ ] `prefers-reduced-motion` honored everywhere (demo, reveals, orb)
- [ ] Sticky CTA never overlaps the final form / iOS safe-area respected
- [ ] JS-off: page readable, demo shows static thread, forms still render
- [ ] Quiz: complete run, abandon-and-resume, chip-entry run, skip-to-email run
- [ ] OG card renders on iMessage/IG/WhatsApp link preview
- [ ] All 🔒 locked strings byte-identical to LOCKED COPY (diff against the brief)
- [ ] No price appears anywhere; no banned words (Master Context list)

---

## EXPLICITLY OUT OF SCOPE (v1.5+ / other builds)
- Shareable result card build (schema + hooks land now; card renders when the SMS engine is live)
- Referral/position mechanic (`#referral-hook` untouched)
- SEO `/read/` pages (Part 6·D, separate build)
- Beehiiv wiring — still deferred, **BUT: it must be wired before the first real content push. Every signup today goes nowhere. Sequence it immediately after this plan ships.**
- Any pricing anywhere on the site (🔒)

## OPEN ITEMS NEEDING ANGELINA
1. Sign-off on every **PROPOSED COPY** string above (kickers, consent line, read-back table, variant H1s)
2. Founder portrait photo file → `MIRA_Build/website/` 
3. OG image (or approve Sonnet composing one from existing assets)
4. Approval of this plan as a whole before any code is written
