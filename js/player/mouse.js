addEventListener('keyup',e=>{keys[e.code]=false});
function toggleLight(){if(P.batt<=0&&!P.light)return;P.light=!P.light;click();}
addEventListener('mousemove',e=>{if(state!=='play'||document.pointerLockElement!==cv)return;
  P.yaw-=e.movementX*.0022;P.pitch=clamp(P.pitch-e.movementY*.0022,-1.3,1.3)});
cv.addEventListener('mousedown',e=>{if(e.button!==0)return;if(state==='read'){closeNote();return}
  if(state==='play'&&document.pointerLockElement===cv)useSel();
  else if(state==='play')lock()});
