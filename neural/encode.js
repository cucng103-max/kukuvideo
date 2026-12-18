// Browser-only, bounded encoder queues. Keep every canvas frame even on slow devices.
import {Muxer,ArrayBufferTarget} from './runtime/mp4-muxer.mjs';
export async function encode(canvas,duration,draw,mix){
 const rate=48000,fps=24;
 const vc={codec:'avc1.42001f',width:canvas.width,height:canvas.height,framerate:fps,bitrate:3000000,avc:{format:'avc'}};
 const ac={codec:'mp4a.40.2',numberOfChannels:1,sampleRate:rate,bitrate:128000};
 if(!window.AudioEncoder||!window.VideoEncoder||!(await VideoEncoder.isConfigSupported(vc)).supported||!(await AudioEncoder.isConfigSupported(ac)).supported)return null;
 const audio=await mix(rate);
 const target=new ArrayBufferTarget();
 const mux=new Muxer({target,video:{codec:'avc',width:vc.width,height:vc.height,frameRate:fps},audio:{codec:'aac',sampleRate:rate,numberOfChannels:1},fastStart:'in-memory',firstTimestampBehavior:'offset'});
 let failure;
 const error=e=>{failure=e};
 const a=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error});
 const v=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error});
 const wait=async(encoder,max)=>{
  while(encoder.encodeQueueSize>max&&!failure)await new Promise(r=>setTimeout(r,5));
  if(failure)throw failure;
 };
 try{
  a.configure(ac);v.configure(vc);
  for(let i=0;i<audio.length;i+=1024){
   await wait(a,16);
   const chunk=audio.subarray(i,i+1024);
   const data=new AudioData({timestamp:Math.round(i*1e6/rate),format:'f32',numberOfFrames:chunk.length,numberOfChannels:1,sampleRate:rate,data:chunk});
   a.encode(data);data.close();
  }
  await a.flush();
  for(let i=0;i<Math.round(duration*fps);i++){
   await wait(v,4);
   draw(i/fps);
   const frame=new VideoFrame(canvas,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});
   v.encode(frame,{keyFrame:i%(fps*2)===0});frame.close();
   if(i%12===0)await new Promise(r=>setTimeout(r,0));
  }
  await v.flush();if(failure)throw failure;
  mux.finalize();return new Blob([target.buffer],{type:'video/mp4'});
 }finally{
  if(a.state!=='closed')a.close();
  if(v.state!=='closed')v.close();
 }
}
