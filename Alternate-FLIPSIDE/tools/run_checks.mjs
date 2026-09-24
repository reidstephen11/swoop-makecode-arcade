import {chromium} from 'playwright';import fs from 'node:fs';
fs.mkdirSync('evidence',{recursive:true});
const browser=await chromium.launch({args:['--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});const results=[];
async function run(name,variant,seconds,mode){
 const c=await browser.newContext({viewport:{width:900,height:700}}),p=await c.newPage(),logs=[],errors=[];let last={};
 p.on('console',m=>{const s=m.text().replace(/^l>/,'').trim();if(s.startsWith('CHECK'))logs.push(s);if(s.startsWith('QA '))last=Object.fromEntries([...s.matchAll(/(\w+)=([-\d.]+)/g)].map(x=>[x[1],+x[2]]));});p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/binary.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(`variants/${variant}.js`,'utf8')}));await p.goto('http://127.0.0.1:7792');await p.waitForFunction(()=>document.querySelector('#simframe')?.contentWindow?.pxsim?.runtime?.running,null,{timeout:30000});
 await p.evaluate(({mode,seconds})=>{
  const w=document.querySelector('#simframe').contentWindow;window.checkStates=[];let first=null,flipped=false,braked=false,step=0,lastFlip=-1;
  window.checkLoop=setInterval(()=>{
   const scene=Object.values(w.pxsim.runtime.globals).find(v=>v?.fields?.allSprites)?.fields;if(!scene)return;
   if(first===null)first=scene._millis;const elapsed=(scene._millis-first)/1000;
   const a=scene.allSprites.data.filter(v=>v.fields&&v.fields._kind!==undefined).map(v=>{let s=v.fields;return{kind:s._kind,id:s.id,x:(s._x+s._width/2)/256,y:(s._y+s._height/2)/256,vx:s._vx/256,vy:s._vy/256}});
   const robot=a.find(s=>s.kind===1000);window.checkStates.push({elapsed,sprites:a,robot});
   const press=(n,on)=>w.pxsim.runtime.board.setButton(n,on);
   if(mode==='flip'){
    const sequence=[[.7,true],[1.6,false],[1.8,true],[1.87,false],[2.07,true],[2.14,false]];
    if(step<sequence.length&&elapsed>=sequence[step][0]){press(5,sequence[step][1]);step++;}
   }
   if(mode==='bot'){
    const next=a.filter(s=>s.kind===1002&&s.x>(robot?.x??48)-10).sort((a,b)=>a.x-b.x)[0];
    if(next&&robot&&next.x<robot.x+92){const want=next.y>60;if(want!==flipped&&elapsed-lastFlip>.3){press(5,true);setTimeout(()=>press(5,false),65);flipped=want;lastFlip=elapsed;}}
   }
   if(mode==='brake'&&elapsed>3&&!braked){press(6,true);setTimeout(()=>press(6,false),65);braked=true;}
   if(elapsed>=seconds)window.checkDone=true;
  },35);
 },{mode,seconds});
 await p.waitForTimeout(seconds*1000+300);
 const states=await p.evaluate(()=>window.checkStates);const measured={...last};
 await p.frameLocator('#simframe').locator('#game-screen').screenshot({path:`evidence/${name}-end.png`,timeout:15000});
 await p.evaluate(()=>clearInterval(window.checkLoop));
 const summary={name,variant,mode,seconds,last:measured,checks:logs,maxEnemies:Math.max(...states.map(s=>s.sprites.filter(x=>x.kind===1002).length)),errors};
 fs.writeFileSync(`evidence/${name}.json`,JSON.stringify({summary,states},null,2));
 if(errors.length)throw Error(name+' browser errors '+errors.join(';'));
 if(variant==='protection')for(const s of ['CHECK double life=2','CHECK catch gain=1 life=2','CHECK during life=2','CHECK expired life=1'])if(!logs.includes(s))throw Error('Missing '+s+':'+logs.join(';'));
 if(mode==='flip'){
  if(!states.some(s=>s.elapsed>1.2&&s.elapsed<1.6&&s.robot?.y===26&&s.robot.vy===0))throw Error('Hold did not reach/stay on ceiling');
  if(!states.some(s=>s.robot?.vy>0)||!states.some(s=>s.elapsed>2.1&&s.robot?.vy<0))throw Error('Rapid reversal missing');
  if(states.some(s=>s.robot?.y<22||s.robot?.y>98))throw Error('Rail clamp failure');
 }
 if(name==='starter-bot'&&measured.life!==3)throw Error('Bot unable to survive starter');
 if(name==='starter-bot'&&summary.maxEnemies<1)throw Error('No drones spawned');
 if(name==='brake'&&!states.some(s=>s.elapsed>3.2&&s.sprites.some(x=>x.kind===1002&&x.vx===-25)))throw Error('Brake did not slow existing drone');
 if(name==='lives'&&measured.life!==5)throw Error('Lives option failed');
 results.push(summary);console.log(JSON.stringify(summary));await c.close();
}
try{
 for(const [name,v,s,m] of [['controls','starter',3,'flip'],['protection','protection',2,'idle'],['starter-bot','starter',16,'bot'],['checkpoint','checkpoint',27,'bot'],['combined','combined',24,'bot'],['brake','brake',4,'brake'],['timer','timer',5,'idle'],['lives','lives',1.5,'idle'],['win2','win2',7,'bot']])await run(name,v,s,m);
}finally{fs.writeFileSync('evidence/results.json',JSON.stringify(results,null,2));await browser.close();}
