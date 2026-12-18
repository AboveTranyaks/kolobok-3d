'use strict';
const g=new Kolobok.Game(), $=id=>document.getElementById(id), names=['Заяц','Волк','Медведь','Лиса'];
if(new URLSearchParams(location.search).get('test') === '1')window.qa=g;
let audio, sound=true, last='', sparks=[], flash=0;
function unlock(){if(sound&&window.AudioContext){audio??=new AudioContext();audio.resume()}}
function tone(f,i=0){if(!sound||!audio)return;let a=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.16;a.type='triangle';a.frequency.value=f;a.connect(v).connect(audio.destination);v.gain.setValueAtTime(.13,t);v.gain.exponentialRampToValueAtTime(.001,t+.32);a.start(t);a.stop(t+.34)}
function act(k){unlock();switch(k){case 'start':g.start();sparks=[];break;case 'pause':g.pause();break;case 'jump':g.jump();break;case 'left':case 'right':g.move(k==='left'?-1:1);break;case 'sing':[392,440,523,440,392,330,392].forEach(tone);g.continue();break;case 'safe':case 'classic':g.choose(k);break;case 'mute':sound=!sound;$('mute').innerHTML=(sound?'♪':'×')+' <span>Звук</span>';$('mute').ariaLabel=sound?'Выключить звук':'Включить звук';unlock();tone(520)}ui()}
$('mute').ariaLabel='Выключить звук';$('pause').onclick=()=>act('pause');$('restart').onclick=()=>act('start');$('mute').onclick=()=>act('mute');
document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(b)act(b.dataset.action)});
window.addEventListener('keydown',e=>{let k={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',KeyP:'pause',Escape:'pause',KeyM:'mute'}[e.code];if(!k)return;e.preventDefault();if(!e.repeat)act(g.state==='title'&&k==='jump'?'start':k)});
document.onvisibilitychange=()=>{if(document.hidden&&g.state==='running'){g.pause();ui()}};
function ui(){let s=g.state,run=s==='running',n=names[g.stage];if(run){let pc=Math.floor((g.stage+g.distance/2800)*25);$('progress').style.width=$('percent').textContent=pc+'%';$('chapter').textContent='0'+(g.stage+1)+' / '+n;$('hearts').textContent='♥'.repeat(g.hearts);$('score').textContent=g.score}
if(last===s)return;last=s;$('hud').hidden=$('touch').hidden=!run;$('pause').disabled=!run&&s!=='paused';$('hint').textContent=run?'Обходи брёвна или прыгай':'Тропинка приключений';document.body.className=s;
let title=s==='title',classic=g.ending==='classic',btn=(k,t)=>`<button class="primary" data-action="${k}">${t}</button>`;
let [tag,h,text,buttons]={title:['Игровая сказка','Колобок<em>Тропинка приключений</em>','С окошка — на травку, с травки — на дорожку! Собирай золотые крошки и перепрыгивай брёвна.',btn('start','Покатились →')],paused:['Передышка','Пауза','Тропинка подождёт.',btn('pause','Продолжить')],lost:['Крошек: '+g.score,'Вот так пенёк!','Прыгай чуть раньше или меняй дорожку.',btn('start','Попробовать ещё')],encounter:['Встреча № '+(g.stage+1),n,(g.stage===3?'— Какой ты румяненький!':'— Колобок, колобок! Я тебя съем!')+'<details><summary>Слова песенки</summary><div class="song">'+g.song()+'</div></details>',btn('sing','♫ Спеть песенку')],choice:['Лисья хитрость','Славная песенка!','— Да плохо я слышу. Сядь ко мне на мордочку да пропой ещё разочек.',btn('classic','Прыгнуть на нос')+btn('safe','Спеть издалека')],ended:['Крошек: '+g.score,classic?'А лиса — гам!':'И от лисы ушёл!',classic?'Прыгнул Колобок на мордочку, а лиса его и съела. Так закончилась сказка.':'Не поддался Колобок на хитрость и покатился домой к бабушке и дедушке.',btn('start','Играть снова')]}[s]||[];
$('overlay').innerHTML=run?'':`<article class="panel ${title?'title':'story'}"><div class="eyebrow">${tag}</div><${title?'h1':'h2'}>${h}</${title?'h1':'h2'}><div class="lead">${text}</div><div class="actions">${buttons}</div>${title?'<div class="controls"><span>← → движение</span><span>Пробел — прыжок</span></div>':''}</article>`}
ui();p5.disableFriendlyErrors=true;
new p5(p=>{
let time=0,x=0;
p.setup=()=>{p.pixelDensity(1);p.setAttributes({antialias:false});p.createCanvas(innerWidth,innerHeight,p.WEBGL).parent('scene');p.noStroke();p.randomSeed(17);p.noiseSeed(17)};
p.windowResized=()=>p.resizeCanvas(innerWidth,innerHeight);
function shape(c,x,y,z,w,h=w,d=w,type=0){p.push();p.translate(x,y,z);p.fill(c);if(type===1)p.box(w,h,d);else if(type===2){p.rotateX(Math.PI);p.cone(w,h,8)}else p.ellipsoid(w,h,d,type===3?32:10,type===3?20:7);p.pop()}
const ink='#392332',milk='#fff2cd';
function face(a){let fur=['#dcd7ca','#738598','#99532e','#ed6825'][a]||'#ffb420';
if(a>=0){shape(fur,0,33,-7,26,32,22);shape(milk,0,34,10,17,22,6)}
for(let i of [-1,1]){if(a>=0){shape(fur,i*17,56,4,13,9,16);p.push();p.translate(i*21,-24,0);p.rotateZ(i*.24);if(a===0||a===2){shape(fur,0,-8,0,11,a?12:32,9);shape('#ed9683',0,-8,7,6,a?7:24,3)}else shape(fur,0,-8,0,15,37,15,2);p.pop()}}
shape(fur,0,0,0,34,32,32,3);
for(let i of [-1,1]){shape(ink,i*12,-4,30,3.8,6,3);shape('#ffffff',i*12-1,-6,33,1.3);shape(a<0?'#f47436':milk,i*18,7,26,7,4,3)}
if(a>=0){shape(milk,0,10,30,16,10,10);shape(ink,0,5,39,6,4,4)}else{for(let j=-5;j<=5;j++)shape(ink,j*1.65,14-j*j*.17,29,1.55);for(let j=-2;j<=2;j++)shape('#ffe08a',j*6,-23+j*j,22,1.4,3,2)}}
p.draw=()=>{let dt=Math.min(.24,p.deltaTime/1000);if(g.state!=='paused')time+=dt;for(let left=dt;left>0;left-=.035)g.tick(Math.min(left,.035));ui();let run=g.state==='running'||g.state==='paused',ratio=p.width/p.height;
for(let e of g.events.splice(0)){tone(({jump:330,collect:784,hit:105,encounter:523,ending:660})[e]);if(e==='hit')flash=.25;if(e==='collect'||e==='hit')for(let j=0;j<16;j++)sparks.push([g.lane*83,-35,p.random(-120,120),p.random(-230,-60),.6,e==='hit'?'#ff6040':'#fff696'])}
flash=Math.max(0,flash-dt);p.background(['#a1d9cb','#8abbd2','#edb988','#ba9bcc'][g.stage]);p.perspective(1,ratio,2,3500);p.camera(0,-195,Math.max(385,275/ratio),0,-105,0,0,1,0);p.ambientLight(155,149,145);p.directionalLight(170,159,130,.45,.8,-.6);
shape('#699845',0,8,-600,5000,15,3300,1);shape('#d89952',0,2,-600,260,5,3300,1);
for(let i=0;i<15;i++){let z=210-i*100+g.total%100,k=i+Math.floor(g.total/100);for(let sign of [-1,1]){let u=sign*(221+20*Math.sin(k*17+sign)),h=220+85*Math.cos(k*11+sign);shape('#74462f',u,-45,z,22,90,22,1);shape(k%2?'#225951':'#29705b',u,-h*.55,z,70,h,70,2);shape(k%2?'#38875e':'#55964a',u,-h*.83,z,53,h*.8,53,2);shape('#93ba49',sign*146,-9,z,22,20,20);shape(k%2?milk:'#ff7754',sign*134,-27,z,6,5,6);shape('#efbb6c',sign*42,0,z,3,2,38,1);if(i%2===0)shape('#21534a',sign*(315+i*24),-180,z,140,500,140,2)}}
for(let j=0;j<20;j++)shape('#fff7ab',180*Math.sin(j*52+time*.15),-80+65*Math.sin(j+time),-j*22,1.8);
if(run){for(let o of g.items){if(o.done)continue;let u=o.lane*83;if(o.kind==='log'){shape('#854126',u,-20,-o.z,73,39,36,1);shape('#bc6131',u,-35,-o.z,74,7,37,1)}else{p.push();p.translate(u,-32+5*Math.sin(time*4),-o.z);p.rotateY(time*3);shape('#ffb400',0,0,0,16,16,7);shape('#fff5a0',0,0,6,10,10,3);p.pop()}}
x+=(83*g.lane-x)*Math.min(1,dt*18);shape('#825d37',x,-1,0,35,1,26);p.push();p.translate(x,-33-g.jumpY,0);p.rotateZ(.14*Math.sin(time*9));if(!g.invincible||Math.sin(time*25)>-.4)face(-1);p.pop();
for(let b of sparks){b[0]+=b[2]*dt;b[1]+=b[3]*dt;b[3]+=460*dt;b[4]-=dt;shape(b[5],b[0],b[1],20,5*b[4])}sparks=sparks.filter(b=>b[4]>0)
}else{p.camera(0,0,500,0,0,0,0,1,0);p.drawingContext.clear(p.drawingContext.DEPTH_BUFFER_BIT);let small=p.width<=700,beast=['encounter','choice'].includes(g.state)||g.ending==='classic';p.translate((small?.14:.235)*546*ratio,(small?125:0)+6*Math.sin(time*2),0);p.scale(Math.min(beast?3:4,ratio*3.1,small?1.95:4));p.rotateY(.25+.13*Math.sin(time));face(beast?g.stage:-1)}
$('scene').style.filter=flash?'saturate(2) sepia(.6)':'none';
};});
