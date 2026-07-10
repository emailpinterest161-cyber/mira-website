// MIRA waitlist — interactions.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Message-match hero variants (?v=) ----------
// H1 + subhead only, no layout restructure. Unknown/absent param keeps the
// 🔒 default "Beauty Advice, Texted." Variants are never indexed — canonical stays "/".
const HERO_VARIANTS = {
  shade: {
    h1: 'Your shade, matched.',
    sub: 'stop guessing at the counter. MIRA reads your undertone from one photo.',
  },
  cakey: {
    h1: 'Cakey by noon? It’s not the foundation.',
    sub: 'MIRA reads what your skin actually needs — from one photo.',
  },
  curls: {
    h1: 'Curls that finally clump right.',
    sub: 'your hair, actually read — routine included.',
  },
};

(function applyHeroVariant() {
  const key = new URLSearchParams(window.location.search).get('v');
  const variant = key && HERO_VARIANTS[key];
  if (!variant) return;
  const h1 = document.querySelector('.hero__h1');
  const sub = document.querySelector('.hero__sub');
  if (h1) h1.textContent = variant.h1;
  if (sub) sub.textContent = variant.sub;
})();

// ---------- Mobile nav ----------
const burger = document.getElementById('nav-burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});

navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// ---------- Viewport triggers ----------
// One rAF-throttled scroll pass drives reveals, the demo, and the sticky bar.
// (Deliberately not IntersectionObserver — it proved unreliable in embedded
// webviews, and a missed callback would leave content invisible.)
const viewH = () => window.innerHeight || document.documentElement.clientHeight;
// true once the element has reached (or been scrolled past) the trigger line —
// jumping past via an anchor link must still count, or content stays hidden
const enteredView = (el, frac = 0.85) => el.getBoundingClientRect().top < viewH() * frac;

const revealEls = new Set(document.querySelectorAll('.reveal'));
const heroSection = document.querySelector('.hero');
const finalSection = document.getElementById('join-final');
const stickyCta = document.getElementById('sticky-cta');
const thread = document.getElementById('demo-thread');
let demoStarted = false;

if (reducedMotion) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
  revealEls.clear();
}
if (stickyCta) stickyCta.hidden = false;

function viewportTick() {
  revealEls.forEach((el) => {
    if (enteredView(el)) {
      el.classList.add('is-visible');
      revealEls.delete(el);
    }
  });

  if (thread && !demoStarted && enteredView(thread, 0.7)) {
    demoStarted = true;
    if (reducedMotion) {
      Array.from(thread.children).forEach((el) => el.classList.add('is-shown'));
    } else {
      playThread(thread);
    }
  }

  if (stickyCta) {
    const pastHero = heroSection.getBoundingClientRect().bottom < viewH() * 0.2;
    const overFinal = finalSection.getBoundingClientRect().top < viewH() * 0.85;
    stickyCta.classList.toggle('is-active', pastHero && !overFinal && quiz.hidden);
  }
}

let tickQueued = false;
function queueTick() {
  if (tickQueued) return;
  tickQueued = true;
  requestAnimationFrame(() => { tickQueued = false; viewportTick(); });
}
window.addEventListener('scroll', queueTick, { passive: true });
window.addEventListener('resize', queueTick, { passive: true });
// Heartbeat: some embedded webviews suppress scroll/rAF callbacks entirely;
// a timer is the one driver that fires everywhere. Three rect reads per tick — negligible.
setInterval(viewportTick, 300);

// ---------- Animated iMessage demo ----------
// Bubbles play in sequence once the phone scrolls into view (or on load, for
// the compact hero copy); MIRA's messages get a typing indicator first.
// Shared by #demo-thread and #demo-thread-compact — same driver, two instances.
async function playThread(threadEl) {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const el of Array.from(threadEl.children)) {
    const delay = Number(el.dataset.delay || 900);
    if (el.dataset.typing) {
      const typing = document.createElement('span');
      typing.className = 'typing';
      typing.setAttribute('aria-hidden', 'true');
      typing.innerHTML = '<span></span><span></span><span></span>';
      threadEl.insertBefore(typing, el);
      await wait(delay);
      typing.remove();
    } else {
      await wait(delay);
    }
    el.classList.add('is-shown');
  }
}

