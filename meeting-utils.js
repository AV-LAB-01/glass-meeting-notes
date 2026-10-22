/**
 * Glass Meeting Notes — pure helpers (V3+).
 *
 * Mirrors V3 inline timer/segmentation math + a pure speaker-change helper.
 * UMD: window.MeetingUtils in browser, module.exports in Node. No DOM/mic/network.
 * 600x600 HUD — accessibility aid, not a medical device.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MeetingUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Mirrors inline formatTime(s) (hh:mm:ss, zero-padded).
  function formatTime(s) {
    if (typeof s === 'string' && /^\d{2,}:\d{2}:\d{2}$/.test(s)) return s;
    s = Number(s);
    if (!Number.isFinite(s) || s < 0) s = 0;
    var h = Math.floor(s / 3600).toString().padStart(2, '0');
    var m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    var sec = Math.floor(s % 60).toString().padStart(2, '0');
    return h + ':' + m + ':' + sec;
  }

  // Mirrors inline `Date.now() - lastSpeechTime > SPEAKER_GAP` (3s default).
  function speakerGapExceeded(lastTs, nowTs, gapMs) {
    var gap = gapMs == null ? 3000 : Number(gapMs) || 0;
    return (Number(nowTs) - Number(lastTs)) > gap;
  }

  // Mirrors inline `transcript.reduce((s,e)=>s+e.text.split(/\s+/).length,0)`.
  function wordCount(transcript) {
    var arr = transcript || [];
    return arr.reduce(function (sum, e) {
      var txt = (e && e.text != null) ? String(e.text) : '';
      var parts = txt.trim().split(/\s+/);
      return sum + (txt.trim().length ? parts.length : 0);
    }, 0);
  }

  // --- M2: Notion export payload formatter (pure, testable) ---
  var NOTION_EMOJI = '📝';

  function formatTranscriptText(transcript) {
    var arr = transcript || [];
    return arr.map(function (e) {
      var sp = (e && e.speaker != null) ? String(e.speaker) + ': ' : '';
      var t = (e && e.text != null) ? String(e.text) : '';
      var tm = (e && e.time != null) ? formatTime(e.time) : '00:00:00';
      return '[' + tm + '] ' + sp + t;
    }).join('\n');
  }

  // Build a Notion API page payload. `nowISO` injected for testability.
  // page_id is a human-only placeholder — never hardcoded from a secret.
  function notionPayload(transcript, title, nowISO) {
    var t = transcript || [];
    var now = String(nowISO || (typeof Date !== 'undefined' ? new Date().toISOString() : ''));
    return {
      icon: { emoji: NOTION_EMOJI },
      parent: { page_id: 'NOTION_PARENT_PAGE_ID' },
      properties: { title: [{ text: { content: String(title || 'Meeting Notes') } }] },
      createdAt: now,
      wordCount: wordCount(t),
      content: formatTranscriptText(t),
      blocks: t.map(function (e) {
        var sp = (e && e.speaker != null) ? String(e.speaker) + ': ' : '';
        var txt = (e && e.text != null) ? String(e.text) : '';
        var tm = (e && e.time != null) ? formatTime(e.time) : '00:00:00';
        return { object: 'block', type: 'paragraph', paragraph: { rich: [{ text: { content: '[' + tm + '] ' + sp + txt } }] } };
      })
    };
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  return {
    escapeHTML: escapeHTML,
    formatTime: formatTime,
    speakerGapExceeded: speakerGapExceeded,
    wordCount: wordCount,
    SPEAKER_GAP: 3000,
    NOTION_EMOJI: NOTION_EMOJI,
    formatTranscriptText: formatTranscriptText,
    notionPayload: notionPayload
  };
});
