# PUBLISH-READINESS - Glass Meeting Notes (glass-meeting-notes)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3-ish demo.

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 17 tests, 17 pass.
- `node --check` on meeting-utils.js, sw.js and scripts: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-meeting-notes, private); AGENTS.md and source-of-truth.htm are untracked
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `STORE-LISTING` draft, ten locale files, PWA manifest and service worker
- Web Speech live transcript, pause-based speaker tags, meeting timer, extractive summary (key points and action items), on-device meeting list, .txt export, Notion-formatted payload, onboarding screen before sign-in (round 2), phone demo

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only), and a Stripe checkout endpoint
- Real Notion connection (none exists, see flags)
- Live support email (STORE-LISTING says placeholder)
- Meta Wearables Device Access Toolkit preview application (human)
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- Listing says you can 'push it into Notion with one tap' and the privacy summary talks about a user who 'has connected their own Notion workspace'. The code builds a Notion-shaped JSON payload and copies it to the clipboard (`exportToNotion`, index.html line 871-877). There is no Notion API call or connection. Reword to 'copy a Notion-ready payload'.
- Privacy summary says there is no transcript upload to a third-party server. The transcript comes from the browser's Web Speech API, which in Chromium browsers sends audio to a cloud recogniser. Disclose that, as the Captions app already does.
- 'Speakers labelled automatically' (screenshot caption 2) is a silence-gap heuristic; the description says so, the caption does not. Keep 'heuristic' wherever speaker tags are mentioned.
- Free tier is three meetings (`FREE_LIMIT = 3`); the listing does not state it.
- Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next').
- GLASS-MARKET-2026-10.md lists audio streaming as not publishable on Meta production; only the Developer Mode URL route is open.

## Single next human step
Approve corrected claims (clipboard payload, browser speech service disclosed, analytics disclosed), then test live transcript on the Ray-Ban Display.
