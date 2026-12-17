function say(t,dur){$('msg').textContent=t;$('msg').style.opacity=1;msgT=dur||2.5}
function tip(t,dur){$('tip').textContent=t;$('tip').style.opacity=1;tipT=dur||4}
const thought={},thinkQ=[];let thinkT=0;
/* ---------- FALAS COM PAUSA: no começo, enquanto ele entende o que aconteceu, o jogo congela e você avança com E/Espaço/clique ---------- */
const talkQ=[],talkSeen={};let talkFull='',talkN=0,talkTick=0;
function talk(key,lines){if(key){if(talkSeen[key])return;talkSeen[key]=1}for(const l of[].concat(lines))talkQ.push(l);if(state==='play')nextTalk()}
function drawTalk(){const n=Math.floor(talkN),done=n>=talkFull.length;
  $('talkt').innerHTML='“'+escH(talkFull.slice(0,n))+(done?'”':'<span class="caret">▍</span><span style="opacity:0">'+escH(talkFull.slice(n))+'”</span>');$('talkn').classList.toggle('on',done)}
function nextTalk(){if(!talkQ.length){$('talk').style.display='none';if(state==='talk'){state='play';P.idleT=0}return}
  state='talk';talkFull=talkQ.shift();talkN=0;drawTalk();$('talk').style.display='block';$('think').style.opacity=0;thinkT=0}
function advTalk(){if(state!=='talk')return;if(talkN<talkFull.length){talkN=talkFull.length;drawTalk();return}click();nextTalk()}
function updateTalk(dt){if(state==='play'&&talkQ.length){nextTalk();return}if(state!=='talk'||talkN>=talkFull.length)return;const before=Math.floor(talkN);talkN=Math.min(talkFull.length,talkN+dt*30);
  if(Math.floor(talkN)!==before&&(talkTick=(talkTick+1)%3)===0&&AC)burst('highpass',rand(2600,3400),.025,.02,0);drawTalk()}
addEventListener('keydown',e=>{if(state!=='talk')return;if(['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();keys[e.code]=false;if(!e.repeat)advTalk()}},true);
addEventListener('mousedown',e=>{if(state==='talk'&&e.button===0){e.stopImmediatePropagation();advTalk()}},true);
function think(key,text,dur){if(key&&thought[key])return;if(key)thought[key]=1;if(thinkQ.length>2)return;thinkQ.push([text,dur||3.2])}
/* falas do personagem aparecem letra por letra; o resto do texto já ocupa o espaço (invisível), então a linha não pula enquanto digita */
let thinkFull='',thinkN=0;const escH=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function drawThink(){const n=Math.floor(thinkN),done=n>=thinkFull.length;
  $('think').innerHTML='“'+escH(thinkFull.slice(0,n))+(done?'”':'<span class="caret">▍</span><span style="opacity:0">'+escH(thinkFull.slice(n))+'”</span>')}
function updateThink(dt){if(thinkT>0){thinkT-=dt;if(thinkN<thinkFull.length){thinkN=Math.min(thinkFull.length,thinkN+dt*38);drawThink()}if(thinkT<=0)$('think').style.opacity=0;return}
  if(thinkQ.length&&state==='play'){const[t,d]=thinkQ.shift();thinkFull=t;thinkN=0;drawThink();$('think').style.opacity=1;thinkT=d+.5+t.length/38}}
