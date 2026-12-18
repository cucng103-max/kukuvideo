import http from 'node:http';
import {readFile} from 'node:fs/promises';
export async function draft(prompt,key,request=fetch){
 if(!key||typeof prompt!=='string'||prompt.length>18000)throw Error();
 const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';
 const r=await request('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
 method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},signal:AbortSignal.timeout(45000),
 body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json'}})});
 if(!r.ok)throw Error();
 return JSON.parse((await r.json()).candidates[0].content.parts[0].text);
}
const port=Number(process.env.KUKU_PORT||8189);
const host='127.0.0.1:'+port;
if(process.argv[1]===new URL(import.meta.url).pathname || import.meta.main)
http.createServer(async(req,res)=>{
 try{
  const requested=req.headers.host;
  if(requested!==host&&requested!=='localhost:'+port)throw Error();
  if(req.method==='GET'){
   const path=req.url==='/'?'/index.html':req.url;
   if(!/^\/(index\.html|ke-hoach-studio\.html|studio(-[a-z]+)?\.js|studio-ui\.css|THIRD-PARTY-NOTICES\.md|(?:neural|assets)\/[\w/.-]+)$/.test(path)||path.includes('..'))throw Error();
   const data=await readFile(new URL('../dist'+path,import.meta.url));
   res.setHeader('Content-Type',({html:'text/html; charset=utf-8',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm',txt:'text/plain; charset=utf-8',css:'text/css',svg:'image/svg+xml',mp3:'audio/mpeg'})[path.split('.').pop()]||'application/octet-stream');
   return res.end(data);
  }
  if(req.method!=='POST'||req.headers.origin!=='http://'+requested||req.headers['content-type']!=='application/json'||req.url!=='/draft')throw Error();
  let raw='';req.setEncoding('utf8');
  for await(const chunk of req){raw+=chunk;if(raw.length>50000)throw Error()}
  const body=JSON.parse(raw);
  res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify(await draft(body.prompt,process.env.GEMINI_API_KEY)));
 }catch{res.writeHead(400);res.end()}
}).listen(port,'127.0.0.1');
