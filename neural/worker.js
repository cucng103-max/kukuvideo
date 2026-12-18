// Model runs in this worker. Only fixed asset URLs leave the browser.
import {loadTextToSpeech,loadVoiceStyle} from './helper.js';
const base='https://huggingface.co/supertone-oss-archive/supertonic-3/resolve/aafc6e32416a594460b32413efc49d7fe4ce6d46';
let engine;
async function init(){
 const {textToSpeech:tts}=await loadTextToSpeech(base+'/onnx',{executionProviders:['wasm']},
  (part,i,n)=>postMessage({progress:'Đang tải '+part+' ('+i+'/'+n+')'}));
 const styles={};
 for(const id of ['F1','M1'])styles[id]=await loadVoiceStyle([base+'/voice_styles/'+id+'.json']);
 return {tts,styles};
}
onmessage=async({data:lines})=>{
 try{
  engine??=await init();
  const {tts,styles}=engine,rate=tts.sampleRate;
  const segments=[],parts=[];
  let n=0;
  for(const [i,{vi,mate}] of lines.entries()){
   postMessage({progress:'Tạo giọng AI · cảnh '+(i+1)+' / '+lines.length});
   const {wav,duration}=await tts.call(vi,'vi',mate?styles.F1:styles.M1,8,1.02,.25);
   const pcm=Float32Array.from(wav).subarray(0,Math.round(duration[0]*rate));
   if(!pcm.length||pcm.length>rate*13)throw Error('duration');
   let mean=0;
   for(const v of pcm)mean+=v;
   mean/=pcm.length;
   let peak=0;
   for(const v of pcm)peak=Math.max(peak,Math.abs(v-mean));
   if(!(peak>.001))throw Error('silent');
   const gain=Math.min(2,.78/peak);
   for(let j=0;j<pcm.length;j++)pcm[j]=(pcm[j]-mean)*gain*Math.min(1,j/(rate*.006),(pcm.length-j-1)/(rate*.01));
   n+=Math.round(rate*.22);
   const a=n/rate;
   parts.push({offset:n,pcm});n+=pcm.length;
   if(n>rate*360)throw Error('duration');
   segments.push({i,a,b:n/rate});
  }
  const samples=new Float32Array(n);
  for(const part of parts)samples.set(part.pcm,part.offset);
  postMessage({samples,rate,segments},[samples.buffer]);
 }catch(e){
  postMessage({error:e.message==='duration'?'Rút ngắn lời mỗi cảnh xuống dưới 13 giây.':'Không tải hoặc chạy được mô hình. Kiểm tra mạng và RAM, hoặc nhập bản thu.'});
 }
};
