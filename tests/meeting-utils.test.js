// Glass Meeting Notes — pure-logic tests (node --test).
// Run from the app dir: node --test tests/meeting-utils.test.js
const assert = require('assert');
const test = require('node:test');
const MU = require('../meeting-utils.js');

test('module exports surface', () => {
  assert.ok(MU);
  ['formatTime', 'speakerGapExceeded', 'wordCount'].forEach(function (k) {
    assert.strictEqual(typeof MU[k], 'function', 'missing ' + k);
  });
  assert.strictEqual(MU.SPEAKER_GAP, 3000);
});

test('formatTime mirrors inline hh:mm:ss padStart', () => {
  assert.strictEqual(MU.formatTime(0), '00:00:00');
  assert.strictEqual(MU.formatTime(65), '00:01:05');
  assert.strictEqual(MU.formatTime(3600), '01:00:00');
  assert.strictEqual(MU.formatTime(3661), '01:01:01');
  assert.strictEqual(MU.formatTime(86399), '23:59:59');
});

test('speakerGapExceeded mirrors Date.now()-last > 3000', () => {
  assert.strictEqual(MU.speakerGapExceeded(1000, 1000, 3000), false);  // exactly 3000 not > 
  assert.strictEqual(MU.speakerGapExceeded(1000, 4001, 3000), true);   // 3001 > 3000
  assert.strictEqual(MU.speakerGapExceeded(1000, 5000, 3000), true);  // default gap
  assert.strictEqual(MU.speakerGapExceeded(1000, 3500, 3000), false); // 500 not > 3000
});

test('wordCount mirrors transcript reduce', () => {
  assert.strictEqual(MU.wordCount([{ text: 'hello world' }, { text: 'foo' }]), 3);
  assert.strictEqual(MU.wordCount([]), 0);
  assert.strictEqual(MU.wordCount(null), 0);
  assert.strictEqual(MU.wordCount([{ text: '' }]), 0);
  assert.strictEqual(MU.wordCount([{ text: 'one two three four' }]), 4);
});

test('wordCount handles surrounding whitespace, tabs and blank entries', () => {
  assert.strictEqual(MU.wordCount([{text:'  hello  world\n again '}, {text:'\t'}, null]), 3);
});

test('formatTime accepts stored timestamps and rejects invalid seconds', () => {
  assert.strictEqual(MU.formatTime('01:02:03'), '01:02:03');
  for (const value of [-1, Infinity, NaN]) assert.strictEqual(MU.formatTime(value), '00:00:00');
});

test('transcript export preserves HUD timestamps and real newlines', () => {
  assert.strictEqual(MU.formatTranscriptText([{time:'00:01:05',speaker:'A',text:'hello'}, {time:66,text:'world'}]), '[00:01:05] A: hello\n[00:01:06] world');
});

test('escapeHTML treats transcript markup as text', () => {
  assert.strictEqual(MU.escapeHTML('<img src=x>&"'), '&lt;img src=x&gt;&amp;&quot;');
});
