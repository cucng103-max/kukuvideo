{
 const core=window.KukuStudio,cat=window.KukuStudioCatalog;
 if(core&&cat){
  const el=id=>$('ku-'+id),vals=a=>Object.fromEntries(a.map(k=>[k,1]));
  const info=s=>{el('note').textContent=s;};
  const block=()=>recording||busy||PIPER.busy;
  const options=(node,rows)=>{node.replaceChildren(...rows.map(r=>new Option((UI==='en'&&r.labelEn)||r.label,r.id)))};
  const presets=Array.isArray(cat.presets)?cat.presets:Object.values(cat.presets);
  const looks=Array.isArray(cat.looks)?cat.looks:Object.values(cat.looks);
  const langs=Array.isArray(cat.locales)?cat.locales:Object.values(cat.locales);
  options(el('preset'),presets);options(el('look'),looks);options(el('lang'),langs);
  el('look').value='bong';el('lang').value=VL;
  el('preset').onchange=()=>{const p=presets.find(x=>x.id===el('preset').value);if(p&&STYLES.includes(p.style))el('look').value=p.style;};
  for(const [k,track] of Object.entries(kuLicensedMusic)){
   const b=document.createElement('button');b.type='button';b.textContent=k==='monkeys'?'Nhạc meme · Kevin MacLeod':'Nhạc hành động · AppPro';
   el('pack').after(b);
   b.onclick=async()=>{if(block())return;b.disabled=true;const ref=shots;
    try{
     ensureAudio();if(!ac)throw Error('Web Audio không hỗ trợ.');
     const r=await fetch('assets/music/'+k+'.mp3');if(!r.ok)throw Error('Không thấy file nhạc.');
     const buffer=await ac.decodeAudioData(await r.arrayBuffer());
     if(shots!==ref||block())return;
     pause();MUSICBUF=buffer;MUSICNAME=track.name;MUSIC='file';kuMusicCredit={buffer,credit:track.credit};
     $('snd').checked=true;fillP5();drawLanes();au8Cred();save();info('Đã chọn '+track.name+'. Xem “Chép ghi công” trước khi đăng video.');
    }catch(e){info('Không nạp được nhạc: '+e.message);}finally{b.disabled=false;}
   };
  }
  el('stats').textContent=presets.length+' cấu trúc kể chuyện · '+looks.length+' kiểu vẽ · '+langs.length+' ngôn ngữ văn bản. Xuất giọng: xem công cụ tiếng Việt/Anh hoặc nhập bản thu.';
  const stateEnums=()=>({...OPT,genre:GENMAP,look:vals(STYLES),music:{...MOODS,auto:1,off:1},sticker:STK,sfx:SFX});
  function currentProject(){
   const out={title:$('pTitleVi').value||$('pTitleEn').value||'KukuVideo',en:$('pTitleEn').value,genre:GENRE,look:STYLE,music:MUSIC.startsWith('lib:')||MUSIC==='file'?'auto':MUSIC,mode:FMT==='phongvan'?'interview':'story',shots:shots.map(s=>({vi:s.vi,en:s.en,...s.x,dur:s.dur,bg:s.bg,char:s.char,mate:s.mate,act:s.act,cam:s.cam,face:s.face,who:s.spk,mark:s.kuMark,sticker:s.st8?.[0]?.k,sfx:s.sfx8?.[0]?.k}))};
   return out;
  }
  async function downloadProject(){await dl.save({filename:'kukuvideo-kich-ban.json',data:new Blob([JSON.stringify(currentProject(),null,2)],{type:'application/json'})});info('Đã tạo file JSON kịch bản. Ảnh, bản thu, và các lớp bổ sung không nằm trong file này.')}
  let undo=null;
  let activeDemo=null;
 const dubBtn=document.createElement('button');dubBtn.type='button';dubBtn.id='ku-dub';dubBtn.textContent='Thêm giọng mẫu tiếng Anh';dubBtn.hidden=true;el('interview').after(dubBtn);
  async function local(path,data){
   const r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   if(!r.ok)throw Error();
   return r.json();
  }
  function action(id,title,after,fn){
   const b=document.createElement('button');b.type='button';b.id='ku-'+id;b.textContent=title;after.after(b);
   b.onclick=async()=>{
    if(block())return;
    b.disabled=true;
    try{await fn()}catch(e){info(id==='vi'?(e.userMessage||'Chưa tạo được giọng. Bạn vẫn có thể nhập bản thu.'):'Gemini chưa được cấu hình. Bạn vẫn có thể nhập JSON.')}
    finally{b.disabled=false}
   };
  }
  let engine;
  function neural(lines){
   return new Promise((resolve,reject)=>{
    engine??=new Worker(new URL('neural/worker.js',document.baseURI),{type:'module'});
    const fail=userMessage=>{engine.terminate();engine=null;reject({userMessage})};
    engine.onerror=()=>fail('Không tải được trình tạo giọng. Hãy kiểm tra gói web và trình duyệt.');
    engine.onmessage=({data})=>{
     if(data.progress)info(data.progress);
     else if(data.error)fail(data.error);
     else resolve(data);
    };
    engine.postMessage(lines);
   });
  }
  action('vi','Thử giọng AI Việt · F1 / M1',dubBtn,async()=>{
   if(!el('terms').checked)return info('Đọc và chấp nhận điều khoản Supertonic 3 trước khi tải mô hình.');

   const lines=()=>shots.map(s=>({vi:s.vi,mate:s.spk==='mate'}));
   const ref=shots,input=lines();
   if(!input.length||input.some(s=>!s.vi?.trim()))return info('Cần lời Việt cho từng cảnh.');
   if(VOICE.vi&&!confirm('Thay bản thu tiếng Việt hiện tại?'))return;
   pause();ensureAudio();await ac.resume();
   info('Đang chuẩn bị giọng AI trên thiết bị…');
   const {samples,rate,segments}=await neural(input);
   if(ref!==shots||block()||JSON.stringify(input)!==JSON.stringify(lines()))return info('Cảnh đã đổi. Hãy tạo giọng lại.');
   const buf=ac.createBuffer(1,samples.length,rate);
   buf.copyToChannel(samples,0);
   pause();applyVoiceSegs('vi',buf,analyzeVoice(samples,rate),segments,'Supertonic 3 · vi');
   delete VOICE.vi.piper;
   if(FMT==='phongvan')shots.at(-1).dur=Math.min(15,shots.at(-1).dur+.8);
   XL='';xlSave();setVL('vi',true);$('snd').checked=true;
   retime();drawShots();drawLanes();seek(.05);save();
   info('Đã ghép giọng Việt. Duyệt từng cảnh trước khi xuất. Tạo lại giọng khi đổi lời hoặc vai.');
  });
  action('draft','Gemini · tạo bản nháp',el('prompt'),async()=>{
   if(!el('topic').value.trim())return el('topic').focus();
   if(!confirm('Gửi chủ đề và prompt đến Gemini? Có thể phát sinh phí API.'))return;
   el('prompt').click();
   const prompt=el('json').value;
   const project=await local('/draft',{prompt});
   core.parse(project,stateEnums());
   if(el('json').value!==prompt)return info('Ô JSON đã thay đổi, giữ nguyên nội dung mới.');
   el('json').value=JSON.stringify({...project,reviewRequired:true},null,2);showJson();
   info('Kiểm tra JSON rồi nhập vào timeline để xem, sửa từng cảnh và tạo giọng.');
  });
  const reviewBar=document.createElement('p');
  reviewBar.id='ku-review';reviewBar.setAttribute('role','status');
  $('shots').before(reviewBar);
  const needsReview=()=>shots.some(s=>s.kuReview===true);
  function signature(s,i){
   const {kuApproved,fromAir,...content}=s;
   return JSON.stringify([i,content]);
  }
  function refreshReview(){
   const gated=needsReview();
   reviewBar.hidden=!gated;
   if(!gated)return true;
   let done=0;
   shots.forEach((s,i)=>{
    s.kuReview=true;
    const signed=s.kuApproved===signature(s,i);
    if(signed)done++;else delete s.kuApproved;
    const card=$('shots').querySelector('.shot[data-i="'+i+'"]');
    if(!card)return;
    let b=card.querySelector('.ku-approve');
    if(!b){
     b=document.createElement('button');b.type='button';b.className='ku-approve';
     card.querySelector('.shot-top').after(b);
     b.onclick=()=>{
      if(block())return;
      if(s.kuApproved)delete s.kuApproved;else s.kuApproved=signature(s,i);
      refreshReview();save();
     };
    }
    b.textContent=signed?'✓ Đã duyệt · Bỏ duyệt':'Duyệt cảnh '+(i+1);
    b.setAttribute('aria-pressed',String(signed));
   });
   reviewBar.textContent='Đã duyệt '+done+' / '+shots.length+' cảnh'+(done===shots.length?' · Sẵn sàng xuất':' · Duyệt từng cảnh sau khi chỉnh lời và tạo giọng.');
   return done===shots.length;
  }
  const drawBeforeReview=drawShots;
  drawShots=function(){drawBeforeReview();refreshReview()};
  for(const event of ['input','change'])$('shots').addEventListener(event,refreshReview);
  function allowRender(){
   if(refreshReview())return true;
   tab('shots');info(reviewBar.textContent);
   $('shots').querySelector('.ku-approve[aria-pressed="false"]')?.focus();
   return false;
  }
  const exportBeforeReview=exportVideos;
  exportVideos=async langs=>{if(allowRender())return exportBeforeReview(langs)};
  refreshReview();
  const beforeSpeechLabel=render;
  render=function(t){
   beforeSpeechLabel(t);
   if(VL==='vi'&&VOICE.vi?.name==='Supertonic 3 · vi'){
    ctx.save();scr();ctx.font='bold 33px sans-serif';ctx.textAlign='center';
    ctx.fillStyle='rgba(15,17,28,.88)';ctx.fillRect(W/2-191,H*.90-37,382,56);
    ctx.fillStyle='#fff';ctx.fillText('Giọng do AI tạo',W/2,H*.90);ctx.restore();
   }
  };
  const baseState=state;
  state=function(sh,u,t,role){
   const s=baseState(sh,u,t,role);
   if(FMT==='phongvan'&&sh.spk){
    if(role==='mate')s.y-=135;
    const speaking=(role==='mate')===(sh.spk==='mate');
    const tail=sh===shots.at(-1)&&u>sh.dur-1.35&&VOICE.vi?.name==='Supertonic 3 · vi'&&VL==='vi';
    if(!speaking||tail)s.mouth=0;
    // Keep the recruiter's near arm behind the laptop. Gesture on the open side.
    const mate=role==='mate',i=shots.indexOf(sh);
    const pulse=(start,hold,release)=>{
     const ease=x=>E.io(clamp(x,0,1));
     return ease((u-start)/.28)*(1-ease((u-hold)/release));
    };
    const accent=sh.vw?.[VL]?.w||[];
    const cue=(n,fallback)=>accent[n]??sh.dur*fallback;
    const first=pulse(.06,.55,.38);
    const last=pulse(cue(Math.max(0,accent.length-3),.56),sh.dur-.46,.38);
    let gesture=0,shift=0;
    if(tail&&!speaking){
     const k=E.io(clamp((u-sh.dur+1.35)/.38,0,1));
     s.face='ngac';s.headRot+=.17*k;s.look.x*=1-k;
     gesture=.82*k;shift=-.095*k;s.y-=18*Math.sin(k*Math.PI);
    }else if(speaking){
     const middle=pulse(cue(3,.35),cue(5,.58),.38);
     switch(i%6){
      case 0: gesture=.73*last+.35*first;shift=.08*last;break;
      case 1: gesture=.72*middle;shift=-.09*middle+.05*first;break;
      case 2: gesture=.86*first+.48*last;shift=-.09*first+.08*last;break;
      case 3: gesture=.62*middle+.24*last;shift=.1*middle;s.armB=.1+.56*middle;break;
      case 4: gesture=.68*middle+.22*last;shift=.09*middle;break;
      case 5: gesture=.84*first+.7*last;shift=-.08*first+.07*last;
       s.headRot+=.13*first*Math.sin(u*11);break;
     }
     s.headRot+=.05*Math.sin(6*u)*s.mouth;
    }else{
     const nod=pulse(sh.dur*.35,sh.dur*.35+.31,.32);
     s.look.x=(mate?-1:1)*(6+6*nod);
     s.headRot-=.13*nod;shift=.055*nod;gesture=.29*nod;s.y+=8*nod;
    }
    s.sit=1;s.lean+=shift;
    s.sy+=.024*gesture;s.sx-=.02*gesture;
    if(mate){
     s.y-=22;s.arm=.04;s.armB=.09+gesture;s.wobB=-.16*gesture;
    }else{
     s.arm=.12+gesture;s.wob=-.24*gesture;
    }
   }
   return s;
  };
  const musicBefore=scheduleMusic;
  scheduleMusic=function(t0,at){
   if(FMT!=='phongvan'||VL!=='vi'||VOICE.vi?.name!=='Supertonic 3 · vi'||!master)return musicBefore(t0,at);
   const keep=master,bus=ac.createGain();bus.connect(keep);
   for(const [left,v] of [[1.45,1],[1.3,0],[.48,0],[.28,1]])bus.gain.linearRampToValueAtTime(v,at(Math.max(t0,total-left)));
   master=bus;try{return musicBefore(t0,at)}finally{master=keep}
  };
 dubBtn.onclick=async()=>{
   if(!activeDemo||block())return;
   const id=activeDemo, ref=shots, demo=core.demos[id];
   if(shots.length!==demo.shots.length||shots.some((s,i)=>s.en!==demo.shots[i].en)){info('Lời thoại hoặc thứ tự đã thay đổi. Dùng phần tải bản thu để lồng tiếng cho bản đã sửa.');return}
   ensureAudio();if(!ac)return;const resume=ac.resume();pause();
   dubBtn.disabled=true;
   try{
    await resume;
    const [audio,meta]=await Promise.all([fetch('assets/demo/'+id+'.mp3'),fetch('assets/demo/'+id+'.json')]);
    if(!audio.ok||!meta.ok)throw Error('Không tìm thấy âm thanh mẫu.');
    const [buf,segments]=await Promise.all([audio.arrayBuffer().then(b=>ac.decodeAudioData(b)),meta.json()]);
    if(shots!==ref||activeDemo!==id||block())return;
    const timing=shots.map((s,i)=>demo.shots[i].dur);
    applyVoiceSegs('en',buf,analyzeVoice(buf.getChannelData(0),buf.sampleRate),segments,'Demo · CMU Flite');
    delete VOICE.en.piper;
    shots.forEach((s,i)=>s.dur=timing[i]);
    XL='';xlSave();setVL('en',true);$('snd').checked=true;
    retime();drawShots();drawLanes();seek(.05);save();
    info('Đã thêm lời đọc mẫu tiếng Anh. Bấm Phát hoặc Xuất video. Bản thu mẫu không tự dịch hoặc đọc kịch bản đã sửa.');
   }catch(e){info('Không nạp được giọng mẫu: '+e.message);}finally{dubBtn.disabled=false;}
 };
 const creditsBtn=document.createElement('button');creditsBtn.textContent='Chép ghi công';creditsBtn.type='button';el('pack').after(creditsBtn);
 creditsBtn.onclick=()=>{const c=credits8(); if(c.text)copyText(c.text);else info('Không có asset cần ghi công trong các lớp app đang theo dõi. Hãy kiểm nguồn của file bạn tự đưa vào.');};
 const undoBtn=document.createElement('button');undoBtn.id='ku-restore';undoBtn.type='button';undoBtn.textContent='Khôi phục dự án trước';undoBtn.hidden=true;el('pack').after(undoBtn);
  const built=()=>{retime();setSlang(SLANG);setVL(VL,true);if(SUB==='off')SUB='one';$('subm').value=SUB;fmtSave();xlSave();imgSave();fillP5();drawShots();drawLanes();drawCovers();tab('shots');seek(.1);save()};
  undoBtn.onclick=()=>{if(!undo||block())return;pause();({activeDemo,shots,scripts,SLANG,VL,XL,XT,STYLE,MUSIC,GENRE,FMT,IMGS,LANES,SUB,voiceVi:VOICE.vi,voiceEn:VOICE.en,covers:COVERS}=undo);$('pTitleVi').value=undo.title;$('pTitleEn').value=undo.en;$('pTagsVi').value=undo.tagsVi;$('pTagsEn').value=undo.tagsEn;undo=null;undoBtn.hidden=true;dubBtn.hidden=!activeDemo;built();info('Đã khôi phục dự án trước.');};
  function openProject(value,demoId){
   if(block())return;
   let p;try{p=core.parse(value,stateEnums())}catch(e){info(e.message);return}
   if(shots.length&&!confirm('Mở "'+p.title+'" và thay dự án đang hiển thị? Có thể khôi phục dự án trước trong tab này.'))return;
   pause();
   undo={activeDemo,shots,scripts,SLANG,VL,XL,XT,STYLE,MUSIC,GENRE,FMT,IMGS,LANES,SUB,voiceVi:VOICE.vi,voiceEn:VOICE.en,covers:COVERS,title:$('pTitleVi').value,en:$('pTitleEn').value,tagsVi:$('pTagsVi').value,tagsEn:$('pTagsEn').value};
   undoBtn.hidden=false;activeDemo=demoId||null;dubBtn.hidden=!activeDemo;
   COVERS=[];GENRE=p.genre;MUSIC=p.music;STYLE=p.look;FMT=p.mode==='interview'?'phongvan':'chuyen';
   const preferred=el('lang').value||'vi',has=l=>p.shots.some(s=>s[l]);
   SLANG=VL=preferred==='en'&&has('en')?'en':has('vi')?'vi':'en';
   XL=XLS.includes(preferred)&&has(preferred)?preferred:!has(VL)?XLS.find(has)||'':'';
   XT=XL?{[XL]:p.title}:{};
   let review=false;
   if(!demoId&&typeof value==='string'){
    try{review=JSON.parse(value).reviewRequired===true}catch{}
   }
   shots=p.shots.map((s,i)=>{
    const int=FMT==='phongvan';
    const main=s.char||(int?('ku_mun' in OPT.char?'ku_mun':'cbmun'):'ku_robo');
    const mate=s.mate||(int?Object.keys(OPT.mate).find(k=>k!=='none'&&k!==main&&CASTMAP[k]?.body==='nguoi')||'bo':'none');
    const x=Object.fromEntries(XLS.filter(l=>s[l]).map(l=>[l,s[l]]));
    const out={vi:s.vi||'',en:s.en||'',x,dur:s.dur,bg:s.bg,char:main,mate,face:s.face,view:'auto',act:int?'ngoi':s.act,cam:s.cam,fx:'none',talk:int,kuMark:s.mark};
    if(review)out.kuReview=true;
    if(int){out.spk=s.who;out.vcam=i===0||i===p.shots.length-1||s.cam==='rong'?'two':'close';}
    if(s.sticker)out.st8=[{k:s.sticker,at:Math.min(1.6,s.dur*.48),d:Math.min(2,s.dur*.52),pos:'tr',size:'s'}];
    if(s.sfx)out.sfx8=[{k:s.sfx,at:Math.min(s.dur*.62,s.dur-.2)}];
    return out;
   });
   scripts={vi:shots.map(s=>s.vi).join('\n'),en:shots.map(s=>s.en).join('\n')};
   IMGS=[];IMSEL=-1;TXSEL=-1;LANES={...LANES,texts:[]};VOICE.vi=null;VOICE.en=null;stopVoice();
   $('pTitleVi').value=p.title;$('pTitleEn').value=p.en;$('pTagsVi').value=tagsOf(p.genre,'vi');$('pTagsEn').value=tagsOf(p.genre,'en');
   built();
   info('Đã mở '+shots.length+' cảnh · '+Math.round(total)+' giây. Bạn có thể sửa từng cảnh và bấm Phát. '+(demoId?'Demo mặc định có phụ đề, nhạc và tiếng động.':'Chưa có bản thu cho dự án mới.'));
  }
  el('lighthouse').onclick=()=>openProject(core.demos.lighthouse,'lighthouse');
  el('interview').onclick=()=>openProject(core.demos.interview,'interview');
  el('import').onclick=()=>openProject(el('json').value);
  el('save').onclick=()=>downloadProject().catch(()=>info('Không tải được file JSON.'));
  el('copy').onclick=()=>copyText(el('json').value);
  const showJson=()=>{el('json').closest('details').open=true;el('json').focus()};
  el('prompt').onclick=()=>{
   const topic=el('topic').value.trim();if(!topic){el('topic').focus();info('Nhập chủ đề trước.');return}
   const id=el('preset').value,look=el('look').value,p=presets.find(x=>x.id===id);
   const mode=id==='phongvan'?'interview':'story',language=el('lang').value;
   const format={title:'Tên phim',genre:p?.engineGenre||id,look,music:p?.music||'auto',mode,shots:[{[language]:'Một câu thoại ngắn.',dur:4,bg:'dong',act:'chi',cam:'trung',face:'ngac',who:'main'}]};
   el('json').value=cat.buildPrompt({presetId:id,locale:language,topic,lookId:look,look,duration:p?.duration||(mode==='interview'?26:45)})+
   '\n\nRETURN EXACTLY ONE JSON OBJECT, no markdown, using this structure: '+JSON.stringify(format)+
   '\nChoose allowed scene values: bg '+Object.keys(OPT.bg).join(', ')+
   '; act '+Object.keys(OPT.act).join(', ')+'; cam '+Object.keys(OPT.cam).join(', ')+'; face '+Object.keys(OPT.face).join(', ')+
   '. Each duration 1–15 seconds. Use who=mate for interviewer; main for interviewee. Do not add HTML, URLs, code, or fabricated citations. If this is a true story, separate evidence from dramatization and place any unverified claims outside the film.';
   showJson();info('Prompt đã sẵn sàng. Sao chép sang công cụ AI, rồi dán JSON trả về để duyệt.');
  };
  el('ideas').onclick=()=>{
   const topic=el('topic').value.trim(),p=el('preset').value,l=el('lang').value;
   const key='kukuvideo-ideas-v1:'+p+':'+topic.normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
   let history=[];try{history=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
   let result;try{result=cat.createIdeas({presetId:p,locale:l,topic,history,count:20})}catch(e){info(e.message);return}
   let saved=true;try{localStorage.setItem(key,JSON.stringify(result.history))}catch{saved=false}
   const list=el('idea-list');list.hidden=false;list.replaceChildren();
   for(const i of result.ideas){const item=document.createElement('li');const b=document.createElement('button');b.type='button';b.textContent='Chọn';b.onclick=()=>{el('topic').value=String(i.title).slice(0,100);el('prompt').click()};item.append(i.title+' · '+i.hook,b);list.append(item)}
   info((result.ideas.length?'Đã tạo '+result.ideas.length+' ý tưởng cho xưởng này.':'Xưởng này đã hết tổ hợp. Hãy đổi chủ đề hoặc kiểu kể.')+(saved?' Không lặp ý tưởng đã lưu trong trình duyệt này.':' Trình duyệt không cho lưu lịch sử.'));
  };
  el('pack').onclick=async()=>{
   if(block()||!shots.length)return;
   if(!allowRender())return;
   if(!confirm('Tạo 20 bìa và xuất video cảnh hiện tại? Giữ tab mở trong khi xuất.'))return;
   if(!VOICE[VL]&&!PIPER.info[VL])info('Đang dựng không có lời đọc. Phụ đề, nhạc và tiếng động vẫn có nếu đã bật âm thanh.');
   el('pack').disabled=true;try{if(!$('pTitleVi').value&&!$('pTitleEn').value)autoPost();await makeCovers();tab('post');await exportVideos([VL]);}catch(e){info('Không hoàn tất được xuất video: '+e.message);}finally{el('pack').disabled=false;}
  };
  // World props are drawn before captions, with a camera-independent safe region.
  window.kuProps=(sh,u,t)=>{
    if(!sh.kuMark)return;
    scr();ctx.save();const pulse=.5+.5*Math.sin(t*4),y=H*.43;
    if(sh.kuMark==='signal'||sh.kuMark==='glow'){
     const x=W*.76;for(let k=0;k<5;k++){ctx.globalAlpha=(.16+k*.05)*(sh.kuMark==='glow'?1:.35+.65*pulse);ctx.fillStyle='#ffd676';ell(ctx,x-8*k,y+10*k,94-11*k,4+k*2);ctx.fill()}
    }else if(sh.kuMark==='beam'){
      const x=W*.69;ctx.globalAlpha=.75;ctx.strokeStyle='#ffd980';ctx.lineWidth=7;ctx.shadowColor='#ffcd6a';ctx.shadowBlur=20;ctx.setLineDash([22,12]);ctx.lineDashOffset=-t*65;ctx.beginPath();ctx.moveTo(x-233,y-160);ctx.lineTo(x,y);ctx.lineTo(W-33,y-262);ctx.stroke();
      ctx.setLineDash([]);ctx.translate(x,y);ctx.rotate(.56);ctx.fillStyle='#a9d7de';rr(ctx,-65,-11,130,20,7);ctx.fill();
    }ctx.restore();
  };
  render(T);
 }
}
