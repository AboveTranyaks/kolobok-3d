function welcome(p,shape,face,t,ratio){
 const wood='#a8572e',rim='#ffce79',white='#fff4d8',skin='#ffbe87',red='#cc3c2a',blue='#21707b'
 function box(col,x,y,z,w,h,d){shape(col,x,y,z,w,h,d,1)}
 function beam(col,x,y,z,w,h,d,angle){
 p.push();p.translate(x,y,z);p.rotateZ(angle);box(col,0,0,0,w,h,d);p.pop()}
 p.camera(0,-32,500,0,-32,0,0,1,0)
 p.drawingContext.clear(p.drawingContext.DEPTH_BUFFER_BIT)
 p.translate(0,-64,0);p.scale(Math.min(1.02,ratio*1.12))
 box('#799137',0,107,-90,1050,18,560)
 box('#ebae68',0,98,36,140,3,308)
 for(let j=0;j<12;j++)box(j%2?wood:'#914827',0,74-j*17,-180,440,16,96)
 box('#56352b',0,4,-125,88,164,18)
 box('#4d8993',0,5,-111,70,150,12);shape(rim,24,16,-100,5)
 box('#934328',142,-208,-165,38,86,38)
 for(let s of [-1,1]){
 if(s===1)for(let j=0;j<9;j++)box(wood,0,-128-j*13,-180,450-j*51,14,92)
 beam('#8b3022',s*128,-177,-161,295,34,170,s*.44)
 beam(rim,s*128,-174,-71,294,12,10,s*.44)
 let u=s*134
 box(blue,u,-22,-123,104,116,21);box(white,u,-22,-109,83,98,9)
 for(let q of [-1,1])for(let w of [-1,1])box('#ffbc4c',u+q*18,-22+w*21,-102,30,36,7)
 box(rim,u,29,-98,112,10,26)
 for(let j=0;j<6;j++)shape('#ed6146',u-40+j*16,18,-87,9)
 for(let j=0;j<11;j++)box('#fff1bd',s*(171+j*24),56,-45,17,85+9*Math.sin(j),12)
 box('#ffdc94',s*310,55,-32,287,12,12)
 }
 for(let s of [-1,1]){
 for(let j=0;j<9;j++){
 let x=s*(196+j*38),y=75+11*Math.sin(j*4)
 shape(j%2?'#497c39':'#80a338',x,y,-2,42,37,29)
 shape(j%2?'#ffa72c':'#fff6bc',x,y-18,24,9,10,6)
 shape('#fa7127',x,y-18,30,4)
 }
 }
 function elder(s){
 const gran=s<0,coat=gran?red:blue
 p.push();p.translate(s*97,87,0);p.scale(gran?.91:1)
 for(let q of [-1,1])shape('#452835',q*17,4,0,17,10,23)
 shape(coat,0,-49,0,40,58,31)
 if(gran)shape(white,0,-36,19,32,36,17)
 else box('#a6331e',0,-44,2,77,11,60)
 for(let q of [-1,1]){
 p.push();p.translate(q*33,-77,13);p.rotateZ(q===s?-q*(2.32+.32*Math.sin(t*5)):-q*.24)
 shape(coat,0,24,0,13,35,15);shape(skin,0,56,0,12,14,12);p.pop()
 }
 p.translate(0,-115+2*Math.sin(t*3+s),0);p.rotateZ(-s*.08)
 shape(gran?'#ea432b':white,0,-6,-7,44,47,38)
 shape(skin,0,0,0,38,39,34,3)
 for(let q of [-1,1]){
 shape(white,q*15,-28,19,20,10,10)
 shape('#482b2c',q*14,-2,32,3.8,5.6,3)
 shape('#ff9067',q*23,8,26,8,5,4)
 if(gran){p.push();p.translate(q*15,0,35);p.fill('#5f4031');p.torus(11,1.3,18,5);p.pop()}
 }
 if(!gran){shape(white,0,24,15,32,30,23);for(let q of [-1,1])shape('#ffecc7',q*11,12,36,15,7,5)}
 else {box('#58372c',0,0,36,9,2,2);for(let q of [-1,1])shape(red,q*10,40,20,14,9,9)}
 shape('#f68b58',0,5,35,6)
 for(let k=-4;k<=4;k++)shape('#783531',k*2,20-k*k*.26,gran?30:39,1.45)
 p.pop()
 }
 elder(-1);elder(1)
 let a=Math.min(1,t/2.5),z=45+146*(1-a)**2
 shape('#9b663d',0,94,z,35,2,26)
 p.push();p.translate(0,60-Math.abs(Math.sin(t*4))*6,z);p.rotateX((45-z)/32);face(-1);p.pop()
}
