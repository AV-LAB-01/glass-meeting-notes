# AGENTS.md — glass-meeting-notes

## 1. What it is
Live meeting transcription + extractive AI summary in a 600x600 smart-glasses HUD (Meta
Ray-Ban Display target), running as a static vanilla HTML/CSS/JS installable PWA. Web
Speech API for speech-to-text, silence-gap heuristic speaker detection, local-only
summaries (no backend LLM), meeting save/load in localStorage, .txt / Notion-payload
export, 10-locale i18n (RTL for Arabic), GDPR/legal pages. Supabase auth and Stripe
paywall (3 free meetings) exist but run in dev mode on placeholder keys.

## 2. Stack and layout
- Stack: vanilla HTML/CSS/JS PWA, zero npm dependencies, node:test for tests. No build
  tools needed to run the source.
- `index.html` — the real app (onboarding → auth → HUD → paywall → settings).
- `demo.html` — phone-browser HUD demo (scaled iframe, simulated voice/temple-tap/
  gesture buttons, optional camera with graceful plain-HTTP fallback).
- `meeting-utils.js` — pure business logic (time formatting, speaker-gap detection,
  word count, Notion payload), unit-tested.
- `tests/` (node:test), `scripts/build.mjs` (static copy to dist/), `scripts/serve.mjs`
  (static server, PORT env, default 8080), `locales/` (10), `store-art/`, `sw.js` +
  `manifest.json` (PWA), `dist/` (gitignored build output).
- `v101/`/`v201/`/`v301/` Unreal stub folders — separate track, untouched.
- Docs: `PRD.md`, `SOUL.md`, `ISSUES.md`, `GLASS-LOOP-STATUS.json`, `BUILD_LOG.md`.

## 3. Run, build, test
Verified on this machine (round 2 status, re-ran here):
- `npm test` — node:test, **17/17 pass** (verified 2026-10-28).
- `npm run build` — copies runnable app to `dist/`, non-destructive (verified 2026-10-28).
- `npm run serve` — serves `dist/` on 0.0.0.0:8080 (`PORT` env to override); exists in
  package.json, not re-run this pass (unverified this pass, previously documented working).
- Demo on a phone (same LAN): `http://<PC-LAN-IP>:8080/demo.html`.

## 4. Current state
- Works: onboarding-first flow (round-2 fix, onboarding before auth/paywall), transcript
  + local extractive summary, save/load/delete, exports, i18n, PWA shell, demo lifecycle
  without mic/HTTPS, 17 node tests.
- Known limits: Web Speech API needs HTTPS/Chrome; speaker detection is heuristic; no
  backend LLM; localStorage ~5MB (~50 meetings); no cross-device sync.
- Stubbed: Supabase auth and Stripe paywall (placeholder keys, dev-mode bypass); no
  Stripe checkout-session endpoint exists.
- Git: yes — repo, branch `main`, remote `origin git@github.com:AV-LAB-01/glass-meeting-notes.git`,
  clean except untracked `source-of-truth.htm`. Untracked secret-like files? None seen
  (checked `git ls-files`). Note: README says Supabase/Stripe keys in index.html are
  placeholders, never real secrets — keep it that way.

## 5. Next 3 steps
1. Serve `dist/`, open `demo.html` on a LAN phone, click through all screens incl.
   onboarding → "Get Started" → auth → paywall; confirm nothing is broken in a real
   browser (currently only Node-VM verified).
2. Review the retained obsolete files in `dist/` (build is non-destructive by design)
   and get a human go-ahead for an authorised one-off dist cleanup.
3. Fold this app into the lead-app (`glass-teleprompter`) store/Pages packet: verify
   `listing.html` + `mrbd-web-app-capable` parity before any GitHub Pages exposure.

## 6. Human-only
- Replace `YOUR_SUPABASE_URL` / `YOUR_SUPABASE_ANON_KEY` / `YOUR_STRIPE_PUBLISHABLE_KEY`
  in `index.html` (real accounts/keys).
- Create Stripe product, price, checkout-session endpoint (or Payment Link).
- Meta Wearables Device Access Toolkit developer preview application.
- Ray-Ban Display device testing; GlassApps/store submission; publishing/deploying.

## 7. Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`; hub
rules live in `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`. No publishing, store
submit, payments or account creation without an explicit human yes. Secrets never
committed. Log changes in `BUILD_LOG.md` / `JOURNAL.md`.
