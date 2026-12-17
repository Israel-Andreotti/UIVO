function caught(){
  if(P.closet)bang();
  P.closet=false;P.crouch=false;P.h=1.7;P.hidden=false;P.ladder=false;
  state='caught';endT=0;scream();shake=1.2;
  /* ele precisa caber na frente da câmera: se houver parede ali, vira para o lado livre mais próximo */
  {const room=a=>wallAhead(P.x,P.z,a+Math.PI,2.5,P.y);let by=P.yaw,br=room(by);for(let i=1;i<=12&&br<2.45;i++)for(const s of[1,-1]){const a=P.yaw+s*i*Math.PI/12,r=room(a);if(r>br+.05){br=r;by=a}}P.yaw=by}
  wolfPoseReset();
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
  Wo.x=P.x+fx*1.5;Wo.z=P.z+fz*1.5;
  W.root.position.set(Wo.x,P.y,Wo.z);
  W.root.rotation.y=Math.atan2(P.x-Wo.x,P.z-Wo.z);
  P.pitch=.32;P.light=true;
  if(document.pointerLockElement)document.exitPointerLock();
  
}

function updateCaught(dt){
  endT+=dt;
  W.head.scale.setScalar(1.2+Math.min(.4,endT*.6));
  W.jaw.rotation.x=.6+Math.sin(endT*30)*.1;
  W.arms.forEach((a,i)=>a.rotation.x=-1.6+Math.sin(endT*14+i)*.3);
  W.body.position.y=1.3;W.torso.rotation.x=.2;
  shake=Math.max(0,shake-dt*.6);
  camera.position.set(P.x+rand(-1,1)*shake*.1,P.y+1.7+rand(-1,1)*shake*.1,P.z);
  camera.rotation.set(P.pitch,P.yaw,rand(-1,1)*shake*.05);
  flash.intensity=Math.random()<.3?0:2.6;
  redA=Math.min(.85,endT*.9);$('red').style.opacity=redA;
  if(growlNode)growlNode.g.gain.setTargetAtTime(0,AC.currentTime,.3);
  if(endT>1.8&&$('menu').style.display!=='grid'){
    const nd=(P.deaths||0)+1;showMenu('Devorado','Você acorda no carro, tremendo. O que já consertou continua lá — mas ele está '+(nd>1?'cada vez mais':'mais')+' faminto. ('+nd+(nd>1?' mortes':' morte')+' · '+clockStr()+')','Acordar no carro');$('restart').hidden=false;
  }
}
