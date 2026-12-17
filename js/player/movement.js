function startVault(w){const side=Math.sign((P.x-w.x)*w.nx+(P.z-w.z)*w.nz)||1,tx=w.x-w.nx*side*.8,tz=w.z-w.nz*side*.8;
  P.vault={t:0,fx:P.x,fz:P.z,tx,tz,y0:P.y,y1:floorAt(tx,tz,P.y+.6)};P.crouch=false;
  burst('lowpass',700,.25,.25,0);setTimeout(()=>thud(85,.35,0,.1),550);
  if(Wo.state!=='chase'&&Wo.state!=='dead'&&Wo.state!=='flee'&&Math.hypot(Wo.x-w.x,Wo.z-w.z)<10){Wo.state='investigate';Wo.target={x:w.x,z:w.z};Wo.search=0}
  think('vault1','Pela janela ele não passa. Vai ter que dar a volta.',3)}
function jump(){if(state!=='play'||P.closet||P.vault)return;
  {const n=nearestInteract();if(n&&n.kind==='win'&&n.o.open&&Math.hypot(P.x-n.o.x,P.z-n.o.z)<1.7){startVault(n.o);return}}
  if(!P.onG||P.ladder)return;P.crouch=false;P.vy=5.3;P.onG=false;P.jumpK=.035;burst('lowpass',500,.06,.1,0)}
function toggleCrouch(){if(P.closet)return;P.crouch=!P.crouch;}
