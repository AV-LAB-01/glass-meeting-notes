# PRD — Glass Meeting Notes

Reconstructed from SOUL.md, BRAND.md, ISSUES.md and the existing code (no PRD existed before this round).

## Problem
People wearing smart glasses (Meta Ray-Ban Display and similar) in meetings have no hands-free
way to capture what was said. Phones and laptops break eye contact and look rude in a room.
Existing note apps assume a keyboard and a big screen.

## Users
- Solo professionals and freelancers in 1:1 or small-group calls/meetings who want a transcript
  and action items without typing.
- Sales reps and consultants doing repeat client meetings who want a fast recap to send after.
- Anyone testing the Meta Ray-Ban Display developer preview looking for a genuinely useful HUD app.

## Core features (already implemented, V3)
- Live speech-to-text via the Web Speech API, auto-scrolling transcript, 600x600 HUD layout.
- Heuristic speaker detection (silence-gap based, not ML).
- Meeting timer with pause/resume.
- Extractive AI summary (key points, action items, stats) — no backend LLM call.
- Save/load/delete meetings in `localStorage`, offline-first.
- Export to `.txt` and a Notion-page JSON payload (copy to clipboard, no backend).
- Auth screen (email/password + Google SSO via Supabase) and a Stripe paywall gate
  (3 free meetings, then subscription).
- PWA manifest + service worker (stale-while-revalidate), installable.
- 10 locales (en, es, fr, de, ja, ko, zh, pt, it, ar) with RTL for Arabic.
- GDPR cookie banner, privacy policy, terms.

## MVP scope for this round
- Keep all of the above working as static files (no build step required to run).
- Make the pure business logic (time formatting, speaker-gap detection, word count, Notion
  payload shape) live in `meeting-utils.js`, covered by `node:test` — already true, verified green.
- Add a phone-browser demo (`demo.html`) so the HUD can be shown and clicked through without
  glasses hardware.
- Add `package.json` scripts (`test`, `build`, `serve`) so the static app can be built to `dist/`
  and served on the LAN for a phone to hit.

## Non-goals (this round)
- No real backend: Supabase/Stripe keys stay placeholders, no checkout session endpoint.
- No server-side LLM summarization — summary stays extractive/local.
- No native glasses SDK integration — this is the web-app fallback the HUD runs as a URL.
- No publishing, store submission, or posting — see HARD RULES for this pass.

## Round 2 update
- Fixed: `index.html` now shows a no-login `onboarding-screen` first (value pitch + an
  interactive sample transcript/summary preview), with `auth-screen`/`paywall-screen` reachable
  only after onboarding — satisfies the hub-wide "onboarding before paywall" rule
  (AGENTS.md, added 2026-10-17). See `ISSUES.md` for detail.
- Fixed: `package.json` `test` script (`node --test` instead of `node --test tests/`, which
  threw `MODULE_NOT_FOUND` on this machine's Node v24.15.0).
