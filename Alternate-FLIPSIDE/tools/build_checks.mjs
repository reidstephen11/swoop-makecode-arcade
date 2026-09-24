import fs from 'node:fs';import {execFileSync} from 'node:child_process';
if(!process.cwd().startsWith('/private/tmp/')&&!process.cwd().startsWith('/tmp/'))throw Error('Run in a scratch directory');
const base=fs.readFileSync('main.ts','utf8');fs.mkdirSync('variants',{recursive:true});
const probe='\ngame.onUpdateInterval(80, function () {console.log("QA t=" + game.runtime() + " score=" + info.score() + " life=" + info.life() + " y=" + robot.y + " vy=" + robot.vy + " ceiling=" + (ceiling ? 1 : 0))})\n';
const collide=`
control.runInParallel(function () {
 pause(300)
 for (let i=0;i<2;i++) { let hit=sprites.create(img\`22222\`,SpriteKind.Enemy);hit.setPosition(robot.x,robot.y) }
 pause(100)
 console.log("CHECK double life="+info.life())
 let before=info.score()
 let item=sprites.create(img\`55555\`,SpriteKind.Battery);item.setPosition(robot.x,robot.y)
 pause(100)
 console.log("CHECK catch gain="+(info.score()-before)+" life="+info.life())
 pause(400)
 let blocked=sprites.create(img\`22222\`,SpriteKind.Enemy);blocked.setPosition(robot.x,robot.y)
 pause(100)
 console.log("CHECK during life="+info.life())
 pause(500)
 let after=sprites.create(img\`22222\`,SpriteKind.Enemy);after.setPosition(robot.x,robot.y)
 pause(100)
 console.log("CHECK expired life="+info.life())
})`;
const checkpoint=base.replace('gateEvery = 2400','gateEvery = 2000').replace('scrollSpeed = 58','scrollSpeed = 72')+'\ninfo.onScore(10, function () { game.over(true) })\n';
const bonus=base.slice(base.indexOf('game.onUpdateInterval(6000'));
const variants={starter:base,protection:base+collide,checkpoint,combined:checkpoint+bonus.replace('6000','3000').replace('(160, 60)','(160, 26)'),brake:base+fs.readFileSync('snippets/05-brake.ts','utf8'),timer:base+'\ninfo.startCountdown(3)\n',lives:base+'\ninfo.setLife(5)\n',win2:base+'\ninfo.onScore(2, function () {game.over(true)})\n'};
try{for(const [name,src] of Object.entries(variants)){
 fs.writeFileSync('main.ts',src+probe);const log=execFileSync('./node_modules/.bin/makecode',['build','-j'],{encoding:'utf8'});fs.writeFileSync(`variants/${name}.log`,log);fs.writeFileSync(`variants/${name}.ts`,src);fs.copyFileSync('built/binary.js',`variants/${name}.js`);console.log(name+' BUILD PASS');
}}finally{fs.writeFileSync('main.ts',base);execFileSync('./node_modules/.bin/makecode',['build','-j'],{stdio:'pipe'});}
