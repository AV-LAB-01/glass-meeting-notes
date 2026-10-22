const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const MU = require('../meeting-utils.js');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const source = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].find(m => m[2].includes('const MU ='))[2];

function app(demo = true) {
  const elements = new Map();
  const label = {textContent:''};
  for (const [,id] of html.matchAll(/id="([^"]+)"/g)) elements.set(id, {
    style:{}, dataset:{}, innerHTML:'', textContent:'', value:'',
    classList:{add(){}, remove(){}, toggle(){}},
    addEventListener(){}, querySelector(){return null;},
    parentElement:{querySelector(){return label;}}, insertAdjacentHTML(_, value){this.innerHTML += value;}
  });
  const tabs = ['transcript','summary'].map(tab => ({dataset:{tab}, classList:{add(){},remove(){}},addEventListener(){}}));
  const data = new Map();
  const timers = new Map();
  const calls = [];
  const context = vm.createContext({
    MeetingUtils:MU, URLSearchParams, location:{search:demo?'?demo=1':''},
    localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},
    document:{body:{}, getElementById:id=>{assert.ok(elements.has(id),id);return elements.get(id);},
      querySelectorAll:selector=>selector === '.tabs button'?tabs:[],
      querySelector:selector=>tabs.find(t=>selector.includes(t.dataset.tab))??null},
    navigator:{}, alert:message=>{throw Error(message);},
    setInterval:fn=>{const id=timers.size+1;timers.set(id,fn);return id;}, clearInterval:id=>timers.delete(id),
    fetch:async url=>{calls.push(url);assert.match(url,/^locales\//);return {json:async()=>({})};},
    console, Map, Date
  });
  context.window = context;
  vm.runInContext(source, context);
  return {context, elements, timers, calls, data, evaluate:code=>vm.runInContext(code,context)};
}

test('demo starts, pauses, resumes and stops without media APIs', () => {
  const a=app();
  a.context.showApp();
  a.context.toggleRecord();
  assert.equal(a.evaluate('isRecording'),true);
  a.context.demoInjectLine('Action item: send the notes.', 'Alex');
  a.context.togglePause();
  assert.equal(a.evaluate('isPaused'),true);
  a.context.togglePause();
  a.context.toggleRecord();
  assert.equal(a.evaluate('isRecording'),false);
  assert.equal(a.data.size,0,'demo must not change real meeting storage');
  assert.equal(a.evaluate('JSON.parse(storage.getItem("gmn_meetings")).length'),1);
});

test('transcript and summary escape markup; summary never sends transcript', async () => {
  const a=app();
  a.context.demoInjectLine('<img src=x onerror=alert(1)> Action item: send notes.', '<b>Alex</b>');
  assert.ok(!a.elements.get('transcript-view').innerHTML.includes('<img'));
  await a.context.generateSummary();
  assert.ok(!a.elements.get('summary-view').innerHTML.includes('<img'));
  assert.ok(a.elements.get('summary-view').innerHTML.includes('&lt;img'));
  assert.ok(a.calls.every(url=>url.startsWith('locales/')));
});

test('loading a saved meeting restores timer and controls; new meeting resets state', () => {
  const a=app();
  a.context.startRecording();
  a.evaluate('timerSeconds = 65');
  a.context.demoInjectLine('hello world','Alex');
  a.context.stopRecording();
  const id=a.evaluate('JSON.parse(storage.getItem("gmn_meetings"))[0].id');
  a.context.newMeeting();
  a.context.loadMeeting(id);
  assert.equal(a.elements.get('timer').textContent,'00:01:05');
  assert.equal(a.elements.get('btn-export').disabled,false);
  assert.equal(a.elements.get('btn-summary').disabled,false);
  a.context.newMeeting();
  assert.equal(a.evaluate('lastSpeechTime'),0);
  assert.equal(a.elements.get('btn-export').disabled,true);
});

test('phone demo uses a viewport, scales its HUD and opens simulation mode', () => {
  const demo=fs.readFileSync(path.join(root,'demo.html'),'utf8');
  assert.match(demo, /name="viewport"/);
  assert.match(demo, /src="index.html\?demo=1"/);
  const source=[...demo.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
  for (const width of [320,375,600,800]) {
    const iframe={style:{}}, wrap={style:{}};
    vm.runInNewContext(source,{document:{getElementById:id=>id==='hud'?iframe:wrap}, window:{innerWidth:width,addEventListener(){}}});
    assert.ok(parseFloat(wrap.style.width)<=width-32);
    assert.ok(parseFloat(wrap.style.height)>0);
  }
});

test('PWA starts and precaches relative assets under a sub-path', () => {
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
  assert.equal(manifest.start_url,'./');
  const source=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const paths=vm.runInNewContext(source+'; ASSETS',{self:{registration:{scope:'https://example.test/apps/notes/'},addEventListener(){}}});
  for (const asset of paths) {
    assert.ok(asset.startsWith('./'),asset);
    assert.ok(fs.existsSync(path.join(root,asset)),asset);
  }
  assert.ok(paths.includes('./meeting-utils.js'));
});
