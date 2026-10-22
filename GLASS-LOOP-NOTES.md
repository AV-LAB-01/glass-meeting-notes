# Glass Loop Notes — glass-meeting-notes

## Round 1 (build/improve pass)

No prior review context (round 1, first pass).

**Found:** a mature V3 app already existed (auth, paywall, transcription, summary, export,
PWA, i18n, GDPR docs) with `meeting-utils.js` + `tests/` already green (8/8), but no PRD,
no `package.json`, no phone demo, and no fuller store/promo drafts.

**Did:**
- Wrote `PRD.md` from SOUL.md/BRAND.md/ISSUES.md/code (none existed before).
- Added `package.json` (no dependencies) with `test`/`build`/`serve` scripts exactly as spec'd.
- Added `scripts/build.mjs` (copies the static app into `dist/`, excludes internal docs,
  tests/scripts folders, and the `v101*`/`v201*`/`v301*` Unreal stubs) and `scripts/serve.mjs`
  (static file server, binds `0.0.0.0`, `PORT` env, default 8080). Both verified working.
- Added `demo.html`: iframes the real HUD (`index.html`), scales it to fit a phone screen,
  and adds on-screen buttons simulating temple-tap/voice/gesture input (open app, record,
  pause, summary, export, Notion export, new meeting, settings, meetings list), plus an
  optional camera preview that fails gracefully without HTTPS. Linked from `index.html`.
- Added one small additive hook to `index.html`, `demoInjectLine(text, speaker)` (exposed on
  `window`), so the demo can push sample transcript lines in without mic access — the Web
  Speech API needs a secure context and won't work over plain LAN http, so this was the only
  way to make the demo's transcript/summary/export buttons actually do something.
- Wrote `README.md`, `STORE-LISTING.md` (fuller draft; left the existing short
  `store-listing.md` in place), and `PROMO-ASSETS.md` (screenshot list, 15s/30s short shot
  lists, 3 social post drafts, hashtags, reusable existing images) — all draft-only, no
  fabricated reviews/testimonials/scarcity, UK English, AI-avatar labelling reminder included.
- Updated `ISSUES.md`: ticked everything above, flagged two items left open (see below).

**Flagged, not fixed (logged in ISSUES.md):**
- The app's first screen is sign-in, ahead of any onboarding — conflicts with the hub-wide
  "onboarding before paywall" rule. Real fix is a first-run flow redesign, out of scope for
  this pass; `demo.html` routes around it via `showApp()`.
- Minor tooling note: `node --test tests/` (the exact script requested) didn't auto-discover
  files in this session's git-bash on Node v24.15.0 when given a directory arg with a trailing
  slash, though bare `node --test` and an explicit glob both passed 8/8. Kept the script as
  specified; flagged for a sanity check in the real run environment.

**Not touched:** `v101glass-meeting-notes/`, `v201glass-meeting-notes/`, `v301glass-meeting-notes/`
(Unreal stubs, per hard rule), `CREDENTIALS.md`/`.env*` (none present/opened), Supabase/Stripe
placeholder keys in `index.html` (left as placeholders).

## Round 2 (build/improve pass)

**Reviewer context handed in:** `npm test` exit 1 (`MODULE_NOT_FOUND`, empty requireStack),
`npm run build` exit 0, `dist/index.html` and `dist/demo.html` both present, reviewer status
file missing.

**Found:** reproduced the test failure exactly — `node --test tests/` (trailing-slash directory
arg) throws `Cannot find module '...\tests'` on this machine's Node v24.15.0. Bare `node --test`
(no args) auto-discovers the `tests/` folder via Node's built-in test-file convention and passes
8/8. The round-1 flag about this had kept the broken script "as specified"; this round treats the
exit-1 test run as the higher-priority bug since a broken `npm test` blocks every future pass.

**Did:**
- Fixed `package.json`: `"test": "node --test tests/"` → `"test": "node --test"`. Verified
  `npm test` now exits 0 (8/8 pass) and `npm run build` still exits 0 with `dist/index.html` and
  `dist/demo.html` present.
- Fixed the onboarding-before-paywall conflict flagged (but left open) in round 1: added an
  `onboarding-screen` to `index.html` as the default active screen, ahead of `auth-screen` and
  `paywall-screen`. It states the value prop and offers an interactive "See it work" button that
  reveals a sample transcript + one-line AI summary inline (no login, no mic, no HTTPS needed) —
  satisfying "see the value, do the core first action" before any sign-up/paywall screen. Its
  "Get Started" button (`finishOnboarding()`) routes to the app directly in dev mode (no backend
  configured, same local-storage free-trial behaviour as before), to `auth-screen` only when a
  real Supabase backend is configured and no session exists, or straight to the existing
  paywall check for a returning signed-in user. Removed the old unconditional
  `else { showApp(); }` dev-mode auth bypass from `init()` since the onboarding screen now
  covers that path. `demo.html`'s existing "Open app (skip sign-in)" button is unaffected — it
  calls `showApp()` directly inside the iframe, same as before.
- Updated `ISSUES.md` and `PRD.md` to mark both items fixed instead of flagged.

**Verified:** `npm test` (8/8 pass, exit 0), `npm run build` (exit 0, `dist/index.html` and
`dist/demo.html` present with the onboarding screen baked in), `node --check` clean on
`meeting-utils.js`, `scripts/build.mjs`, `scripts/serve.mjs`.

**Flagged, not fixed (carried forward):**
- Supabase/Stripe keys are still placeholders; no checkout-session backend. Out of scope per
  HARD RULES (no paid services, no new backend).
- Onboarding content is still a single static sample (one canned transcript pair + one summary
  line) rather than a richer interactive walkthrough — adequate for the "core first action"
  requirement but could be expanded in a future round if desired.

**Not touched:** same exclusions as round 1 (Unreal stubs, credentials/env files, placeholder
API keys).
