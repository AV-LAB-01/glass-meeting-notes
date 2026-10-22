# Glass Meeting Notes

Live meeting transcription + extractive AI summary in a 600x600 smart-glasses HUD
(Meta Ray-Ban Display target), running as a plain static web app / installable PWA.
No build tools required to run it — it's vanilla HTML/CSS/JS.

See `PRD.md` for problem/users/scope, `SOUL.md` for the project fact sheet, and `ISSUES.md`
for what's left before a real deploy.

## Run it

```
npm test          # runs the pure-logic unit tests (node:test, no deps)
npm run build     # copies the runnable app into dist/
npm run serve     # serves dist/ on 0.0.0.0, port 8080 by default
```

Then, on the same Wi-Fi/LAN as your PC, open on a phone:

```
http://<PC-LAN-IP>:8080/demo.html
```

Find `<PC-LAN-IP>` with `ipconfig` (Windows) and look for the IPv4 address on your active
adapter. `demo.html` shows the actual HUD (`index.html`, scaled down in an iframe) plus
on-screen buttons that stand in for voice commands, temple-taps and gestures, since there's
no glasses hardware to test against yet. `index.html` itself also links to the demo.

To change the port: `PORT=3000 npm run serve` (or `set PORT=3000&&npm run serve` on
Windows cmd).

## What's in dist/

`npm run build` copies the static, runnable parts of the app — `index.html`, `demo.html`,
`meeting-utils.js`, `manifest.json`, `sw.js`, locale files, icons, store art and the
marketing/privacy/terms pages — into `dist/`. It excludes internal docs (PRD, SOUL, BRAND,
ISSUES, etc.), `tests/`, `scripts/`, and the Unreal stub folders (`v101*`, `v201*`, `v301*`).

## Known limitations

- Web Speech API (live transcription) needs HTTPS (or `localhost`) and only works reliably in
  Chrome/Edge — it will not work over plain `http://<lan-ip>` on a phone, which is why
  `demo.html` offers sample-line injection as a stand-in.
- Speaker detection is a silence-gap heuristic, not ML-based.
- AI summary is extractive (keyword/structure based) — there is no backend LLM call.
- `localStorage` is capped at ~5MB, roughly 50 meetings.
- No cross-device sync; Supabase/Stripe keys in `index.html` are placeholders (never real
  secrets — do not replace with live keys in this repo).
- Camera (`getUserMedia`) in `demo.html` is optional and will fail gracefully on plain LAN
  http; it needs HTTPS or `localhost` to show a live preview.
- The first screen shown is sign-in, ahead of any onboarding step — flagged in `ISSUES.md`,
  not fixed this round.

This is a draft/dev build. Nothing here is published, deployed, or submitted anywhere.
