function startHeal(){if(state!=='play'||!P.meds||P.heal>0||P.closet)return;if(P.hp>=100){tip('Você não está ferido.',1.5);return}
  P.heal=.001;P.refuel=0;burst('highpass',2200,.25,.5,0);tip('Fazendo o curativo...',1)}
function hurt(dmg){
  P.hp-=dmg;P.lastHit=time;if(P.heal>0){P.heal=0;tip('Curativo interrompido',1.5)}if(P.refuel>0){P.refuel=0;stopFuel();fuelUIHide();tip('Abastecimento interrompido',1.5)};if(P.install>0){P.install=0;batUIHide();tip('Instalação interrompida',1.5)}
  if(P.hp<=0){P.hp=0;caught();return}
  redA=.55;$('red').style.opacity=redA;shake=.9;roar(.8,WP(3,1));burst('highpass',1200,.5,.25,0);
  const dx=P.x-Wo.x,dz=P.z-Wo.z,d=Math.hypot(dx,dz)||1;const pos=moveCol({x:P.x,z:P.z},dx/d*1.6,dz/d*1.6,.4);P.x=pos.x;P.z=pos.z;
  P.stam=Math.min(100,P.stam+45);P.exh=false;
  Wo.atkCd=1.8;Wo.pause=1.1;Wo.state='chase';Wo.lastSeen=time;Wo.lastPos={x:P.x,z:P.z};
  say(P.hp<40?'Você está sangrando':'Ele te feriu',1.4);tip('Corra!',1.5);think(P.hp<40?'hurt2':'hurt1',P.hp<40?'Mais um desses e eu não levanto.':'Ele me pegou... tô sangrando.',2.6);
}
