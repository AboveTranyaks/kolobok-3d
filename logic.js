(function(root){
'use strict';
class Game {
 constructor(){this.start();this.state='title';}
 start(){this.state='running';this.score=0;this.stage=0;this.distance=0;this.total=0;this.lane=0;this.jumpY=0;this.velocity=0;this.hearts=3;this.items=[];this.spawn=0;this.invincible=0;this.events=[];this.ending=null;}
 move(direction){if(this.state==='running')this.lane=Math.max(-1,Math.min(1,this.lane+Math.sign(direction)));}
 jump(){if(this.state==='running'&&this.jumpY===0){this.velocity=390;this.events.push('jump');}}
 tick(dt){
 if(this.state!=='running'||!Number.isFinite(dt)||dt<=0)return;
 dt=Math.min(dt,.1);this.distance+=dt*175;this.total+=dt*175;
 this.jumpY=Math.max(0,this.jumpY+this.velocity*dt);this.velocity-=900*dt;if(this.jumpY===0)this.velocity=0;
 this.invincible=Math.max(0,this.invincible-dt);this.spawn-=dt;
 if(this.spawn<=0){const n=Math.floor(this.distance/180);this.items.push({kind:n%3===2?'log':'crumb',lane:((n+Math.floor(n/3)+this.stage)%3)-1,z:1050});this.spawn=1.05;}
 for(const item of this.items){const before=item.z;item.z-=175*dt;
 if(!item.done&&before>=0&&item.z<=0){item.done=true;if(item.lane!==this.lane)continue;
 if(item.kind==='crumb'){this.score+=10;this.events.push('collect');}
 else if(this.jumpY<42&&this.invincible===0){this.hearts--;this.invincible=1.4;this.events.push('hit');if(this.hearts===0){this.state='lost';break;}}
 }}this.items=this.items.filter(item=>item.z>-100);
 if(this.state==='running'&&this.distance>=2800){this.distance=2800;this.state='encounter';this.items=[];this.jumpY=0;this.velocity=0;this.events.push('encounter');}
 }
 song(){return 'Я колобок, колобок!\nПо амбару метён,\nПо сусечкам скребён,\nНа сметане мешён,\nВ печку сажён,\nНа окошке стужён.\nЯ от дедушки ушёл,\nЯ от бабушки ушёл'+['',',\nЯ от зайца ушёл',',\nЯ от зайца ушёл,\nЯ от волка ушёл',',\nЯ от зайца ушёл,\nЯ от волка ушёл,\nОт медведя ушёл'][this.stage]+',\nОт тебя и подавно уйду!';}
 continue(){if(this.state!=='encounter')return;if(this.stage===3){this.state='choice';return;}this.stage++;this.distance=0;this.spawn=0;this.state='running';this.invincible=1;}
 choose(choice){if(this.state==='choice'&&['safe','classic'].includes(choice)){this.ending=choice;this.state='ended';this.events.push('ending');}}
 pause(){if(this.state==='running')this.state='paused';else if(this.state==='paused')this.state='running';}
}
if(typeof module!=='undefined')module.exports={Game};else root.Kolobok={Game};
})(typeof window!=='undefined'?window:globalThis);
