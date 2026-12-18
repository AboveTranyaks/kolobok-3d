// Procedural woodland artwork. All measurements in scene units unless noted.
function woodland(p){
let seed=333
const r=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
let c
function img(w,h,paint){
 const a=document.createElement("canvas");a.width=w;a.height=h;c=a.getContext("2d",{willReadFrequently:true});paint();let result=p.createImage(w,h);result.drawingContext.drawImage(a,0,0);return result
}
function dot(x,y,a,b,color,rot=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,rot,0,Math.PI*2);c.fill()
}
function line(x,y,u,v,w,color){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
}
const road=img(1536,1024,()=>{
 c.fillStyle='#779447';c.fillRect(0,0,1536,1024)
 for(let y=0;y<1024;y++){
 let a=768-130+5*Math.sin(y*Math.PI/128)+r()*7,b=768+130+4*Math.sin(y*Math.PI/64)+r()*7
 c.fillStyle='#b68752';c.fillRect(a,y,b-a,1)
 }
 for(let i=0;i<62000;i++){
 let x=260+r()*1024,y=r()*1024,on=Math.abs(x-768)<125
 dot(x,y,r()**3*6+.2,r()*2+.1,on?(r()<.5?'#ffcd7d62':'#6d331c34'):(r()<.6?'#163e2755':'#deeb5c55'))
 }
 for(let i=0;i<1600;i++){
 let x=638+r()*260,y=r()*1024
 dot(x,y,4+r()*22,r()*22,'#ffde8a10')
 }
 for(let i=0;i<11;i++){
 let x=530+r()*480,y=100+r()*824
 for(let j=0;j<110;j++){let t=r()*300;dot(x-t,y+t*.23+r()*55,9+r()*32,3+r()*11,'#232a3021',-.24)}
 }
 for(let i=0;i<460;i++){
 let x=768+(r()<.5?-1:1)*(70+r()*80),y=r()*1024,w=r()**4*4+.4
 dot(x,y,w,w*.64,'#795035');dot(x,y-w*.4,w*.9,w*.51,'#e8c38b')
 }
})
const trees=Array.from({length:7},(_,i)=>img(512,800,()=>{
 const pine=i<3,birch=i==4||i==6
 let trunk=birch?'#ece7c6':'#684633'
 line(256,795,250,106,38,'#392c28');line(262,795,256,100,27,trunk)
 for(let j=0;j<150;j++){
 let x=243+r()*27,y=r()*770
 line(x,y,x+(birch?12:1),y+(birch?2:r()*50),2+r()*4,'#29182577')
 }
 function tuft(x,y,w,h,t){
 let colors=pine?['#103c34','#1c5642','#34734a','#6e9944','#bdd864']:['#234936','#416e36','#68943a','#a0bd39','#e1e960']
 if(i==5)colors=['#924021','#b55226','#e88223','#ffb22f','#ffdf66']
 for(let j=0;j<144;j++){
 let a=r()*6.28,d=Math.sqrt(r()),u=Math.cos(a)*d,v=Math.sin(a)*d
 dot(x+w*u,y+h*v,4+r()*10,2+r()*5,colors[Math.max(0,Math.min(4,Math.floor(t+r()*1.5+u*.88-v*1.6)))],pine?Math.sign(u)*.85:r()*3)
 }
 }
 if(pine){
 for(let j=0;j<22;j++){
 let y=595-j*24,w=y*.33
 for(let s of [-1,1]){
 let a=w*(.75+r()*.4)
 line(250,y,250+s*a,y+47,6,'#352f21')
 for(let k=0;k<6;k++)tuft(250+s*a*k/6,y+k*9,13+w*.14,25+r()*12,.7+s*.4)
 }}
 }else{
 for(let j=0;j<30;j++){
 let y=410-j*10+r()*60,x=254+(r()-.5)*311
 line(256,y+160,x,y,10+r()*10,trunk);tuft(x,y,48+r()*38,54+r()*31,.45+j*.045)
 }}
 for(let j=0;j<200;j++)dot(256+(r()-.5)*170,786-r()*17,3,r()*20,'#426428',r()-.5)
}))
const herbs=Array.from({length:4},()=>img(384,160,()=>{
 for(let j=0;j<670;j++){
 let x=25+r()*334,y=156-r()*32,h=r()**3*95*Math.sin(x*3.14/384)+9
 line(x,y,x+r()*38-19,y-h,1+r()*4,['#435f22','#698426','#aab832','#bbcf53'][j%4])
 }
 for(let j=0;j<14;j++){
 let x=r()*280+52,y=r()*67+33
 line(x,y,x+7,146,2,'#75922e')
 for(let k=0;k<6;k++)dot(x+6*Math.cos(k*1.047),y+6*Math.sin(k*1.047),5,4,j%3?'#fff5cf':'#f57439')
 dot(x,y,4,4,'#ffbf25')
 }
}))
const bun=img(1024,512,()=>{
 let gr=c.createLinearGradient(0,0,0,512)
 ;['#a64312','#e98518','#ffbd40','#ffda7c','#b5490b'].forEach((v,i)=>gr.addColorStop(i/4,v))
 c.fillStyle=gr;c.fillRect(0,0,1024,512)
 for(let i=0;i<9000;i++){
 let x=r()*1024,y=r()*512,w=r()**5*5+.4
 dot(x,y,w,w*.7,'#ffeb9e72');dot(x,y-1,w,w*.65,'#85310c37')
 }
 for(let i=0;i<50;i++)dot(r()*1024,64+r()*111,3,9,'#ffe3a2',r()*2-1)
})
const puff=img(96,96,()=>{let a=c.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,'#ffe2acb0');a.addColorStop(1,'#ffdb9900');c.fillStyle=a;c.fillRect(0,0,96,96)})