// Compact hero demo — mobile-only (≤760px), auto-plays on load since it's
// already in the first viewport (no scroll-trigger needed).
const compactThread = document.getElementById('demo-thread-compact');
if (compactThread && window.matchMedia('(max-width: 760px)').matches) {
  if (reducedMotion) {
    Array.from(compactThread.children).forEach((el) => el.classList.add('is-shown'));
  } else {
    playThread(compactThread);
  }
}

// ---------- Capture forms (UI only — Beehiiv wiring deferred) ----------
// Answers + contact are held in `lead`; the later Beehiiv pass POSTs this shape.
// `profile_seeds` is reserved for the v6 stacked identity ([Season] · [Venus] · [Execution]) —
// the quiz can't produce real values yet (Venus needs birth data, Execution needs photos).
// Mapping note for when that lands: undertone seeds the season axis, hair seeds the execution-texture axis.
const lead = {
  capture_version: 2,
  undertone: null,
  hair: null,
  frustration: null,
  goal: null,
  email: '',
  phone: '',
  consent_ts: null,
  profile_seeds: { season: null, venus: null, execution: null },
};

const validEmail = (input) => input.checkValidity() && input.value.trim() !== '';

// Hero capture — quick path
document.getElementById('join').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.getElementById('capture-note');
  const email = document.getElementById('hero-email');
  if (!validEmail(email)) {
    note.textContent = 'that email doesn’t look right — try again?';
    note.hidden = false;
    email.focus();
    return;
  }
  lead.email = email.value.trim();
  note.textContent = 'you’re in — your read is saved for launch. 💌';
  note.hidden = false;
  email.value = '';
});

// Final capture — email + optional phone → thank-you state
const finalForm = document.getElementById('final-form');
finalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.getElementById('final-note');
  const email = document.getElementById('final-email');
  const phone = document.getElementById('final-phone');
  if (!validEmail(email)) {
    note.textContent = 'that email doesn’t look right — try again?';
    note.hidden = false;
    email.focus();
    return;
  }
  lead.email = email.value.trim();
  const finalPhone = phone.value.trim();
  if (finalPhone) {
    lead.phone = finalPhone;
    lead.consent_ts = new Date().toISOString();
  }
  finalForm.hidden = true;
  document.getElementById('final-thanks').hidden = false;
});

// ---------- Mini-read quiz ----------
const quiz = document.getElementById('quiz');
const quizSteps = Array.from(quiz.querySelectorAll('.quiz__step'));
const quizDots = Array.from(quiz.querySelectorAll('.quiz__dot'));
const stepOrder = ['1', '2', '3', '4', '5', 'phone', 'done'];
let stepIndex = 0;
let lastFocused = null;

// ---------- Read-back copy ----------
const FRUSTRATION_ECHO = {
  'shade never matches': 'shades that keep missing',
  "hair won't behave": 'hair that won’t listen',
  "don't know what suits me": 'no one’s ever told you what suits you',
  'waste money': 'money spent on other people’s products',
};

function undertoneSegment(value) {
  if (value === 'no idea') return 'undertone: unread — yet.';
  return `${value} undertone.`;
}

function buildReadback() {
  const hairPart = lead.hair ? `${lead.hair} hair.` : '';
  const echo = FRUSTRATION_ECHO[lead.frustration] || '';
  return `${undertoneSegment(lead.undertone)} ${hairPart} ${echo} — you’re exactly who MIRA reads best. your full read texts first.`;
}

// ---------- localStorage resume ----------
const RESUME_KEY = 'mira_read_v2';

function saveProgress() {
  try {
    localStorage.setItem(RESUME_KEY, JSON.stringify({ lead, stepIndex }));
  } catch (err) { /* storage unavailable (private mode, quota) — resume just won't work */ }
}

function clearProgress() {
  try { localStorage.removeItem(RESUME_KEY); } catch (err) { /* no-op */ }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(RESUME_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) { return null; }
}

