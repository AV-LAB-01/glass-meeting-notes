# glass-meeting-notes

## One-Liner
Live meeting transcription + AI summary in HUD, exports to text

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- HTML/CSS/JS (600x600 HUD viewport)
- Web Speech API (SpeechRecognition)
- Supabase Auth (email + Google SSO)
- Stripe subscription ($9.99/mo)
- PWA with offline caching
- i18n (10 locales)
- No build tools — vanilla JS

## Deploy Targets
- Meta Ray-Ban Display (web app via URL)
- aeternusvita.io/wearables/glass-meeting-notes (marketing + HUD app)

## Price
9.99/mo

## ROI Score
9/10

## Status
V3 COMPLETE

## Features
- Real-time speech-to-text with auto-scroll transcript
- AI summary generation (key points, action items, stats)
- Speaker detection via voice activity analysis
- Meeting timer with pause/resume
- Save/load/delete meetings in localStorage (offline-first)
- Export to .txt file
- Supabase auth (email/password + Google SSO)
- Stripe subscription gate (3 free meetings, then paywall)
- 10 locales: en, es, fr, de, ja, ko, zh, pt, it, ar
- RTL support for Arabic
- PWA manifest + service worker with stale-while-revalidate
- GDPR cookie banner
- Privacy policy + Terms of service
- Full SEO: meta, OG, Twitter cards, structured data (JSON-LD)
- Marketing landing page (responsive, features, pricing, FAQ, testimonials)
- Dark HUD theme (#000 bg, #00D4AA accent)
- Voice activity visualizer (frequency bars)

## Notes
- Platform is gated developer preview (May 2026)
- Can test with 100 users now
- Open store expected later 2026
- Replace Supabase/Stripe placeholder keys before deploy
- Web Speech API requires HTTPS in production
- Speaker detection is heuristic (silence gap based), not ML

## V3+ (agent)
- meeting-utils.js (formatTime/speakerGapExceeded/wordCount mirror inline, 4/4 tests) wired into index.html; PWA icons + og-image.png (1200x630) generated (teal #00D4AA on #000000).
