import assert from 'node:assert/strict';
import {draft} from '../tools/local.mjs';
const expected={title:'Mèo',shots:[{vi:'Xin chào',dur:2}]};
const mock=async(url,opts)=>{
 assert.equal(new URL(url).hostname,'generativelanguage.googleapis.com');
 assert.equal(opts.headers['x-goog-api-key'],'test-only');
 assert.equal(JSON.parse(opts.body).contents[0].parts[0].text,'Một câu');
 return Response.json({candidates:[{content:{parts:[{text:JSON.stringify(expected)}]}}]});
};
assert.deepEqual(await draft('Một câu','test-only',mock),expected);
await assert.rejects(draft('Một câu','',mock));
await assert.rejects(draft('Một câu','test-only',async()=>new Response('',{status:429})));
