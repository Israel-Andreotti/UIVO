/* ---------- INPUT ---------- */
const cv=renderer.domElement;
/* Ctrl+W fecha a aba e o navegador não deixa bloquear: Ctrl não faz nada no jogo, e no meio da partida o navegador pede confirmação antes de sair */
addEventListener('beforeunload',e=>{if(state==='play'||state==='pause'||state==='read'||state==='inv'||state==='talk'){e.preventDefault();e.returnValue=''}});
addEventListener('keydown',e=>{keys[e.code]=true;
  if(state!=='play')return;
  if(e.code==='KeyF'){toggleLight()}
  if(e.code==='KeyC'){toggleCrouch()}
  if(e.code==='KeyE'&&!e.repeat&&!(P.refuel>0||P.install>0||P.prop>0||P.chop>0)){act()}
  if(e.code==='KeyM'){toggleMap()}
  if(e.code==='KeyG'){throwRock()}
  if(e.code==='KeyH'){startHeal()}
  if(e.code==='BracketRight'||e.code==='BracketLeft'){VIS.g=clamp(VIS.g+(e.code==='BracketRight'?.1:-.1),.6,2.2);applyVis();tip('Brilho '+Math.round(VIS.g*100)+'%',1.2)}
  if(e.code==='Space'){e.preventDefault();if(!P.hidden&&!P.closet)jump()}
});
function nearestCloset(){let best=null,bd=1.8;for(const c of CLOSETS){const d=Math.hypot(P.x-c.x,P.z-c.z);if(d<bd){bd=d;best=c}}return best}
let mapOpen=false;
function toggleMap(){mapOpen=!mapOpen;$('map').style.display=mapOpen?'block':'none';click()}
