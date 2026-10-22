const assert = require('assert');
const test = require('node:test');
const MU = require('../meeting-utils.js');

test('M2 notion surface exported', () => {
  ['NOTION_EMOJI', 'formatTranscriptText', 'notionPayload'].forEach(function (k) {
    assert.ok(MU[k] != null, 'missing ' + k);
  });
});

test('formatTranscriptText formats [time] speaker: text', () => {
  var t = [{ time: 125, speaker: 'A', text: 'hi' }, { time: 0, text: 'x' }];
  assert.strictEqual(MU.formatTranscriptText(t), '[00:02:05] A: hi\n[00:00:00] x');
  assert.strictEqual(MU.formatTranscriptText([]), '');
});

test('notionPayload builds page blocks (nowISO injected)', () => {
  var p = MU.notionPayload([{ time: 125, speaker: 'Ada', text: 'hello' }], 'Sync', '2026-10-07T07:58:00Z');
  assert.strictEqual(p.icon.emoji, MU.NOTION_EMOJI);
  assert.strictEqual(p.parent.page_id, 'NOTION_PARENT_PAGE_ID');
  assert.deepStrictEqual(p.properties.title, [{ text: { content: 'Sync' } }]);
  assert.strictEqual(p.createdAt, '2026-10-07T07:58:00Z');
  assert.strictEqual(p.wordCount, 1);
  assert.strictEqual(p.content, '[00:02:05] Ada: hello');
  assert.strictEqual(p.blocks.length, 1);
  assert.strictEqual(p.blocks[0].object, 'block');
  assert.strictEqual(p.blocks[0].paragraph.rich[0].text.content, '[00:02:05] Ada: hello');
});

test('notionPayload empty transcript', () => {
  var p = MU.notionPayload([], 'Empty', 'now');
  assert.strictEqual(p.wordCount, 0);
  assert.strictEqual(p.content, '');
  assert.strictEqual(p.blocks.length, 0);
});
