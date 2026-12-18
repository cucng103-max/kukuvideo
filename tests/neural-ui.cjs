// A test fixture for a private, non-publishing browser session.
// Pass a private folder of pre-downloaded model files to avoid a second transfer.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=process.argv[2],out=process.argv[3]||'qa-voice',url=process.env.STUDIO_URL||'http://127.0.0.1:8210/';
const model='https://huggingface.co/supertone-oss-archive/supertonic-3/resolve/aafc6e32416a594460b32413efc49d7fe4ce6d46/';
const shots=['Bạn có kinh nghiệm làm việc nhóm không?','Dạ có, tôi điều hành cả một căn nhà.','Nếu trời mưa thì anh đi làm bằng gì?','Tôi đi nhờ chiếc ô màu vàng của chị.'].map((vi,i)=>({vi,who:i%2?'main':'mate',dur:4}));
(async()=>{
 fs.mkdirSync(out);
 const cache=http.createServer((req,res)=>{
  if(!/^\/(onnx|voice_styles)\/[\w-]+\.(onnx|json)$/.test(req.url)){res.writeHead(404);res.end();return}
  const file=path.join(root,req.url);
  res.writeHead(200,{'Content-Length':fs.statSync(file).size,'Access-Control-Allow-Origin':'*'});
  fs.createReadStream(file).pipe(res);
 });
 if(root)await new Promise(resolve=>cache.listen(0,'127.0.0.1',resolve));
 const b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']});
 try{
  const p=await b.newPage();p.setDefaultTimeout(90000);
  p.on('pageerror',e=>console.log(e.message));p.on('console',msg=>{if(msg.type()==='error')console.log(msg.text().slice(0,200))});
  p.on('dialog',d=>d.accept());
  await p.context().route('**/*',route=>{
   const u=route.request().url();
   if(u.startsWith(model)&&root)return route.fulfill({status:302,headers:{location:'http://127.0.0.1:'+cache.address().port+'/'+u.slice(model.length),'access-control-allow-origin':'*'}});
   if(root&&!u.startsWith(url)&&!u.startsWith('http://127.0.0.1:'))return route.abort();
   return route.continue();
  });
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.locator('#ku-json').evaluate(el=>{for(let n=el;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true});
  await p.fill('#ku-json',JSON.stringify({title:'Phỏng vấn ngày mưa',mode:'interview',look:'bong',music:'kv_deadpan',shots}));
  await p.click('#ku-import');await p.click('#ku-vi');
  assert.match(await p.textContent('#ku-note'),/điều khoản/);
  await p.check('#ku-terms');await p.click('#ku-vi');
  await p.waitForFunction(()=>!document.querySelector('#ku-vi').disabled,null,{timeout:600000});
  console.log(await p.innerText('#ku-note'));assert.match(await p.innerText('#ku-note'),/Đã ghép/);
  const {rate,data}=await p.evaluate(()=>{
   const v=window.__app4.VOICE.vi.buf,x=v.getChannelData(0);
   let raw='';for(let i=0;i<x.length;i+=4096)raw+=String.fromCharCode(...new Uint8Array(x.buffer,i*4,Math.min(4096,x.length-i)*4));
   return {rate:v.sampleRate,data:btoa(raw)};
  });
  console.log('PCM',rate,Buffer.from(data,'base64').length/4/rate);
  fs.writeFileSync(path.join(out,'stem.pcm'),Buffer.from(data,'base64'));
  await p.click('#play');await p.waitForTimeout(1500);console.log(await p.innerText('#time'));await p.click('#play');
  await p.click('#exp');await p.waitForSelector('#outs video[src]');
  const [download]=await Promise.all([p.waitForEvent('download'),p.click('#outs button')]);
  const dest=path.join(out,'speech.mp4');
  await download.saveAs(dest);
  const {execFileSync}=require('node:child_process');
  const streams=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',dest])).streams;
  const video=streams.find(s=>s.codec_type==='video'),audio=streams.find(s=>s.codec_type==='audio');
  assert(video&&audio);
  assert.equal(video.width*16,video.height*9);
  assert(Math.abs(+video.duration-audio.duration)<.1,'Audio and video lengths differ');
  execFileSync('ffmpeg',['-v','error','-xerror','-i',dest,'-f','null','-']);
 }finally{await b.close();cache.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
