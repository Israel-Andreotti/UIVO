function fmt(t){const m=Math.floor(t/60),s=Math.floor(t%60);return m+' min '+String(s).padStart(2,'0')+' s'}

function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.05);
  if(state==='play')update(dt);
  else if(state==='caught')updateCaught(dt);
  else if(state==='intro')updateIntro(dt);
  else if(state==='escape')updateEscape(dt);
  relockHint(dt);
  updateTalk(dt);
  if(state==='play')updateThink(dt);else if(state!=='pause'){$('think').style.opacity=0}
  if(mapOpen&&state==='play')drawMap();else if(mapOpen){mapOpen=false;$('map').style.display='none';$('setbar').style.display='none'}
  if(capT>0){capT-=dt;if(capT<=0)$('cap').style.opacity=0}
  else if(state==='menu'){time+=dt;
    camera.position.set(7+Math.sin(time*.07)*.6,1.75,-11.2);camera.rotation.set(.04+Math.sin(time*.13)*.01,1.28+Math.sin(time*.05)*.06,0);
    flash.intensity=0;fpGun.visible=false;carLamp.intensity=2.6+(Math.random()<.02?-1.5:0);
    W.root.position.set(-15,groundY(-15,-21),-21);W.root.rotation.set(0,.9,0);W.body.position.y=1.45;
    const blink=(time%6)>5.75;W.eyes.forEach(e=>e.visible=!blink);W.head.rotation.y=Math.sin(time*.4)*.3}
  if(state!=='caught'&&redA>0){redA=Math.max(0,redA-dt);$('red').style.opacity=redA}
  if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').style.opacity=0}
  if(tipT>0){tipT-=dt;if(tipT<=0)$('tip').style.opacity=0}
  {const u=CAR.userData;HOOD.t+=((HOOD.open?1:0)-HOOD.t)*Math.min(1,dt*(HOOD.open?3:6));const e=HOOD.t*HOOD.t*(3-2*HOOD.t);
   if(u.fuelMark){const d=Math.hypot(P.x-(CARX-1.3),P.z-(ROADZ+.86)),on=P.can&&d<9&&P.refuel<=0;u.fuelMark.material.opacity=on?(.55+.35*Math.sin(time*4))*clamp((9-d)/3,0,1):0}
   if(u.flap){u.flapT=(u.flapT||0)+(((P.refuel>0)?1:0)-(u.flapT||0))*Math.min(1,dt*6);u.flap.rotation.y=-u.flapT*1.6}
   if(u.hood){u.hood.rotation.z=e*1.05;u.rod.visible=HOOD.t>.85;u.rod.rotation.z=.12;animBattery(u,dt)}}
  {const u=CAR.userData;if(u.fuelLight)u.fuelLight.visible=P.fuel>=FUELNEED||(time*2%1)<.55;if(u.fuelNeedle)u.fuelNeedle.rotation.x=1.9-(Math.min(P.fuel,FUELNEED)/FUELNEED)*1.6;if(u.fresh)u.fresh.rotation.z=Math.sin(performance.now()/420)*.25}
  for(const c of CLOSETS)if(c.openT>0){c.openT=Math.max(0,c.openT-dt);const a=Math.sin((1-c.openT/.7)*Math.PI)*1.15;c.leaves[0].rotation.y=a;c.leaves[1].rotation.y=-a}
  /* pancada na porta do armário: as folhas tremem */
  for(const c of CLOSETS)if(c.rattle>0){c.rattle=Math.max(0,c.rattle-dt);const a=Math.abs(Math.sin(c.rattle*34))*c.rattle*.16;c.leaves[0].rotation.y=a;c.leaves[1].rotation.y=-a}
  for(const d of DOORS.concat(WINS)){d.ang+=((d.open?1:0)-d.ang)*Math.min(1,dt*7);for(const v of d.pv)v.p.rotation.y=v.openA*d.ang}
  itemGlow();
  for(const c of CONTS){const tg=c.open?1:0;if(c.t!==tg){c.t=clamp(c.t+(tg?1:-1)*dt*2.6,0,1);const e=c.t*c.t*(3-2*c.t);
    for(const q of c.parts){if(q.ax==='z')q.o.position.z=q.to*e;else q.o.rotation[q.ax]=q.to*e}}}
  /* o som da gasolina só existe enquanto abastece: terminou, parou, pausou, curou, fugiu... ele para junto */
  if(fuelSrc&&!(state==='play'&&P.refuel>0))stopFuel();
  updateLamps();ambient(dt);setListener();
  if(ambBus){const on=!(state==='pause'||state==='menu'||(state==='caught'&&endT>1.8)||state==='win');if(ambBus._on!==on){ambBus._on=on;ambBus.gain.setTargetAtTime(on?1:0,AC.currentTime,on?.35:.12)}
    if(!on&&growlNode&&growlNode.g)growlNode.g.gain.setTargetAtTime(0,AC.currentTime,.1)}
  STARS.position.copy(camera.position);{const tw=STARS.children[1];if(tw)tw.material.opacity=.78+Math.sin(performance.now()/260)*.12+Math.sin(performance.now()/97)*.06}
  drawFrame();
}
mergeStatic();
cullBuild();
loadFurniture();
frame();
