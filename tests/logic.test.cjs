const {test}=require('node:test');
const assert=require('node:assert/strict');
const {Game}=require('../logic.js');
test('lane bounds, jump physics and pause freeze',()=>{
 const g=new Game();g.start();g.move(-1);g.move(-1);assert.equal(g.lane,-1);g.move(1);g.move(1);g.move(1);assert.equal(g.lane,1);
 g.jump();g.tick(.1);assert.ok(g.jumpY>0);const h=g.jumpY;g.jump();assert.equal(g.jumpY,h);
 g.pause();const d=g.distance;g.tick(.1);assert.equal(g.distance,d);assert.equal(g.jumpY,h);
 g.pause();for(let i=0;i<30;i++)g.tick(.05);assert.equal(g.jumpY,0);
});
test('collecting crumbs, jumping logs, damage grace and loss',()=>{
 const g=new Game();g.start();g.items=[{kind:'crumb',lane:0,z:5}];g.tick(.05);assert.equal(g.score,10);
 g.items=[{kind:'log',lane:0,z:5}];g.jumpY=60;g.tick(.05);assert.equal(g.hearts,3);
 g.jumpY=0;g.items=[{kind:'log',lane:0,z:5},{kind:'log',lane:0,z:6}];g.tick(.05);assert.equal(g.hearts,2);
 for(let n=0;n<2;n++){g.invincible=0;g.items=[{kind:'log',lane:0,z:5}];g.tick(.05);}assert.equal(g.state,'lost');
 const h=new Game();h.start();for(let i=0;i<30;i++)h.tick(.05);assert.ok(h.items.length>0);
});
test('story stops in hare wolf bear fox order and offers both endings',()=>{
 for(const choice of ['safe','classic']){const g=new Game();g.start();
 for(let stage=0;stage<4;stage++){g.distance=2799;g.tick(.02);assert.equal(g.state,'encounter');assert.equal(g.stage,stage);
 assert.ok(g.song().includes('Я от бабушки ушёл'));if(stage>0)assert.ok(g.song().includes('зайца'));g.continue();}
 assert.equal(g.state,'choice');g.choose('invalid');assert.equal(g.state,'choice');g.choose(choice);assert.equal(g.state,'ended');assert.equal(g.ending,choice);}
});
test('new game starts from title and can pause, resume, restart',()=>{
 const g=new Game(); assert.equal(g.state,'title'); g.start(); assert.equal(g.state,'running');
 g.pause(); assert.equal(g.state,'paused'); g.pause(); assert.equal(g.state,'running');
 g.score=90; g.start(); assert.equal(g.score,0); assert.equal(g.stage,0);
});