function showStep(index) {
  stepIndex = index;
  const id = stepOrder[index];
  quizSteps.forEach((s) => { s.hidden = s.dataset.step !== id; });
  // progress dots track the 5 numbered steps; phone/done keep all lit
  const numeric = Number(id);
  quizDots.forEach((dot, i) => {
    const n = i + 1;
    dot.classList.toggle('is-done', Number.isNaN(numeric) ? true : n < numeric);
    dot.classList.toggle('is-current', !Number.isNaN(numeric) && n === numeric);
  });
  const focusTarget = quiz.querySelector(`.quiz__step[data-step="${id}"] .quiz__opt, .quiz__step[data-step="${id}"] input, .quiz__step[data-step="${id}"] button`);
  if (focusTarget) focusTarget.focus();

  if (id === 'done') {
    const readback = document.getElementById('quiz-readback');
    if (readback) readback.textContent = buildReadback();
    clearProgress();
  } else {
    saveProgress();
  }
}

function openQuiz(startId = '1') {
  lastFocused = document.activeElement;
  quiz.hidden = false;
  document.body.classList.add('quiz-open');
  queueTick();
  showStep(stepOrder.indexOf(startId));
}

function closeQuiz() {
  quiz.hidden = true;
  document.body.classList.remove('quiz-open');
  queueTick();
  if (lastFocused) lastFocused.focus();
}

document.getElementById('get-my-read').addEventListener('click', () => openQuiz());

// hero Q1 chips — pre-fill undertone, skip straight to quiz step 2
document.querySelectorAll('.hero__chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    lead.undertone = chip.dataset.v;
    document.querySelectorAll('.hero__chip').forEach((c) => c.classList.remove('is-picked'));
    chip.classList.add('is-picked');
    quiz.querySelectorAll('.quiz__step[data-step="1"] .quiz__opt').forEach((opt) => {
      opt.classList.toggle('is-picked', opt.dataset.v === chip.dataset.v);
    });
    openQuiz('2');
  });
});
document.getElementById('quiz-close').addEventListener('click', closeQuiz);
document.getElementById('quiz-done-close').addEventListener('click', closeQuiz);
document.getElementById('quiz-skip').addEventListener('click', closeQuiz);
quiz.addEventListener('click', (e) => { if (e.target === quiz) closeQuiz(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !quiz.hidden) closeQuiz();
});

// answer taps advance after a beat so the picked state reads
quiz.querySelectorAll('.quiz__opt').forEach((btn) => {
  btn.addEventListener('click', () => {
    lead[btn.dataset.q] = btn.dataset.v;
    btn.parentElement.querySelectorAll('.quiz__opt').forEach((b) => b.classList.remove('is-picked'));
    btn.classList.add('is-picked');
    setTimeout(() => showStep(stepIndex + 1), reducedMotion ? 0 : 220);
  });
});

// step 4 — email capture
document.getElementById('quiz-email-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('quiz-email');
  const err = document.getElementById('quiz-email-err');
  if (!validEmail(email)) {
    err.hidden = false;
    email.focus();
    return;
  }
  err.hidden = true;
  lead.email = email.value.trim();
  showStep(stepIndex + 1);
});

// phone step — optional
document.getElementById('quiz-phone-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const quizPhone = document.getElementById('quiz-phone').value.trim();
  lead.phone = quizPhone || '';
  if (quizPhone) lead.consent_ts = new Date().toISOString();
  showStep(stepOrder.indexOf('done'));
});
document.getElementById('quiz-phone-skip').addEventListener('click', () => {
  showStep(stepOrder.indexOf('done'));
});

// resume mid-quiz progress from a previous visit (or a refresh)
(function restoreProgress() {
  const saved = loadProgress();
  if (!saved || !saved.lead) return;
  Object.assign(lead, saved.lead);

  ['undertone', 'hair', 'frustration', 'goal'].forEach((q) => {
    if (!lead[q]) return;
    quiz.querySelectorAll(`.quiz__opt[data-q="${q}"]`).forEach((opt) => {
      opt.classList.toggle('is-picked', opt.dataset.v === lead[q]);
    });
  });
  if (lead.undertone) {
    document.querySelectorAll('.hero__chip').forEach((c) => {
      c.classList.toggle('is-picked', c.dataset.v === lead.undertone);
    });
  }

  const resumeIndex = typeof saved.stepIndex === 'number' ? saved.stepIndex : 0;
  const resumeId = stepOrder[resumeIndex];
  if (resumeIndex > 0 && resumeId && resumeId !== 'done') {
    openQuiz(resumeId);
  }
})();

// initial pass — reveal anything already on screen
viewportTick();
