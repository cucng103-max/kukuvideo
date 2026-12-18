/* This file is inserted into the established editor closure at build time. */
// Twemoji graphics are served locally. Attribution is also copied with post credits.
const kuTwAssets={
 '1f440':['Mắt hóng chuyện','Side eye'],
 '1f631':['Hoảng hốt','Face screaming'],
 '1f4a5':['Bùm truyện tranh','Comic collision'],
 '1f916':['Robot bối rối','Robot face']
};
const kuTwCredit='Twemoji — Twitter, Inc. and other contributors. https://github.com/jdecked/twemoji (CC BY 4.0: https://creativecommons.org/licenses/by/4.0/). Scaled and animated in KukuVideo.';
for(const [id,[vi,en]] of Object.entries(kuTwAssets)){
 const im=new Image();
 im.onload=()=>{STTH=null;stFill();if(!playing)render(T)};
 STK['tw_'+id]={n:vi+'|'+en,g:'mat',d(c,u){if(!im.complete||!im.naturalWidth)return;c.save();c.rotate(.07*Math.sin(u*7));const s=225+17*Math.sin(u*9);c.drawImage(im,-s/2,-s/2,s,s);c.restore()}};
 im.src='assets/twemoji/'+id+'.svg';
}
const kuLicensedMusic={
 monkeys:{name:'Monkeys Spinning Monkeys · Kevin MacLeod',credit:'“Monkeys Spinning Monkeys” — Kevin MacLeod (incompetech.com). https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400011 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · Re-encoded; may be trimmed, looped and mixed with other audio.'},
 'action-loop':{name:'Action Music Loop · AppPro',credit:'“Action Music Loop” — AppPro. https://opengameart.org/content/action-music-loop · CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/ · Re-encoded from WAV.'}
};
let kuMusicCredit=null;
const kuBaseCredits=credits8;
credits8=function(){
 const o=kuBaseCredits(),use=shots.some(sh=>(sh.st8||[]).some(x=>/^tw_/.test(x.k)));
 const m=MUSIC==='file'&&kuMusicCredit?.buffer===MUSICBUF?kuMusicCredit.credit:'';
 return {...o,used:o.used+(use?1:0)+(m?1:0),text:[o.text,use?kuTwCredit:'',m].filter(Boolean).join('\n\n')};
};
I18N.vi.stBoxT='Sticker và biểu cảm kiểu meme ({0})';
I18N.vi.stBoxN='Bấm để gắn vào cảnh đang xem. Sticker gốc do app tự vẽ; 4 sticker Twemoji theo CC BY 4.0. Mở Đăng bài để sao chép ghi công.';
I18N.en.stBoxT='Meme-style stickers and faces ({0})';
I18N.en.stBoxN='Tap a sticker to place it. Original stickers plus four Twemoji graphics (CC BY 4.0); copy credits in the Post tab.';
const kuCast=[
 {...CASTMAP.cbmun,id:'ku_mun',name:'Mèo Mun Chủ tịch',eyes:'to',acc:'kinh',age:'chibi'},
 {...CASTMAP.gatu,id:'ku_ga',name:'Koala Cà Gật',fur:'xam',eyes:'hip',age:'chibi'},
 {...CASTMAP.bo,id:'ku_robo',name:'Rô-bốt Gác Cảng'}
];
for(const c of kuCast)if(!CASTMAP[c.id]){const r=fixRecipe(c);if(r){CAST.push(r);CASTMAP[r.id]=r}}
castOpts();
const kuMedia=window.StudioMedia;
if(kuMedia){
 Object.assign(STK,kuMedia.stickers);Object.assign(MOODS,kuMedia.moods);
 for(const k of Object.keys(kuMedia.moods))if(!MOODIDS.includes(k))MOODIDS.push(k);
 const fx=kuMedia.effects({tone,noise});Object.assign(SFX8,fx);
 for(const [k,x] of Object.entries(fx))SFX[k]=x.f;
 au8Fill();
}
for(const [id,vi,en] of [['kv_harbor','Cầu cảng đêm','Midnight harbor'],['kv_gear','Phòng bánh răng','Lighthouse gear room'],['kv_rooftop','Sân thượng rạp phim','Rooftop cinema']]){
 OPT.bg[id]=vi;OPT_EN.bg[id]=en;
 BG[id]=GBG({nat:'dem',L:{side:-1,rim:'#ffd997',shade:'rgba(17,31,63,.4)'},dust:'#93a1b7',mote:'rgba(244,207,125,.34)',draw(t,cam){
   const isGear=id==='kv_gear',isRoof=id==='kv_rooftop', G=GROUND;
   wallBg(cam,isGear?'#15202e':isRoof?'#321c42':'#142844');
   setCam(cam,.32);const sky=ctx.createLinearGradient(0,200,0,1500);sky.addColorStop(0,isGear?'#111822':'#14162e');sky.addColorStop(1,isGear?'#34424b':isRoof?'#a45d67':'#326388');ctx.fillStyle=sky;ctx.fillRect(-2000,-700,6200,3000);
   const r=rng(172);for(let k=0;k<95;k++){const x=-800+r()*3000,y=r()*1000;if(!isGear){ctx.fillStyle=k%3?'#8aa5c0':'#f9e0b4';ctx.globalAlpha=.16+.5*r();ell(ctx,x,y,1+r()*4,1+r()*4);ctx.fill()}else{ctx.fillStyle='#20303b';ctx.fillRect(x,y,96,5)}}ctx.globalAlpha=1;
   if(isGear){
    setCam(cam,.67);ctx.fillStyle='#354452';for(let x=-800;x<2500;x+=244){ctx.fillRect(x,-300,38,1800);ctx.fillStyle='#263747';ctx.fillRect(x+38,-300,20,1800);ctx.fillStyle='#354452'}
    for(const [x,y,rrr,d] of [[420,760,171,.52],[734,830,138,-.65],[1010,660,180,.39],[1130,1000,105,-.8]]){
     ctx.save();ctx.translate(x,y);ctx.rotate(t*d);ctx.fillStyle='#a17645';for(let k=0;k<16;k++){ctx.rotate(Math.PI/8);ctx.fillRect(-19,-rrr-16,38,49)}
     ctx.fillStyle='#a78257';ell(ctx,0,0,rrr,rrr);ctx.fill();ctx.fillStyle='#3b4347';for(let k=0;k<6;k++){ctx.rotate(Math.PI/3);ell(ctx,rrr*.58,0,rrr*.19,rrr*.19);ctx.fill()}
     ctx.fillStyle='#c8a273';ell(ctx,0,0,rrr*.24,rrr*.24);ctx.fill();ctx.restore()
    }
    setCam(cam,1);ctx.fillStyle='#2d3942';ctx.fillRect(-3000,G-55,6500,2000);ctx.fillStyle='#82715f';ctx.fillRect(-3000,G-55,6500,12);
   } else {
    setCam(cam,.57);ctx.fillStyle='#d9e6ef';ell(ctx,535,410,85,85);ctx.fill();ctx.fillStyle='#1a2540';ell(ctx,573,379,76,76);ctx.fill();
    for(let j=0;j<2;j++){setCam(cam,.53+j*.15);for(let k=-4;k<13;k++){const x=k*233,y=1040+Math.sin(k*8)*100;ctx.fillStyle=j?'#273952':'#314962';ctx.fillRect(x,y,192,620);ctx.fillStyle='#e4b478';for(let a=0;a<3;a++)for(let b=0;b<4;b++)if((k+a+b)%4===0)ctx.fillRect(x+21+a*58,y+42+b*65,12,18)}}
    setCam(cam,.83);
    if(!isRoof){
      ctx.fillStyle='#1b4160';ctx.fillRect(-2400,G-390,6000,780);ctx.lineWidth=5;for(let k=0;k<34;k++){const x=-900+((k*149+t*130)%3600),y=G-355+k*10;ctx.strokeStyle=k%4===0?'#d29e66':'#356e89';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+52,y-11,x+133,y);ctx.stroke()}
      ctx.fillStyle='#264457';ctx.beginPath();ctx.moveTo(920,G-340);ctx.lineTo(1200,G-340);ctx.lineTo(1150,G-270);ctx.lineTo(955,G-272);ctx.closePath();ctx.fill();ctx.fillStyle='#e6b681';ctx.fillRect(1056,G-418,6,76);
    }else{
      ctx.fillStyle='#33283a';ctx.fillRect(650,670,560,385);ctx.fillStyle='#e2ccd8';ctx.fillRect(680,700,500,320);ctx.fillStyle='#c49db9';ctx.fillRect(710,730,440,190);
    }
    setCam(cam,1);ctx.fillStyle=isRoof?'#4b394b':'#384150';ctx.fillRect(-2400,G-50,6000,2000);for(let k=0;k<8;k++){ctx.fillStyle=k%2?'#394451':'#424d59';ctx.fillRect(-2400,G-44+k*52,6000,43)}
   }
 }});
}
