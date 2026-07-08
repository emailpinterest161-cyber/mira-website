# Fable Website Build Brief — MIRA waitlist site

*The single prep doc for the Fable build session. Part 1 = the strategy (my expert answers, research-backed, for YOUR niche). Part 2 = the optimized, paste-ready prompts for Fable. Part 3 = the SEO machine. Part 4 = other high-leverage Fable builds. Part 5 = the demo scripts. Sources at the bottom.*

*Context that changes everything: **most traffic will arrive from an Instagram/TikTok link on mobile.** ~83% of waitlist + social traffic is mobile, and 53% of people abandon a page that takes >3s to load. Mobile-first isn't a preference here — it's the whole design. SEO/desktop is the secondary case.*

---

## 🔒 LOCKED COPY (source of truth — Fable pulls from here)

*Decided. These are the final strings unless Angelina changes them.*

### CTAs
- **Quiz-start button (hero):** `Get my read`
- **Final capture button:** `Save my spot`
- **Endpoint:** Beehiiv (free tier; built-in referral program for the v1.5 loop). Email = main field, phone = custom field. Fallback if custom fields snag on free tier: Formspree for the POST. **Wiring deferred** — build form UI now, connect to Beehiiv later with a cheaper model.
- **Fonts:** headline serif = **Fraunces**; body/UI/nav = **Inter** (Google Fonts). *Swap for the exact Canva fonts if known.*
- **Layout target:** `hero components/MOCKUP_hero_desktop.png`. Assets in `hero components/` (`asset_*` = use as layered PNGs; `REFERENCE_*` = rebuild live).

### Price / paywall (site: HOLD — no price on the site)
- **No price anywhere on the landing page.** Pre-launch, the site's only job is the signup. The first time a user ever sees $3.99/week should be **inside the SMS conversation**, at the moment of value — MIRA offers a paywalled action ("want me to show you on your face?" / "want the full routine?"), the user says yes, and the paywall appears in context. This makes price feel like an unlock, not a gate.
- **Monetization principle (capture for later):** the highest-value use cases/features should be the paywalled ones, surfaced *naturally and often* in conversation. The full trigger → paywall-message map is **bot-layer work → belongs in Image Arc / the bot brain**, not the site. Flagged as a KEY future task.

### Scope & positioning (locked)
- **Lead beauty-first** in all site copy — hair, makeup, skin, color, shade. It's the most believable, and it's where the proof lives (the demos + the 16 SEO pages).
- **Keep "image architect" as the distinctive angle — do NOT abandon it.** The idea that MIRA directs your *whole* image (proportion, style, how you show up) is a pattern-interrupt in a beauty space saturated with product-first content. It's a natural curiosity hook that isn't done to death — use it as MIRA's intriguing edge and the expansion story, layered on top of the beauty-first core. "Style, directed" stays as a forward pillar.
- Practically: beauty-first promise up front; image-architect as the "wait, there's more here" thread that makes MIRA feel bigger than a shade-matcher.

### Feature labels + sublines (hero feature row)
| Label | Subline |
|---|---|
| **Your best look, decoded** | your face, hair, and coloring — read in full, then pointed one direction. |
| **Your shade, matched** | your undertone read right — before you waste another $40. |
| **Routines that actually work** | hair and skin steps built for your type. nothing you don't need. |
| **Style, directed** | what to wear, what flatters, how to show up — head to toe. |

### Founder note (FINAL — locked)
> **From the Founder**
>
> For a long time, I thought celebrities looked so good because they were simply better-looking—or had access to better products.
> They don't.
> They have someone whose entire job is knowing what works for them.
> Someone who understands how hair, makeup, color, skin, and proportion interact to create a look that's completely personal.
> The rest of us are left trying to piece that knowledge together from TikTok, YouTube, Sephora, and endless recommendations—buying products that looked incredible on someone else and hoping they'll do the same for us.
> Most don't.
> Not because you're bad at beauty.
> Because beauty advice was never built around you.
> The problem was never that you needed another product.
> You needed someone to decode what actually works for your features, your coloring, your hair, and your proportions.
> That expertise has always existed.
> It just hasn't been accessible.
> So I built MIRA.
> The beauty industry sells products.
> MIRA gives you a stylist's eye.
> Text a photo, a product, a screenshot, or a TikTok, and MIRA gives you the kind of personalized guidance that used to belong only to people with stylists.
> Because you were never the problem.
> You were just never decoded.

