/* Esc ou P pausam mesmo quando o mouse já não está preso (antes só o navegador soltando o mouse abria a pausa) */
addEventListener('keydown',e=>{if(e.bagHandled||state!=='play'||isTouch)return;if(e.code!=='Escape'&&e.code!=='KeyP')return;e.preventDefault();
  state='pause';try{if(document.pointerLockElement)document.exitPointerLock()}catch(_){}showMenu('Pausado','A floresta espera. Ele também.','Continuar')});
document.addEventListener('mousedown',e=>{if(!isTouch&&state==='play'&&document.pointerLockElement!==cv&&e.target!==cv)lock()});
function lock(){try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
document.addEventListener('pointerlockchange',()=>{
  if(isTouch)return;
  if(document.pointerLockElement!==cv&&state==='play'){state='pause';showMenu('Pausado','A floresta espera. Ele também.','Continuar')}
});
