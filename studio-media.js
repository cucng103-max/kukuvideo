/* KukuVideo original procedural artwork and sound design.
 * No samples, external files, or imported meme characters. */
(function (root) {
  'use strict';
  const ink = '#201931';
  const violet = '#ae91f2';
  const lime = '#d8f37c';
  const pink = '#ff8ea8';
  const cream = '#fff4dd';

  function path(c, commands, fill, stroke = ink, weight = 8) {
    c.beginPath();
    for (const [op, ...xy] of commands) c[op](...xy);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(); }
  }
  function oval(c, x, y, w, h, fill, outline = true) {
    path(c, [['ellipse',x,y,w,h,0,0,Math.PI*2]], fill, outline ? ink : null);
  }
  function box(c, x, y, w, h, r, fill, stroke = ink) {
    const p = typeof c.roundRect === 'function' ? 'roundRect' : 'rect';
    path(c, [[p,x,y,w,h,...(p==='roundRect'?[r]:[])]], fill, stroke);
  }
  function line(c, points, color = ink, weight = 8) {
    path(c, points.map(([x,y],i)=>[i?'lineTo':'moveTo',x,y]), null, color, weight);
  }
  function word(c, text, at, size, fill = ink, width = 210) {
    c.font = '900 '+size+'px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = fill;
    c.fillText(text,0,at,width);
  }
  function burst(c, r, fill, turn = 0) {
    const points = Array.from({length:20},(_,i)=>{
      const a = i * Math.PI/10 + turn;
      const d = i%2 ? r*.74 : r;
      return [Math.cos(a)*d, Math.sin(a)*d];
    });
    path(c, [...points.map(([x,y],i)=>[i?'lineTo':'moveTo',x,y]),['closePath']], fill);
  }
  const stickers = {
    kv_cat: {n:'Mèo bánh mì lườm|Toast cat side-eye',g:'mat',d(c,u) {
      const drift = u % 3 < .75 ? -8 : 8;
      c.rotate(-.05 + Math.sin(u*4)*.03);
      path(c,[['moveTo',-100,3],['lineTo',-95,-100],['lineTo',-42,-67],['quadraticCurveTo',0,-84,43,-66],['lineTo',95,-100],['lineTo',101,3],['quadraticCurveTo',119,81,43,90],['lineTo',-43,90],['quadraticCurveTo',-122,82,-100,3],['closePath']], '#e9a86e');
      box(c,-76,-45,152,116,38,cream,null);
      for(const x of [-36,37]) {
        box(c,x-23,-19,46,32,12,'#fff');
        oval(c,x+drift,-2,7,10,ink,false);
        line(c,[[x-22,-18],[x+22,-18]]);
      }
      oval(c,1,26,8,5,pink,false);
      line(c,[[-17,43],[17,41]]);
      for(const side of [-1,1]) {
        line(c,[[side*66,24],[side*103,16]],ink,5);
        line(c,[[side*67,35],[side*103,39]],ink,5);
      }
    }},
    kv_frog: {n:'Ếch xanh gật đầu|Lime frog approving nod',g:'mat',d(c,u) {
      c.translate(0,Math.max(0,Math.sin(u*10))*12);
      c.rotate(Math.sin(u*10)*.08);
      oval(c,0,20,103,66,lime);
      for (const x of [-55,55]) {
        oval(c,x,-30,32,39,lime);
        oval(c,x,-30,21,26,cream);
        oval(c,x+5,-30,8,13,ink,false);
        oval(c,x*1.33,29,17,8,pink,false);
      }
      path(c,[['moveTo',-30,43],['quadraticCurveTo',0,75,33,39]],null,ink,8);
    }},
    kv_robot: {n:'Robot bị đứng hình|Frozen reaction robot',g:'mat',d(c,u){
      c.rotate(Math.sin(u*12)*.045);
      line(c,[[0,-72],[-10,-111]]);
      oval(c,-12,-115,11,11,pink);
      box(c,-91,-65,182,140,34,violet);
      box(c,-64,-37,128,69,19,'#27213e');
      if (u%1.4 < .15) {line(c,[[-43,-3],[-16,-3]],lime,6);line(c,[[10,-3],[37,-3]],lime,6);}
      else {oval(c,-28,-5,10,13,lime,false);oval(c,28,-5,10,13,lime,false);}
      line(c,[[-29,50],[-16,43],[-3,50],[10,43],[23,50]],ink,5);
    }},
    kv_mic: {n:'Mic phỏng vấn nảy|Bouncing interview mic',g:'hinh',d(c,u) {
      c.translate(Math.sin(u*8)*4,0);
      c.rotate(-.43+Math.sin(u*8)*.1);
      box(c,-22,-11,44,126,15,violet);
      box(c,-44,-105,88,116,39,cream);
      for(const y of [-74,-57,-40,-23]) line(c,[[-22,y],[22,y]],'#795f9e',5);
      box(c,-29,20,58,38,6,pink);
      word(c,'MIC',40,18);
      line(c,[[69,-71],[89,-81]],pink,7);
      line(c,[[71,-49],[96,-52]],pink,7);
    }},
    kv_receipt: {n:'Có hóa đơn!|Show the receipts',g:'chu',txt:1,d(c,u,txt) {
      c.rotate(.1+Math.sin(u*5)*.04);
      path(c,[['moveTo',-91,-101],['lineTo',91,-101],['lineTo',91,103],['lineTo',68,90],['lineTo',45,103],['lineTo',23,90],['lineTo',0,103],['lineTo',-23,90],['lineTo',-45,103],['lineTo',-68,90],['lineTo',-91,103],['closePath']],cream);
      word(c,txt||'CÓ BẰNG CHỨNG',-52,32,ink,148);
      for (const y of [-12,16,42]) line(c,[[-56,y],[y===16?25:56,y]],'#a08dad',6);
      line(c,[[24,53],[37,64],[57,40]],'#508832',7);
    }},
    kv_loading: {n:'Não đang tải…|Brain loading…',g:'chu',txt:1,d(c,u,txt) {
      box(c,-106,-51,212,102,21,ink,cream);
      word(c,txt||'ĐANG TẢI…',-21,27,cream,179);
      box(c,-82,4,164,23,11,'#655982',null);
      box(c,-82,4,Math.max(12,164*Math.min(.98,(u*.74)%1)),23,11,lime,null);
    }},
    kv_rewind: {n:'Quay lại một nhịp|One beat rewind',g:'hinh',d(c,u) {
      c.rotate(-.2*Math.sin(u*9));
      burst(c,112,violet,.16);
      for(const x of [0,50]) path(c,[['moveTo',x+10,-37],['lineTo',x+10,37],['lineTo',x-48,0],['closePath']],cream,ink,6);
    }},
    kv_clue: {n:'Soi manh mối|Clue discovered',g:'hinh',d(c,u) {
      c.rotate(Math.sin(u*5)*.13);
      path(c,[['moveTo',39,42],['lineTo',103,108]],null,ink,34);
      path(c,[['moveTo',39,42],['lineTo',103,108]],null,pink,15);
      oval(c,-18,-16,69,69,'#c5eeff');
      path(c,[['moveTo',-54,-31],['quadraticCurveTo',-49,-58,-22,-60]],null,'#fff',11);
      word(c,'!',-12,70);
    }},
    kv_pause: {n:'Đứng hình mất 5 giây|Awkward freeze',g:'chu',txt:1,d(c,u,txt) {
      box(c,-107,-69,214,138,26,'#f3e2fd');
      for (let i=0;i<3;i++) oval(c,(i-1)*34,-20-Math.max(0,Math.sin(u*8-i))*12,8,8,violet);
      word(c,txt||'ĐỨNG HÌNH',30,32,ink,180);
    }},
    kv_hot: {n:'Chốt hạ|Punchline stamp',g:'chu',txt:1,d(c,u,txt) {
      c.rotate(-.13+Math.sin(u*9)*.025);
      burst(c,113,pink,.12);
      box(c,-104,-32,208,64,13,cream);
      word(c,txt||'CHỐT HẠ!',1,37,ink,184);
    }}
  };

  // Each entry uses KukuVideo's existing deterministic WebAudio scheduler.
  const moods = {
    kv_deadpan: {n:'Hài tỉnh bơ · gảy lén|Deadpan · sneaky plucks',bpm:108,p:[[58,'m'],[61,'M'],[56,'M'],[53,'7']],ar:[0,-1,2,-1,-1,1,-1,2],aw:'mar',av:.029,ao:12,bs:[0,7,11],bv:.11,bo:[0,7,0],mel:[null,3,null,null,2,null,0,null,null,null,5,null,3,null,null,1],mw:'pizz',mv:.035,key:70,md:.7,rim:'....x.......x...'},
    kv_inquiry: {n:'Điều tra · manh mối|Inquiry · clue pulse',bpm:83,p:[[51,'m'],[47,'M7'],[50,'m7'],[46,'7']],ar:[0,-1,-1,1,-1,-1,-1,2,-1,-1,1,-1,3,-1,-1,-1],aw:'sine',av:.03,ao:24,drone:.041,pad:.024,bs:[0,8],bv:.09,h:'x.......x..x....',hv:.012},
    kv_chase: {n:'Hành động · truy đuổi|Action · alleyway chase',bpm:144,p:[[48,'5'],[48,'5'],[51,'5'],[46,'5']],stab:[0,3,7,10,14],sw:'sawtooth',sv2:.019,bs:[0,2,4,6,8,11,14,15],bv:.085,blp:680,bw:'sawtooth',k:'x..x..x.x...x.x.',kv:.37,s:'....x.......x...',sv:.085,h:'..x.x.x...x.x.x.',hv:.02},
    kv_food: {n:'Quảng cáo · bếp rộn|Product · busy kitchen',bpm:117,p:[[65,'M7'],[62,'m7'],[67,'m7'],[60,'7']],ar:[0,-1,2,3,-1,1,2,-1],aw:'piano',av:.032,short:1,bs:[0,5,8,13],bo:[0,7,0,7],bv:.095,comp:[0,7,10],rim:'x....x....x...x.'},
    kv_fable: {n:'Cổ tích · đèn đom đóm|Fable · firefly waltz',bpm:76,p:[[60,'M7'],[53,'M7'],[57,'m7'],[55,'7']],ar:[0,-1,1,-1,2,-1],aw:'mar',av:.035,ao:12,pad:.029,bs:[0,8],bv:.065,key:76,mel:[0,null,null,3,null,null,7,null,null,2,null,null,-2,null,null,null],mw:'vibsine',mv:.028,md:2},
    kv_arcade: {n:'Meme · game bị lỗi|Meme · arcade glitch',bpm:126,p:[[57,'m'],[60,'M'],[58,'M'],[53,'7']],ar:[0,-1,2,1,-1,3,-1,1],aw:'square',av:.014,ao:12,short:1,bs:[0,3,8,11],bv:.073,bw:'triangle',k:'x.......x...x...',kv:.28,s:'....x.......x...',sv:.053,roll:[15],hv:.017}
  };

  function effects({tone,noise}) {
    const e = (n,g,d,f)=>({n,g,d,f});
    return {
      kv_recordscratch:e('Dừng đĩa bất ngờ|Sudden scratch','hai',.39,w=>{
        noise(w,.28,.22,4500,530);tone('triangle',155,47,w+.015,.32,.081);
        noise(w+.18,.14,.09,1300,270);
      }),
      kv_click:e('Mic bật · tách|Mic switch tick','ui',.18,w=>{
        noise(w,.036,.15,2600,1500);tone('sine',245,98,w+.015,.082,.10);
      }),
      kv_question:e('Ngơ ngác đi lên|Rising question','hai',.56,w=>{
        tone('sine',340,465,w,.15,.080);tone('triangle',400,650,w+.15,.35,.059);
      }),
      kv_impact:e('Trầm nhấn cú cắt|Low cut accent','hd',.71,w=>{
        tone('sine',79,37,w,.65,.38);noise(w,.19,.15,900,180);
      }),
      kv_glitch:e('Robot khựng · bíp rè|Robot glitch','hai',.42,w=>{
        tone('square',398,192,w,.07,.035);tone('square',748,355,w+.10,.06,.029);
        noise(w+.21,.13,.081,3550,1100);tone('triangle',227,107,w+.25,.15,.05);
      }),
      kv_reveal:e('Lộ manh mối · chuông kép|Clue reveal tones','ui',.58,w=>{
        tone('sine',713,0,w,.38,.109);tone('sine',951,0,w+.13,.43,.078);
        tone('triangle',1426,0,w+.14,.31,.027);
      }),
      kv_underwater:e('Bọt khí rì rào|Underwater bubbles','tn',.68,w=>{
        noise(w,.52,.105,480,210);[126,165,245].forEach((f,i)=>tone('sine',f,f*2,w+i*.15,.16,.048));
      }),
      kv_crowdbeat:e('Hai nhịp xuýt xoa|Crowd reaction accents','nguoi',.75,w=>{
        noise(w,.26,.081,420,875);noise(w+.14,.21,.075,730,1285); noise(w+.29,.34,.032,565,240);
      })
    };
  }
  const provenance = {
    type:'original-procedural',
    source:'KukuVideo Studio Media',
    notes:'All new presets draw or synthesize at runtime. No third-party meme art, recordings, music samples, or model weights are embedded.'
  };
  const api = {stickers,moods,effects,provenance};
  if (typeof module==='object'&&module.exports) module.exports=api;
  else root.StudioMedia=api;
})(globalThis);
