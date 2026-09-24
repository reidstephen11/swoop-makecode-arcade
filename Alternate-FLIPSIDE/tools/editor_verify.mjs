import {chromium} from 'playwright';import fs from 'node:fs';import path from 'node:path';
const root=process.argv[2];if(!root)throw Error('Pass absolute alternate activity folder');
const browser=await chromium.launch({args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const read=page=>page.evaluate(async()=>{let q=indexedDB.open('__pxt_idb_workspace_arcade___default');const db=await new Promise(r=>q.onsuccess=()=>r(q.result));return new Promise(r=>{const q=db.transaction('texts').objectStore('texts').getAll();q.onsuccess=()=>r(q.result)})});
const tab=(page,name)=>page.evaluate(n=>{const el=[...document.querySelectorAll('div,button,span')].find(e=>e.className&&String(e.className).includes('item')&&e.textContent.trim()===n);if(!el)throw Error('Missing '+n);el.click()},name);
const c=await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true});const p=await c.newPage();await p.goto('https://arcade.makecode.com/#editor',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForTimeout(14000);
const files=Object.fromEntries(['main.ts','main.blocks','pxt.json','README.md','assets.json'].map(n=>[n,fs.readFileSync(path.join(root,'game',n),'utf8')]));
await p.evaluate(async files=>{const db=await new Promise(r=>{let q=indexedDB.open('__pxt_idb_workspace_arcade___default');q.onsuccess=()=>r(q.result)});const get=s=>new Promise(r=>{let q=db.transaction(s).objectStore(s).getAll();q.onsuccess=()=>r(q.result)});let txt=(await get('texts'))[0],hdr=(await get('headers'))[0];txt.files=files;hdr.name='FLIPSIDE';hdr.editor='blocksprj';await new Promise(r=>{let t=db.transaction(['texts','headers'],'readwrite');t.objectStore('texts').put(txt);t.objectStore('headers').put(hdr);t.oncomplete=r})},files);
await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(14000);
await p.screenshot({path:path.join(root,'QA/editor-opening.png')});
const bounds=await p.evaluate(()=>[...document.querySelectorAll('.blocklyBlockCanvas')].filter(e=>e.getBoundingClientRect().width>0).flatMap(e=>[...e.children].filter(e=>e.tagName.toLowerCase()==='g').map(e=>({text:e.textContent.slice(0,100),rect:e.getBoundingClientRect().toJSON()}))));
for(let i=0;i<bounds.length;i++)for(let j=i+1;j<bounds.length;j++){let a=bounds[i].rect,b=bounds[j].rect;if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)throw Error('Overlapping stacks');}
fs.writeFileSync(path.join(root,'QA/editor-bounds.json'),JSON.stringify(bounds,null,2));
async function save(label){const dl=p.waitForEvent('download',{timeout:60000});await p.getByRole('button',{name:'Save the project',exact:true}).click();await(await dl).saveAs(path.join(root,`FLIPSIDE-${label}.png`));}
await save('starter');console.log('Starter exported');
const src=files['main.ts'].replace('gateEvery = 2400','gateEvery = 2000').replace('scrollSpeed = 58','scrollSpeed = 72')+'\ninfo.onScore(10, function () {game.over(true)})\n';
await tab(p,'JavaScript');await p.waitForTimeout(4000);await p.evaluate(src=>window.monaco.editor.getModels().find(m=>/main\.ts$/.test(m.uri.path)).setValue(src),src);await p.waitForTimeout(2000);await tab(p,'Blocks');await p.waitForTimeout(9000);
let f=(await read(p))[0].files;if(/typescript_statement|typescript_expression/.test(f['main.blocks']))throw Error('Checkpoint unsupported');
for(const n of ['main.ts','main.blocks','pxt.json','README.md','assets.json'])fs.writeFileSync(path.join(root,'checkpoint',n),n==='pxt.json'?JSON.stringify({...JSON.parse(files[n]),name:'FLIPSIDE - checkpoint'},null,4):f[n]);
await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(14000);await save('checkpoint');console.log('Checkpoint exported');await c.close();
for(const label of ['starter','checkpoint']){
 const c=await browser.newContext({viewport:{width:1366,height:768}}),p=await c.newPage();await p.goto('https://arcade.makecode.com/',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForTimeout(9000);
 await p.getByText('Import',{exact:true}).first().click();await p.getByText('Import File...',{exact:true}).click();await p.locator('input[type=file]').setInputFiles(path.join(root,`FLIPSIDE-${label}.png`));await p.getByRole('button',{name:/go ahead/i}).click();await p.waitForTimeout(13000);
 let f=(await read(p)).find(r=>r.files?.['main.ts']?.includes('gateEvery')).files;
 if(/typescript_statement|typescript_expression/.test(f['main.blocks']))throw Error(label+' unsupported');
 const expected=fs.readFileSync(path.join(root,label==='starter'?'game':'checkpoint','main.ts'),'utf8');if(f['main.ts']!==expected) {fs.writeFileSync(path.join(root,`QA/${label}-actual.ts`),f['main.ts']);throw Error(label+' source differs after import');}
 await p.screenshot({path:path.join(root,`QA/reopened-${label}.png`)});console.log(label+' import: exact code match, no unsupported blocks');await c.close();
}
await browser.close();
