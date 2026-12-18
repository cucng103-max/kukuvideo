/* KukuVideo Studio: validated shot lists and original editable demos. */
(() => {
  'use strict';
  const locales=['vi','en','zh','ko','ja','es','fr'];
  const demos={
    lighthouse:{title:'Vì sao ngọn đèn sáng dưới nước?',en:'Why was the light underwater?',genre:'bian',look:'bong',music:'kv_inquiry',mode:'story',shots:[
      {vi:'Ngọn đèn đã tắt. Vậy thứ gì đang nhấp nháy dưới mặt nước?',en:'The lighthouse was dark. So what was blinking under the water?',bg:'kv_harbor',act:'chi',cam:'rong',face:'ngac',dur:5.2,mark:'signal',sfx:'kv_question'},
      {vi:'Bo chạy dọc cầu cảng. Tia sáng luôn xuất hiện sau mỗi con sóng.',en:'Bo ran along the pier. The light appeared after every wave.',bg:'kv_harbor',act:'chay',cam:'lia',face:'nghi',dur:4.6,mark:'signal'},
      {vi:'Bên trong hải đăng, bánh răng vẫn quay. Nhưng trục đèn đã đứng yên.',en:'Inside, a gear still turned. But the lamp itself had stopped.',bg:'kv_gear',act:'di',cam:'rong',face:'nghi',dur:5.1,mark:'gear',sfx:'kv_click'},
      {vi:'Ánh đèn đi qua khe sàn, bật khỏi chiếc gương rồi rọi ra biển.',en:'Light slipped through a crack, bounced off a mirror, and hit the sea.',bg:'kv_gear',act:'chi',cam:'day',face:'ngac',dur:5,mark:'beam',sfx:'kv_impact'},
      {vi:'Thứ dưới nước không phải một ngọn đèn. Đó là bóng sáng trên sóng.',en:'There was no lamp underwater. It was a reflection on the waves.',bg:'kv_harbor',act:'dung',cam:'trung',face:'vui',dur:4.6,mark:'signal'},
      {vi:'Bo xoay chiếc gương. Lần này, con thuyền nhìn thấy đường về.',en:'Bo turned the mirror. This time, the boat could see its way home.',bg:'kv_harbor',act:'vay',cam:'rong',face:'vui',dur:4.8,mark:'glow',sfx:'twinkle'}
    ]},
    interview:{title:'Phỏng vấn Mèo Mun',en:'Interview with a Cat',genre:'phongvan',look:'bong',music:'kv_deadpan',mode:'interview',shots:[
      {vi:'Bạn có kinh nghiệm làm việc nhóm không?',en:'Do you have experience working in a team?',who:'mate',dur:3.7},
      {vi:'Dạ có. Tôi điều hành cả một căn nhà.',en:'Yes. I manage an entire household.',who:'main',dur:3.3},
      {vi:'Hai người. Họ có tự nguyện làm việc cho bạn không?',en:'Two people. Do they work for you voluntarily?',who:'mate',dur:4},
      {vi:'Có chứ. Tôi chỉ cần ngồi lên bàn phím khi họ định nghỉ.',en:'Of course. I just sit on their keyboards when they try to leave.',who:'main',dur:4.5,sticker:'kv_cat',sfx:'kv_recordscratch'},
      {vi:'Bạn có thể đi làm từ thứ Hai không?',en:'Can you start on Monday?',who:'mate',dur:3.2},
      {vi:'Không. Thứ Hai là ngày tôi cho họ nghỉ.',en:'No. Mondays are when I give them the day off.',who:'main',dur:4,sticker:'kv_receipt',sfx:'kv_click'}
    ]}
  };
  function parse(value, enums){
    if(typeof value==='string'){
      if(value.length>140000)throw Error('JSON quá lớn (tối đa 140.000 ký tự).');
      try{value=JSON.parse(value.replace(/^\s*```(?:json)?\s*|\s*```\s*$/gi,''))}catch{throw Error('JSON chưa đúng. Dán một đối tượng JSON thuần từ prompt.')}
    }
    if(!value||typeof value!=='object'||!Array.isArray(value.shots)||value.shots.length<1||value.shots.length>90)throw Error('Cần 1–90 cảnh trong mảng shots.');
    const str=(u,n)=>typeof u==='string'?u.trim().slice(0,n):'';
    const known=(group,k,d)=>typeof k==='string'&&Object.hasOwn(enums[group]||{},k)?k:d;
    const mode=value.mode==='interview'?'interview':'story';
    const out={title:str(value.title,90)||'Phim chưa đặt tên',en:str(value.en,90),genre:known('genre',value.genre,'none'),look:known('look',value.look,'bong'),music:known('music',value.music,'auto'),mode,shots:[]};
    out.shots=value.shots.map((v,i)=>{
      if(!v||typeof v!=='object')throw Error('Cảnh '+(i+1)+' không hợp lệ.');
      const t={};for(const l of locales){const a=str(v[l],360);if(a)t[l]=a}
      if(!Object.keys(t).length)throw Error('Cảnh '+(i+1)+' thiếu lời thoại hoặc phụ đề.');
      const dur=v.dur==null?4:Number(v.dur);
      if(!Number.isFinite(dur)||dur<1||dur>15)throw Error('Cảnh '+(i+1)+' phải dài 1–15 giây.');
      return {...t,dur,bg:known('bg',v.bg,mode==='interview'?'vanphong':'dong'),char:known('char',v.char,''),mate:known('mate',v.mate,''),act:known('act',v.act,'dung'),cam:known('cam',v.cam,i?'trung':'rong'),face:known('face',v.face,'vui'),who:v.who==='mate'?'mate':v.who==='main'?'main':i%2?'main':'mate',mark:['gear','beam','signal','glow'].includes(v.mark)?v.mark:'',sticker:known('sticker',v.sticker,''),sfx:known('sfx',v.sfx,'')};
    });
    const total=out.shots.reduce((n,s)=>n+s.dur,0);
    if(total>360)throw Error('Bản web hỗ trợ tối đa 6 phút mỗi dự án nhập.');
    return out;
  }
  const api={demos,parse,locales};if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else globalThis.KukuStudio=api;
})();
