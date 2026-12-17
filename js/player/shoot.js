/* ---------- ACTIONS ---------- */
function shoot(){
  if(state!=='play')return;
  if(!P.gun){tip('Você está desarmado.',2);return}
  if(P.closet)return;
  if(P.ammo<=0){click();tip('Sem balas. Procure o brilho azul na floresta.',2.5);return}
  P.ammo--;shotSnd();muzzle.intensity=7;shake=.5;P.recoil=1;P.nSpike=1;
  /* o tiro ecoa pela serra: de longe ele vem correndo ver o que foi */
  if(Wo.state!=='dead'&&Wo.state!=='chase'&&Wo.state!=='flee'&&Math.hypot(Wo.x-P.x,Wo.z-P.z)<75){Wo.state='investigate';Wo.target={x:P.x,z:P.z};Wo.rush=true;Wo.search=0;Wo.clue=time;Wo.grace=0;P.heardT=time}
  const fx=-Math.sin(P.yaw)*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch);
  const wx=Wo.x-P.x,wy=2.0-P.h,wz=Wo.z-P.z,d=Math.hypot(wx,wy,wz);
  const dot=(fx*wx+fy*wy+fz*wz)/d;
  const ang=Math.acos(clamp(dot,-1,1));
  if(Wo.state!=='dead'&&d<28&&ang<Math.atan(1.3/d)+.08&&los(P.x,P.z,Wo.x,Wo.z)){
    Wo.hp--;roar(1,WP(4,1));
    if(Wo.hp<=0){Wo.state='dead';Wo.dieT=0;say('Acertou!',2)}
    else{Wo.state='flee';Wo.flee=5;say('Acertou!',1.5);tip('Ele fugiu ferido. Vai voltar com mais raiva.',3.5)}
  }else{tip('Errou.',1.5);if(Wo.state!=='dead'&&d<45){Wo.state='chase';Wo.lastSeen=time;Wo.lastPos={x:P.x,z:P.z}}}
  /* never leave the player without a way to win */
  if(P.ammo===0&&Wo.state!=='dead'&&pickups.every(p=>p.type!=='bullet'||p.taken)){
    let n=0;for(const p of pickups){if(p.type!=='bullet'||n>=2)continue;if(p.cont){p.taken=false;p.g.visible=true;p.cont.open=false;n++;continue}
      for(let k=0;k<200;k++){const a=rand(0,6.28),r=rand(12,32),x=clamp(P.x+Math.cos(a)*r,-42,42),z=clamp(P.z+Math.sin(a)*r,-42,42);
        if(Math.hypot(x,z)>43||nearBuild(x,z,1.5)||near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+1))continue;
        p.x=x;p.z=z;p.fy=groundAt(x,z);p.taken=false;p.g.visible=true;p.g.position.set(x,groundAt(x,z)+.6,z);n++;break}}
    setTimeout(()=>think(null,'O Seu Tonho deve ter escondido mais balas... vale abrir os armários de novo.',4),1600);
  }
  setObj();
}