*Reads in ~40 seconds. Use in full on the About/story section; the landing page can tease the last two lines ("you were never the problem. you were just never decoded.") and link to the full note.*

### SEO-page CTAs (per-article — the message-match rule)
**Why per-article:** a CTA that names the reader's *specific* problem converts better than a generic one — it continues the exact pain the article is about (message match). Easy to add/change later without Fable; it's just text on the page.

**Formula:** `[their specific pain, as a question] → [MIRA solves it, named] → [action]`

| Page (slug) | CTA |
|---|---|
| how-to-find-your-undertone | still not sure if you're warm, cool, or neutral? MIRA reads your undertone in one photo. → text MIRA |
| warm-or-cool-toned-test | warm or cool? stop second-guessing — MIRA settles it from a single selfie. → text MIRA |
| why-cool-pink-blush-grey-olive-skin | blush keeps going grey on you? MIRA finds the one that actually flushes your skin. → text MIRA |
| what-blush-for-warm-olive-skin | want a blush that reads like a real flush, not a bruise? MIRA picks yours. → text MIRA |
| why-foundation-looks-orange | foundation turning orange by noon? MIRA finds your true match from a photo. → text MIRA |
| how-to-match-foundation-undertone | tired of guessing foundation shades at the counter? MIRA matches yours from a photo. → text MIRA |
| high-contrast-vs-low-contrast-makeup | not sure how bold your makeup should go? MIRA reads your contrast and calls it. → text MIRA |
| why-black-eyeliner-looks-harsh | black liner always looking harsh on you? MIRA finds the definition that suits your face. → text MIRA |
| what-lip-color-for-warm-undertones | every nude washing you out? MIRA finds the lip that warms you up. → text MIRA |
| why-cool-makeup-washes-me-out | cool tones leaving you flat and grey? MIRA builds a palette that lights you up. → text MIRA |
| does-color-season-analysis-work | confused by color-season charts? skip the label — MIRA tells you why colors work on YOU. → text MIRA |
| what-makeup-suits-deep-autumn | know you're deep, warm coloring but not what to buy? MIRA turns it into your actual shades. → text MIRA |
| gold-or-silver-jewelry-undertone | gold or silver? MIRA reads your undertone and ends the debate. → text MIRA |
| why-curly-hair-frizzy-not-defined | curls frizzing instead of defining? MIRA builds the routine that clumps them right. → text MIRA |
| what-is-hair-porosity | don't know your porosity — or what to do about it? MIRA reads your hair and builds the routine. → text MIRA |
| why-edge-control-flakes-casts | edge control flaking and casting white? MIRA finds the formula that actually holds on you. → text MIRA |

---

## PART 1 — The highest-leverage conversion levers (my expert answers)

Ranked by impact for *your* offer, not generic. You said you have little website/CRO knowledge, so each one says what it is, why it works, and the proof.

