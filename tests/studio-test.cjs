const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {demos,parse}=require('../studio.js');
const root=path.resolve(__dirname,'..');
const shell=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const name of ['lighthouse','interview']){
 const d=demos[name], list=JSON.parse(fs.readFileSync(path.join(root,'assets','demo',name+'.json')));
 const parsed=parse(d,{bg:{kv_harbor:1,kv_gear:1,vanphong:1},genre:{bian:1,phongvan:1}});
 assert.equal(parsed.shots.length,6);
 assert.equal(list.length,6);
 let acc=0;d.shots.forEach((shot,i)=>{assert.ok(Math.abs(acc-list[i].a)<.001);assert.ok(list[i].b>list[i].a&&list[i].b<=acc+shot.dur);acc+=shot.dur;});
 assert.ok(fs.statSync(path.join(root,'assets','demo',name+'.mp3')).size>10000);
}
const valid=parse('{"shots":[{"vi":"Xin chào","en":"Hello","ko":"안녕하세요","bg":"__proto__","dur":3}]}',{bg:{}});
assert.equal(valid.shots[0].bg,'dong');
assert.equal(valid.shots[0].ko,'안녕하세요');
for(const input of ['<script>','{"shots":[]}',{shots:[{dur:16,vi:'a'}]},{shots:[{dur:3}]},{shots:Array.from({length:40},()=>({vi:'x',dur:15}))}])assert.throws(()=>parse(input,{}));
for(const el of ['ku-dub','ku-note','ku-topic','ku-pack','ku-json'])assert.match(shell,new RegExp(el));
for(const f of ['assets/music/monkeys.mp3','assets/music/action-loop.mp3','assets/twemoji/LICENSE-GRAPHICS'])assert.ok(fs.existsSync(path.join(root,f)));
console.log('Studio tests passed: validators, two demos, three file classes.');
