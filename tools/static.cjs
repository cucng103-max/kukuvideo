const fs=require('node:fs');
fs.mkdirSync('dist/neural/runtime',{recursive:true});
for(const file of ['assets','index.html','studio-ui.css','studio.js','studio-media.js','studio-catalog.js','neural','THIRD-PARTY-NOTICES.md'])
 fs.cpSync(file,'dist/'+file,{recursive:true});
for(const name of ['ort.wasm.min.mjs','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm'])
 fs.copyFileSync('node_modules/onnxruntime-web/dist/'+name,'dist/neural/runtime/'+name);
fs.copyFileSync('node_modules/mp4-muxer/build/mp4-muxer.mjs','dist/neural/runtime/mp4-muxer.mjs');