### 1. Make the hook a "mini-read," not a bare email field ⭐ THE big one
Instead of only "enter your email," lead with a **3–5 tap interactive mini-read**: a few taps (undertone / hair type / your #1 beauty frustration) that ends at the email+phone capture and promises "your first read is waiting when MIRA launches."

**Why this is #1 for you specifically:** the entire beauty-personalization category (Curology, Prose, Function of Beauty) runs on quiz funnels, and the data is overwhelming — when people *start* a quiz, ~40% become a lead; a beauty brand that swapped a plain popup for a "find your routine" quiz saw list growth jump from **4% → 11% per month**; quiz subscribers have **2–3x the lifetime value** and beauty brands report **3–5x higher opt-in rates** vs. a standard form. And it's *perfectly* on-brand — **Mira reads you.** The quiz IS the product's promise in miniature. Bonus: every answer is **zero-party data** (undertone, hair type, concern) that seeds the user's profile so the very first text MIRA sends feels personal, not generic.

**The guardrail:** keep a plain email option visible too, so a cold skimmer can still convert in one tap. The quiz is the *higher-converting path*, especially from social — not the only path.

### 2. Message match — the page must "continue the video" ⭐
This is the #1 reason brands get high-CTR videos but low signups. When someone taps your TikTok link, the landing page has ~3 seconds to confirm the promise the video just made. If your video was "text a photo, get your real shade," the hero has to *echo that exact idea* — same words, same vibe. A mismatch = instant bounce.

**Practical build:** the hero headline/subhead should be easy to swap per campaign (or at minimum, the hero must clearly state the one thing your content promises). Don't make Fable hardcode copy so deep you can't change it later.

### 3. Show the product actually working — the animated iMessage demo ⭐
Your salvaged element. People don't sign up because they understand the concept; they sign up because they *see it work*. A real MIRA text exchange is the single most convincing thing on the page. Build it as a **live, animated chat that types itself out** (bubbles appear in sequence) — not a static screenshot. See Part 5 for the scripts.

### 4. Mobile-first layout + sub-3s load
Vertical single-column flow. CTA thumb-reachable. **Full-width button** on mobile. Big tap targets (min 44px). Live HTML text, not giant baked-in image files (this is why we're rebuilding your two text-images as real text). Compress the model/orb PNGs. Protect the <3s load like it's a KPI — because it is.

### 5. A sticky/persistent CTA on mobile
As they scroll your proof and how-it-works, a slim "Join waitlist" bar stays pinned at the bottom of the screen. A convinced scroller should never have to hunt for the box. Reliable lift, near-zero cost.

### 6. First-person, high-contrast CTA button
"Get my early access" / "Save my spot" beats "Join Waitlist" (~+25% via the endowment effect — they feel ownership before signing up). Button color must *contrast* the page (your purple palette is soft — the button needs to pop against it, not blend). Full-width on mobile.

### 7. Honest social proof at the point of capture
Social proof next to the form lifts conversion ~40% — but you're at zero signups, so **do not fake it.** Use a founding-member frame now ("first 500 get founding pricing"), switch to a real live counter once the number is worthy. (See the press-logo warning in Part 6 — this matters.)

### 8. Subtle animation, not heavy
Micro-interactions only: chat bubbles typing in, the orb gently floating, sections fading in on scroll, a soft pulse on the button. Nothing that costs load time. Motion should feel *alive and premium*, never busy. Speed always wins the tie.

---

## PART 1B — Additional pages (research-backed, for waitlist + mobile)

Your conversion goal is one email/phone into the list. Every page in the main nav is an exit door before that happens — so most "pages" should be **scroll sections on the one page**, and only a few earn separate-page status.

**Build as sections on the single page:** hero + capture · the mini-read quiz · the animated proof demo · how-it-works (3 steps) · founder note · repeat capture · footer.

**Earn a separate page:**
- **The quiz flow** (if it's more than 3 taps) — its own light, fast flow that ends at capture.
- **Privacy + Terms** — footer links. Boring, but they *raise* conversion slightly because handing a phone number to a beauty AI triggers a "is this legit" reflex.
- **The `/read/` SEO pages** — separate, and deliberately kept OUT of the main nav (see Part 3).

**Do NOT build yet (these lower waitlist conversion pre-launch):** a pricing page, an About/company page, a blog index, a fat nav bar. They scatter attention and invite comparison-shopping before anyone's committed. On mobile, nav = a hamburger with 2–3 items max (How it works · About/founder · Join).

---

## PART 2 — The optimized Fable prompts (paste-ready)

*Fable 5 builds the front-end. Feed these in order, one change per prompt, approve its plan before it builds. It reads FILES by path — so the assets below must be on-device (not cloud-only) in the connected folder.*

### 🚦 Pre-flight checklist (confirm before running Prompt 0)
- [x] **Composed mockup on disk:** `hero components/MOCKUP_hero_desktop.png` — the exact layout target.
- [x] **Layerable transparent assets** (`hero components/`): `asset_model.png` · `asset_orb.png` · `asset_logo_mira.png` · `asset_gradient_bg.png` · `asset_saturn_rings.png`.
- [x] **Reference-only — do NOT use as images, rebuild live:** `REFERENCE_headline_text.png` + `REFERENCE_waitlist_form.png` (rebuild as live text) · `REFERENCE_nav_bar.png` (rebuild as a live CSS gradient nav — responsive, clickable, crisp).
- [ ] **Assets downloaded, not cloud-only** — open each once so OneDrive makes a local copy Fable can read.
- [x] **Fonts:** headline serif = **Fraunces**; body/UI/nav sans = **Inter** (both free on Google Fonts). *Swap in the exact Canva fonts if you know them.*
- [x] **Copy** — all locked in 🔒 LOCKED COPY (H1, CTAs, labels+sublines, founder note, quiz questions).
- [x] **Endpoint wiring is DEFERRED** — Fable builds the form UI only; wire it to Beehiiv later with a cheaper model.

### ▶ How to run this (workflow)
- **One chat, start to finish.** Build the whole site in a single Fable 5 / Claude Code session so the code + context persist. Don't open new chats between prompts — you'd lose the built code.
- **Load context ONCE, up front.** The folder Fable builds in must contain: this brief, `Master_Context_Sheet.md`, and the `hero components/` folder. Building in a fresh repo? Copy those three in first. Prompt 0 has Fable read them — you do NOT re-attach each message.
- **One prompt per message, in order (0 → 5).** Send Prompt 0, approve its plan, then 1→5 as separate messages. "One change per prompt" beats a kitchen-sink prompt.
- **Why the prompts are short (by design):** the depth lives in this brief (LOCKED COPY + assets), which Fable reads in Prompt 0 and keeps in context. Prompts are the atomic "do this next"; the brief is the reference. If Fable forgets a detail, say "re-read the LOCKED COPY section."
- **Competitor teardown runs in a SEPARATE parallel chat** (no dependency on the site).

---

**Prompt 0 — orient it (paste first):**
> You're building a single-page, mobile-first pre-launch **waitlist landing page** for MIRA — a beauty advisor delivered over text ("Beauty Advice, Texted."). Most visitors arrive from Instagram/TikTok links on mobile, so mobile is the primary design; desktop is secondary. Before building, read this brief, the Master Context Sheet, and — most importantly — the composed mockup at `hero components/MOCKUP_hero_desktop.png`, which is the exact desktop layout to match (adapt it to a single column on mobile). Then give me (a) a proposed section-by-section structure, (b) the questions you need answered, and (c) your plan for the mobile layout and load speed. Wait for my approval before writing code. Do not decide any copy — final strings are in the LOCKED COPY section of this brief.

**Prompt 1 — the hero:**
> Build the hero, matching the layout in `hero components/MOCKUP_hero_desktop.png`, mobile-first (single column on phone). Headline "Beauty Advice, Texted." Subhead "Your personal beauty assistant, right in your messages." **Fonts:** headline serif = **Fraunces**, body/UI = **Inter** (Google Fonts). Primary hero button = **"Get my read"** (launches the mini-read quiz — Prompt 3); also show a plain "enter your email" + **"Save my spot"** as the skip-the-quiz option, as in the mockup. Use these transparent PNGs from `hero components/` as layered elements: `asset_model.png` (model), `asset_orb.png` (aura orb), `asset_logo_mira.png` (wordmark), `asset_gradient_bg.png` (background wash), `asset_saturn_rings.png` (orbit rings behind the model). Build the **nav bar as a live CSS gradient bar** (use `REFERENCE_nav_bar.png` only as a visual guide) — not the image. Do NOT bake any text into images; all text is live HTML (`REFERENCE_headline_text.png` and `REFERENCE_waitlist_form.png` show the intended styling — reproduce as real text). Keep total load under 3 seconds. Minimal nav (hamburger on mobile: How it works · About · Join).

**Prompt 2 — the animated proof demo:**
> Below the hero, build an animated iMessage-style chat that types itself out — bubbles appear in sequence, like a real text thread. Use the two provided conversation scripts. Style it as MIRA's texts (brand purple) vs. the user's replies. This must look and feel like a real iMessage thread, not a screenshot. Mobile-first; it should be the visual centerpiece on a phone screen.

**Prompt 3 — the mini-read quiz (the conversion engine):**
> Build a 5-step interactive "mini-read" that launches from the hero "Get my read" button. Questions (LOCKED — use verbatim, lowercase):
> 1. *your undertone situation?* → warm · cool · neutral · no idea (that's what i'm for)
> 2. *your hair — what are we working with?* → straight · wavy · curly · coily · color-treated
> 3. *what frustrates you most right now?* → my shade never matches · my hair won't behave · i don't know what suits me · i waste money on the wrong products
> 4. **[capture email]** — "your read's almost ready. where do i send your spot?"
> 5. *what do you want most?* → look put-together daily · nail one big event · stop wasting money · a full glow-up → then **[capture phone]** — "last thing — where should MIRA text you?"
>
> Each step is one tap, one screen, mobile-first, with a progress indicator. Frame the email capture as "your first read is waiting when MIRA launches." Keep a plain "just join with email" option visible for anyone who skips the quiz.

**Quiz design notes (research-backed — apply when we draft the questions):**
- **~5 questions is the sweet spot.** Lead-gen quizzes convert best at 5–7 questions; completion drops sharply past 7. Relevant quizzes average ~70% completion and ~41% opt-in — vs. ~1.9% for a standard popup. So the quiz isn't just on-brand, it's a ~20x better capture mechanism than a plain form.
- **Capture the email after question 3** — when they're invested but before the payoff — to leverage completion/sunk-cost bias (Zeigarnik). Use Q4–5 to grab the phone number + one bonus data point, framed as "personalizing your spot," not "more questions."
- **Draft flow (finalize later):** undertone → hair type → biggest frustration → [capture email] → goal → where should MIRA text you (phone).
- Every answer is **zero-party data** that seeds the user's profile so MIRA's first text lands personal, not generic — the quiz does double duty as capture + onboarding.
- *Questions are now LOCKED (in Prompt 3 above). Bonus: Q3 and Q5 double as market research — they reveal what your waitlist actually struggles with and wants.*
- Sources: [Interact — how many quiz questions](https://help.tryinteract.com/en/articles/10752954-how-many-questions-should-my-quiz-have-to-maximize-conversions), [Riddle — lead-gen quiz opt-in rates](https://www.riddle.com/blog/use-cases/data-collection/lead-generation-quizzes-zero-party-data/).

**Prompt 4 — how it works + founder + repeat capture:**
> Add a 3-step "how it works" section (text a photo → MIRA reads it → you get the verdict), a short founder note [I'll provide the copy], and a repeat capture at the bottom. Add a slim sticky "Join waitlist" bar pinned to the bottom of the mobile viewport that appears after the user scrolls past the hero.

**Prompt 5 — wire the capture:**
> Build the email + phone capture form UI and the submit → thank-you state (confirm they're in; leave a clean placeholder/hook for the referral/position mechanic — v1.5, not now). **Do NOT wire it to a live email list** — leave the form action as a clearly-labeled placeholder; the Beehiiv connection gets done later with a cheaper model. Add a one-line trust note near the form ("No spam. Just first access.") and footer links to Privacy and Terms.

---

## PART 3 — The SEO/AEO machine (how to structure it, and how hidden)

*This is Fable Block 2, after the site exists. You have `queries.json` (16 pages) ready. Here's how they should be built and where they live.*

**What each page is:** one page = one real beauty question (from queries.json). These are **doorways from Google/AI search**, not a browse experience. Someone types "why does my foundation look cakey" → lands on your page → gets a real answer → sees a MIRA CTA. That's the whole funnel.

**How to structure each page (AEO = answer-engine optimization, the 2026 way):**
1. **The question is the H1** — and goes in the page title tag + meta description (search engines and AI answer-bots match the question to your page).
2. **Answer-first:** a direct **40–60 word answer at the very top**, before anything else. This is what Google's AI Overview and featured snippets pull. Answer the question immediately, then earn the read for depth.
3. **Then depth in H2 sections** — the "why," the how-to, the product specifics, in MIRA's voice.
4. **FAQ block at the bottom with FAQ schema markup** — structured so machines can parse it. (Tell Fable: "add FAQ schema / structured data.")
5. **Internal links:** each page links to 2–3 related `/read/` pages (use the `related_slugs` in queries.json). This builds "topical authority" — search engines reward a tight web of related answers.
6. **Conversion path — every page ends with a MIRA CTA:** "want this answered for YOUR face? MIRA reads your photo and tells you. join the waitlist." The SEO page's job is to funnel *inward* to the waitlist.

**How hidden should the nav be?** Keep the `/read/` pages **out of the main navigation entirely.** Reasons: they'd clutter your clean hero, and they're not meant to be browsed top-down — they're meant to be *entered* from search. Make them discoverable via: (a) a **footer link** ("Beauty answers" → a simple `/read/` index page), (b) the **XML sitemap** you submit to Google Search Console, and (c) **internal links** between the pages. So: invisible in the primary nav, fully discoverable to Google and to anyone who lands on one. The homepage stays a focused conversion machine; the SEO pages are a separate acquisition layer feeding it.

**Why bother:** brands pairing programmatic SEO with AEO structure capture dramatically more AI-driven traffic than plain SEO. It's the one thing Fable is uniquely good at that keeps paying off for months after launch. Don't skip it.

---

## PART 4 — Other high-leverage things to build in Fable (beyond the basic site)

Fable only builds front-end HTML, so "high-leverage Fable builds" = interactive front-end things that move the business:

1. **A scripted "try MIRA" interactive demo.** Let the visitor *experience* MIRA before joining: they tap one of 3 preset questions (or a photo), and a scripted MIRA response types out. Not a real backend — a canned, on-rails demo. This converts hard because it moves them from *understanding* to *experiencing*. Highest-leverage build after the core page.
2. **The mini-read quiz** (Part 2, Prompt 3) — already the conversion engine.
3. **The SEO machine** (Part 3) — the compounding acquisition layer.
4. **A shareable "your read" result card.** When someone finishes the quiz, generate a pretty, branded result card they can screenshot/share to their story. This seeds the referral loop (v1.5) and turns every signup into potential reach.
5. **The post-signup thank-you state** built to later hold the referral/position mechanic (v1.5 — leave the hook, don't build the loop yet).

---

## PART 5 — Demo scripts for the showcase (your note: "strongest use cases → demo questions")

Your instinct is exactly right: pick the strongest, most *universal* use cases and dramatize them. Lead with the one that speaks to the most people. Keep your existing blush one; here are non-blush options for the "second example" and beyond. All in MIRA's voice (lowercase, verdict, specific).

**Demo A — shade/shopping (your existing one, keep):**
> at sephora — rare beauty blush in "hope"?
> skip hope. cool mauve on your warm-olive skin reads like a bruise, not a flush.
> get "joy" instead. want me to show you on your face first?
> omg yes

**Demo B — diagnostic (non-blush, RECOMMENDED as #2 — most universal):**
> why does my foundation always go cakey by noon??
> it's not the foundation. it's the prep.
> you're layering over dry patches — powder's got nothing to grip.
> hydrating primer, press don't rub. want the two exact products?
> yes please

**Demo C — the daily loop / "would this trend work on me":**
> [sends a tiktok] would this glazed-skin thing work on me?
> on you? yes — but not that product.
> your t-zone runs oily, that balm slides off by lunch.
> same look, longer wear. want the routine?

**Why B as your second:** "cakey foundation" is a near-universal frustration, and the *diagnostic* twist ("it's not the foundation, it's the prep") shows MIRA is smart, not just a product-matcher. It proves the intelligence, which is the moat.

---

## Open decisions I still need from you
*Resolved and moved to 🔒 LOCKED COPY: endpoint (Beehiiv), quiz (adopted), CTAs, feature labels + sublines, founder note (FINAL), price (hold — no price on site), scope (beauty-first lead + image-architect as the distinctive angle).*

Still open:
- **Nothing blocking the build.** Quiz questions locked, fonts named (Fraunces + Inter), mockup + assets in place, endpoint wiring deferred to a later cheaper-model pass. Remaining niceties: confirm the exact Canva fonts if you'd rather not use the Fraunces/Inter equivalents; export a mobile mockup if you have one (optional — Fable can derive mobile from the desktop mockup).

---

## Sources
- [Mobile/social landing conversion — TikTok Landing Page Optimization 2026](https://adsmcp.com/blog/tiktok-landing-page-conversion-optimization/)
- [What actually converts on TikTok landing pages 2026 — TikAdTools](https://tikadtools.com/blog/tiktok-ads-landing-page/)
- [Quiz funnels for beauty/skincare — Heyflow](https://heyflow.com/blog/quiz-funnel-builder-beauty-skincare/)
- [Quiz conversion rate report — Interact](https://www.tryinteract.com/blog/quiz-conversion-rate-report/)
- [Zero-party data + quiz funnels boost personalization — Single Grain](https://www.singlegrain.com/digital-marketing/zero-party-data-methods-that-boost-personalization-by-217/)
- [Function of Beauty dynamic landing page — ConvertFlow](https://www.convertflow.com/call-to-action/function-of-beauty-landing-page)
- [Answer Engine Optimization (AEO) comprehensive guide 2026 — CXL](https://cxl.com/blog/answer-engine-optimization-aeo-the-comprehensive-guide/)
- [Programmatic SEO & AEO synergy 2026 — aeoengine](https://aeoengine.ai/blog/programmatic-seo-aeo-synergy)
