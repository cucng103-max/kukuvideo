// Run against the local Studio server. No paid API or user account.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>d.accept());
  await page.route('https://**',r=>r.abort());
  const project={title:'Mèo thử việc',mode:'interview',shots:[
   {vi:'Xin chào',who:'mate',dur:2},{vi:'Chào bạn',who:'main',dur:3}]};
  await page.route('**/draft',r=>r.fulfill({json:project}));
  await page.goto('http://127.0.0.1:'+Number(process.env.KUKU_PORT||8189)+'/',{waitUntil:'domcontentloaded',timeout:120000});
  await page.fill('#ku-topic','Mèo thử việc');
  await page.click('#ku-draft');
  await page.waitForFunction(()=>document.querySelector('#ku-json').value.includes('reviewRequired'));
  await page.click('#ku-import');
  const buttons=page.locator('.ku-approve');
  const check=async n=>assert.match(await page.textContent('#ku-review'),new RegExp(n+' / 2'));
  await check(0);
  await page.click('#exp');
  assert.equal(await page.locator('#t-shots').getAttribute('aria-selected'),'true');
  assert.equal(await page.locator('#exp').isDisabled(),false);
  assert.match(await page.textContent('#ku-note'),/0 \/ 2/);
  await buttons.first().click();await buttons.last().click();await check(2);
  const first=page.locator('#shots textarea[data-k=vi]').first();
  await first.fill('Bạn đến lúc mấy giờ?');await first.blur();
  await check(1);
  assert.equal(await buttons.last().getAttribute('aria-pressed'),'true');
  await buttons.first().click();await check(2);
  await page.click('#exp');
  await page.waitForSelector('#outs video[src]',{timeout:60000});
  await page.click('#ku-prompt');
  await page.fill('#ku-json',JSON.stringify(project));
  await page.click('#ku-import');
  assert.equal(await buttons.count(),0);
  await page.setInputFiles('#ovFile',path.resolve(__dirname,'../assets/demo/interview.mp3'));
  await page.waitForFunction(()=>document.querySelector('#ovNote').textContent.includes('interview.mp3'));
  assert.deepEqual(errors,[]);
  console.log('OK: mock draft, gate, individual reset, export, manual JSON and audio');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