function card(tex,x,y,z,w,h){
 p.push();p.translate(x,y,z);p.texture(tex);p.plane(w,h);p.pop()
}
function draw(t){
 p.push();p.noLights()
 for(let j=-1;j<3;j++){
 p.push();p.translate(0,0,t%1024-j*1024);p.rotateX(Math.PI/2);p.texture(road);p.plane(1536,1024);p.pop()
 }
 p.drawingContext.depthMask(false)
 for(let j=22;j>=-2;j--){
 let z=t%100-j*100,k=j+Math.floor(t/100)
 for(let s of [-1,1]){
 let n=Math.abs(k*197+s*13),a=Math.sin(n*27),b=Math.cos(n*16)
 if(j>0)card(trees[(n+3)%7],s*(418+85*a),-300,z,398,620)
 if(k%2===0){let h=408+100*a;card(trees[Math.abs(Math.floor(n/3))%7],s*(260+46*b),-h*.485,z,h*.64,h)}
 card(herbs[n%4],s*(194+24*a),-18,z+24*b,145,44+12*b);card(herbs[(n+1)%4],s*(270+47*b),-20,z+55,218,58)
 }}
 p.drawingContext.depthMask(true);p.pop()
}
// Paint contact marks on the road in world coordinates, leaving gaps in flight.
const strip=p.createGraphics(310,320), brush=strip.drawingContext
const gust=img(180,120,()=>{
 for(let j=0;j<3;j++){
 let l=12+j*20,y=18+j*28
 const grad=c.createLinearGradient(l,0,172,0)
 grad.addColorStop(0,'#e4faff00');grad.addColorStop(.59,'#fffeeedd');grad.addColorStop(1,'#eaffff00')
 c.fillStyle=grad;c.beginPath();c.moveTo(l,y+14)
 c.quadraticCurveTo(64,y-12,170-j*10,y+13)
 c.quadraticCurveTo(64,y-5,l,y+14);c.fill()
 }
})
let dust,prev,air,age,trace,lastX,emission,flight
function reset(){
 dust=[];prev=air=lastX=emission=flight=0;age=1;trace=[]
}
reset()
function burst(x,hit){
 const angle=r()*Math.PI*2,speed=hit?160+r()*130:20+r()*45
 dust.push({x:x+(hit?Math.cos(angle)*16:(r()<.5?-1:1)*(9+r()*12)),z:hit?0:15,
 vx:Math.cos(angle)*speed,vz:hit?Math.sin(angle)*speed:105+r()*65,
 life:hit?.52+r()*.29:.37+r()*.24,size:hit?42+r()*22:22+r()*13,
 vy:hit?48+r()*65:23+r()*33,hit,a:hit?.075:0})
}
function contact(x,t,y,dt){
 const land=air>0&&y===0,delta=t-prev
 age+=dt;flight=y?flight+dt:0
 for(const d of dust)d.a+=dt
 dust=dust.filter(d=>d.a<d.life)
 if(land){
  age=.032
  for(let i=0;i<24;i++)burst(x,true)
 }
 if(delta>0&&!y){
  const n=land?1:Math.ceil(delta/1.6)
  for(let i=1;i<=n;i++){
   const k=i/n
   trace.push({x:lastX+(x-lastX)*k,t:prev+delta*k,w:land?39:15+r()*2})
  }
  emission+=delta
  while(emission>=5){burst(x,false);emission-=5}
 }
 trace=trace.filter(q=>t-q.t<300)
 const c=brush
 c.clearRect(0,0,310,320)
 function oval(u,v,w,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(155+u,14+v,w,h,0,0,Math.PI*2);c.fill()
 }
 for(let q of trace){
  let z=t-q.t;c.globalAlpha=Math.max(0,1-z/305)
  oval(q.x,z,q.w+2,7,'#ffdb851a')
  oval(q.x,z,q.w,6,'#73351124')
  oval(q.x,z,q.w*.75,5,'#c38d4828')
 }
 c.globalAlpha=1
 for(let i=10;i>0;i--)oval(x,0,12+i*2.7,5+i*.86,'rgba(49,22,10,'+(.105-y*.0008)+')')
 strip.setModified?.(true)
 p.push();p.noLights();p.translate(0,-1.15,146);p.rotateX(Math.PI/2);p.texture(strip);p.plane(310,320);p.pop()
 prev=t;air=y;lastX=x
 return 1-.238*Math.sin(Math.min(1,age/.184)*Math.PI)+
 (age>.184?.055*Math.sin(Math.min(1,(age-.184)/.14)*Math.PI):0)
}
function plume(x,y,v){
 p.push();p.noLights();p.drawingContext.depthMask(false)
 if(y>0){
  for(const s of [-1,1]){
   const f=(flight*2.65+(s>0?.25:0))%1
   p.push();p.translate(x+s*(47+f*10),-32-y+v*.039,9+f*16)
   p.rotateZ(Math.atan2(v,180)-.2);p.scale(1,s,1)
   p.tint(255,230*Math.min(1,y/20));card(gust,0,0,0,56+15*f,40);p.pop()
  }
 }
 const depth=d=>d.z+d.vz*(d.hit?1-Math.exp(-4*d.a):d.a*4)*.26
 dust.sort((a,b)=>depth(a)-depth(b))
 for(const d of dust){
  const f=d.a/d.life,k=d.hit?1-Math.exp(-4*d.a):d.a*4
  const w=d.size*(.6+f*1.14),u=d.x+d.vx*k*.56,z=d.z+d.vz*k*.26
  const h=8+d.vy*d.a*(1-.65*f)
  p.tint(255,Math.round((1-f)*9)*24)
  if(d.hit&&f<.7){p.push();p.translate(u,-h*1.45,z);p.fill("#aa7034");p.plane(2,2);p.pop()}
  card(puff,u,-h,z,w,w*.81)
 }
 p.drawingContext.depthMask(true);p.pop()
}
return {draw,contact,plume,bun,reset}
}
