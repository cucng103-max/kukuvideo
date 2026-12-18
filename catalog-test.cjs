/* Run: node catalog-test.cjs [path to renderer index.html for enum checks] */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const C=require('./studio-catalog');
assert.equal(C.presets.length,35);
assert.equal(C.looks.length,20);
assert.equal(C.locales.length,7);
assert.equal(new Set(C.presets.map(x=>x.id)).size,C.presets.length);
assert.equal(new Set(C.looks.map(x=>x.id)).size,C.looks.length);
for (const p of C.presets){
  assert.ok(C.looks.some(x=>x.id===p.style),p.id);
  assert.ok(p.beats.length>=4,p.id);
  const first=C.createIdeas({presetId:p.id});
  const titles=new Set(first.ideas.map(x=>x.title));
  assert.equal(titles.size,20,p.id);
  const second=C.createIdeas({presetId:p.id,history:JSON.parse(JSON.stringify(first.history))});
  assert.equal(second.ideas.length,20,p.id);
  assert.ok(second.ideas.every(x=>!titles.has(x.title)),p.id);
  assert.equal(second.history.length,40,p.id);
  const used=C.createIdeas({presetId:p.id,topic:' Chủ  Đề! ',locale:'fr'});
  assert.equal(used.ideas.length,20,p.id);
  assert.ok(used.ideas.every(x=>x.targetLocale==='fr'),p.id);
  assert.equal(C.createIdeas({presetId:p.id,topic:'chủ đề',history:used.history}).ideas.length,0,p.id);
  const s=C.buildPrompt({presetId:p.id,locale:'ja',duration:60});
  assert.match(s,/Japanese \(ja-JP\)/,p.id);
  const windows=s.split('\n').map(line=>line.match(/^(\d+)–(\d+) giây:/)).filter(Boolean).map(x=>x.slice(1).map(Number));
  assert.equal(windows.length,p.beats.length,p.id);
  assert.equal(windows[0][0],0,p.id);
  assert.equal(windows.at(-1)[1],60,p.id);
  assert.ok(windows.every(([a,b],i)=>a<b&&(!i||a===windows[i-1][1])),p.id);
}
const noRequire={};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'studio-catalog.js'),'utf8'),noRequire);
assert.equal(noRequire.KukuStudioCatalog.presets.length,35);
assert.equal(noRequire.KukuStudioCatalog.createIdeas({presetId:'phongvan'}).ideas.length,20);
if(process.argv[2]){
  const engine=fs.readFileSync(process.argv[2],'utf8');
  const pull=(before,after)=>engine.slice(engine.indexOf(before),engine.indexOf(after,engine.indexOf(before)));
  const ids=s=>new Set([...s.matchAll(/id:'([^']+)'/g)].map(m=>m[1]));
  const music=new Set([...engine.matchAll(/^ *(\w+):\{n:/gm)].map(m=>m[1]));
  const genres=ids(pull('const GENRES=[','const GENMAP')+pull('const F_G=[','F_G.forEach'));
  const looks=new Set([...engine.matchAll(/(STYLES=\[|STYLES\.push\(|LK8=\[)(.*?)[\])]/g)].flatMap(m=>[...m[2].matchAll(/'([^']+)'/g)].map(x=>x[1])));
  for(const p of C.presets){assert.ok(genres.has(p.engineGenre),p.engineGenre);assert.ok(music.has(p.music),p.music)}
  for(const x of C.looks)assert.ok(looks.has(x.id),x.id);
}
console.log('Catalog: 35 engine-mapped presets, 20 looks, 7 locale outputs; two unique batches per preset, exhaustion and timed prompt checks passed.');
