# Store Listing — Glass Meeting Notes (DRAFT — not published)

This is the fuller draft version. `store-listing.md` (lowercase, existing file) stays as the
short first-pass version — left in place, not overwritten.

Not for submission without a human review and an explicit go-ahead. No ratings, reviews,
testimonials, scarcity messaging or countdown timers appear anywhere below, and none should be
added later without real evidence behind them.

## App name
Glass Meeting Notes

## Subtitle
Live transcripts and summaries, hands-free

## Short description (80 characters max)
Hands-free meeting transcripts and summaries, right in your HUD. (73 chars)

## Full description
Glass Meeting Notes keeps you present in the room while it listens. It transcribes meetings
live in a compact heads-up display, flags who's speaking, and times the session automatically
— no phone or laptop needed.

When the meeting ends, it builds a quick summary with the key points and action items pulled
out of the transcript, so you can glance back at what mattered instead of scrolling a wall of
text. Meetings save on-device, so you can reopen, re-read or delete them later, and you can
export a transcript as a text file or push it into Notion with one tap.

Built for product reviews, client calls, sales conversations, interviews and planning sessions
— anywhere taking notes by hand would mean looking away from the people you're talking to.

Note: speaker labelling uses a simple pause-based heuristic, not voice-ID, and the summary is
generated from the transcript text on-device — it is a note-taking aid, not a medical,
legal or professional-advice product, and nothing it produces should be treated as a verbatim
or certified record of the meeting.

## Keywords
meeting notes, transcription, smart glasses HUD, AI summary, action items, voice notes,
hands-free notes, productivity, Meta Ray-Ban, meeting recap

## Category
Productivity

## Screenshot captions (5)
1. "Live transcript, hands-free, right in your line of sight."
2. "Speakers labelled automatically as the conversation moves."
3. "One tap for a summary — key points and action items only."
4. "Your meetings, saved on-device, ready to reopen anytime."
5. "Export to text or send straight into Notion."

## Privacy / data-use summary
- Transcripts and meeting summaries are generated and stored on-device (`localStorage`); there
  is no transcript upload to a third-party server as part of this app's own processing.
- Microphone access is used only while a recording session is active, to drive live
  transcription; it is not recorded to a server-side file by this app.
- Optional account sign-in (email/password or Google) is used for subscription status only.
- Notion export sends transcript content to Notion only when the user explicitly taps export
  and has connected their own Notion workspace — it does not happen automatically.
- No data is sold. No health, biometric or location data is collected.

## Support notes
- Known limitation: live transcription needs a secure context (HTTPS) and a Chromium-based
  browser engine; it will not work over plain HTTP or on browsers without Web Speech API
  support.
- Known limitation: speaker separation is heuristic (pause-based), so fast back-and-forth
  exchanges may mislabel the speaker.
- Support contact: to be added before any public listing (placeholder — do not publish without
  a real support email/channel in place).
