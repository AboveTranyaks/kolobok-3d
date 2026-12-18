const vocal=new Audio()
let singing=false,verse=0
function stopVerse(){
 singing=false;vocal.pause();vocal.onended=null
}
function subtitle(){
 const el=$('lyric')
 if(el&&singing)el.textContent=songs[verse][0][Math.floor(vocal.currentTime/2)]||'♫'
}
vocal.ontimeupdate=subtitle
function sing(i){
 stopVerse()
 verse=i;singing=true
 const home=i===4
 vocal.src=songs[i][1]
 vocal.muted=!sound
 if(!home)$('overlay').innerHTML='<article class="panel story"><div class="eyebrow">♫ Песенка Колобка</div><h2>'+names[i]+'</h2><div id="lyric"></div><div class="actions"><button data-action="skip">Пропустить →</button></div></article>'
 subtitle()
 vocal.onended=()=>{stopVerse();if(home)$('lyric').textContent='Бабушка и дедушка заждались!';else{g.continue();ui()}}
 vocal.play().catch(()=>{if(singing&&i===verse)$('lyric').textContent='Звук недоступен. '+songs[i][0].join(' ')})
}
