# ISSUES — glass-meeting-notes

## RESOLVED
- [x] V1 scaffold — complete, now V3
- [x] Design 600x600 HUD layouts — done
- [x] Marketing page — marketing.html created
- [x] i18n support — 10 locales
- [x] PRD.md written (round 1 build pass, reconstructed from SOUL/BRAND/code — none existed before)
- [x] package.json with test/build/serve scripts, no dependencies
- [x] scripts/build.mjs — copies runnable static app into dist/, excludes docs/tests/scripts/Unreal stubs
- [x] scripts/serve.mjs — static file server on 0.0.0.0, PORT env, default 8080
- [x] demo.html — phone-browser HUD demo (iframe + scale-to-fit), simulated voice/temple-tap/gesture buttons, optional camera with graceful http fallback; linked from index.html
- [x] demoInjectLine() hook added to index.html so demo.html can feed sample transcript lines without mic/HTTPS
- [x] README.md, STORE-LISTING.md (fuller draft), PROMO-ASSETS.md written

## Fixed this round (round 2)
- [x] `package.json` `test` script fixed: `node --test tests/` (trailing-slash directory arg)
      threw `MODULE_NOT_FOUND` on this machine's Node v24.15.0 — confirmed by round-1 reviewer
      (`npm test` exit 1). Bare `node --test` auto-discovers the `tests/` folder and passes 8/8,
      so the script is now `"test": "node --test"`. Verified `npm test` and `npm run build`
      both exit 0 after the change.
- [x] `index.html` no longer shows the auth/sign-in screen first. Added a real
      `onboarding-screen` (value pitch + an interactive "See it work" sample transcript/summary
      preview, no login/card required) as the default active screen. Its "Get Started" button
      routes to the app directly when no backend is configured (dev mode), to auth only when a
      real Supabase session is needed, and straight back to an existing session's paywall check
      for returning signed-in users. This resolves the hub-wide "onboarding before paywall" rule
      conflict (HUB-VRXR/AGENTS.md, added 2026-10-17) for both dev mode and once real
      Supabase/Stripe keys are filled in. `demo.html`'s "Open app (skip sign-in)" button still
      works unchanged (calls `showApp()` directly inside the iframe).

## Must Fix Before Deploy
- [ ] Replace `YOUR_SUPABASE_URL` / `YOUR_SUPABASE_ANON_KEY` in index.html
- [ ] Replace `YOUR_STRIPE_PUBLISHABLE_KEY` in index.html
- [ ] Create Stripe checkout session backend endpoint
- [x] Generate PWA icons (icon-192.png, icon-512.png)
- [x] Generate og-image.png for social sharing
- [ ] Apply for Meta Wearables Device Access Toolkit developer preview

## Technical Limitations
- Web Speech API requires HTTPS — Chrome/Edge only (no Firefox)
- Speaker detection is silence-gap heuristic, not ML-based
- Client-side AI summary is extractive only (no LLM without backend)
- localStorage capped at ~5MB — 50 meeting max
- No cross-device sync

## Future Enhancements
- [x] Notion export integration (pure payload formatter MU.notionPayload -> clipboard copy; gated tap, no backend required)
- [ ] Cloud sync via Supabase
- [ ] Server-side LLM summarization (/api/summarize)
- [ ] Voice commands + Neural Band gestures
- [ ] Whisper API fallback for accuracy
- [ ] Store listing docs
