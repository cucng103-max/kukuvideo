/* Rebuild the two editor-closure snippets after changes. */
const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..'), file=path.join(root,'index.html');
let text=fs.readFileSync(file,'utf8');
for(const [tag,part] of [['START','studio-start.js'],['BOOT','studio-init.js']]){
 const a='/* STUDIO '+tag+' */', b='/* STUDIO '+tag+' END */';
 const left=text.indexOf(a), right=text.indexOf(b,left+a.length);
 if(left<0||right<0)throw new Error('Missing editor marker '+tag);
 text=text.slice(0,left)+a+'\n'+fs.readFileSync(path.join(root,part),'utf8').trimEnd()+'\n'+b+text.slice(right+b.length);
}
if(process.argv.includes('--check')){if(text!==fs.readFileSync(file,'utf8'))throw Error('Run node tools/sync-editor.cjs after editing bridge snippets.');}
else fs.writeFileSync(file,text);
