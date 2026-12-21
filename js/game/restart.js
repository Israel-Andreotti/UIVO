$('restart').addEventListener('click',()=>{initAudio();click();reset();$('menu').style.display='none';if(!isTouch)lock();enterPlay()});

/* morrer não apaga o progresso do carro: volta no carro, o que estava carregando cai onde ele te pegou, e ele fica mais agressivo */
function respawn(){
  P.deaths=(P.deaths||0)+1;let dropped=false;const dx=P.x,dz=P.z;
  for(const k of['canP','batP']){const p=P[k];if(!p)continue;dropped=true;let x=dx,z=dz;for(let i=0;i<12;i++){const a=rand(0,6.28),r=rand(.4,1);x=dx+Math.cos(a)*r;z=dz+Math.sin(a)*r;if(!SOLIDS.some(o=>o.top===undefined&&Math.abs(o.x-x)<o.hx+.3&&Math.abs(o.z-z)<o.hz+.3))break}
    p.taken=false;p.cont=null;p.hy=undefined;scene.add(p.g);p.x=x;p.z=z;p.fy=groundAt(x,z);p.g.position.set(x,p.fy,z);p.g.rotation.set(0,rand(0,6.28),0);p.g.visible=true;P[k]=null}
  P.can=false;P.batCar=false;stopFuel();fuelUIHide();batUIHide();
  Object.assign(P,{x:CARX-.9,z:ROADZ-2.05,y:groundAt(CARX-.9,ROADZ-2.05),vy:0,onG:true,yaw:-Math.PI/2,pitch:0,stam:100,hp:100,exh:false,crouch:false,closet:false,cl:null,hidden:false,hold:false,holdBtn:false,
    lean:0,sus:0,gaspLock:0,h:1.7,lastHit:-99,refuel:0,heal:0,install:0,chop:0,vault:null,ladder:false,light:true,recoil:0});P.batt=Math.max(P.batt,35);
  Object.assign(Wo,{climb:false,y:undefined,vy:0,onG:true,leapT:0,pause:0,flee:0,dieT:0,siege:null,circle:null,lurkB:null,path:null,hunt:null,sniffSum:0,bored:0,lastSeen:-99,lastChase:-99,clue:-99});
  wolfFar(Math.max(20,40-(P.deaths||0)*6));
  W.root.rotation.set(0,0,0);W.root.scale.set(1,1,1);W.head.scale.setScalar(1.2);W.eyes.forEach(e=>e.visible=true);W.eyeL.intensity=.7;
  redA=0;$('red').style.opacity=0;$('fear').style.opacity=0;shake=0;
  for(const k in thought)delete thought[k];thinkQ.length=0;thinkT=0;
  think(null,P.deaths===1?'...Eu tô vivo? Acordei no carro. Ele ainda tá lá fora.':'De novo no carro... ele tá cada vez mais faminto.',3.4);
  if(dropped)think(null,'O que eu carregava ficou caído onde ele me pegou.',3.2);
  setObj()}
function reset(){respawnReset();
  Object.assign(P,{x:CARX-.9,z:ROADZ-2.05,y:groundAt(CARX-.9,ROADZ-2.05),vy:0,onG:true,yaw:-Math.PI/2,pitch:0,stam:100,batt:100,light:true,run:false,exh:false,bullets:0,ammo:0,
    crouch:false,closet:false,hidden:false,breath:100,hold:false,holdBtn:false,sus:0,gaspLock:0,h:1.7,gun:false,recoil:0,bi:-1,seen:{},cl:null,hp:100,lastHit:-99,nearIt:null,fuel:0,pours:0,cells:0,can:false,refuel:0,deaths:0,canP:null,batP:null,slots:[],sel:'gun'});
  for(const d of DOORS){d.open=true;d.broken=false;d.hp=5;setBlock(d.box,false);for(const o of d.obox)setLeaf(o,true)}
  for(const w of WINS){w.open=true;const j=OCC.indexOf(w.occ);if(j>=0)OCC.splice(j,1)}
  WALLGUN.visible=false;gunLight.intensity=0;fpGun.visible=false;fpCan.visible=false;fpBottle.visible=false;
  CAR.position.set(CARX,groundY(CARX,ROADZ),ROADZ);stopEngine();stopFuel();for(const k in talkSeen)delete talkSeen[k];talkQ.length=0;$('talk').style.display='none';P.know={};P.spot=[];P.reminded={};P.objNew={};P.objInit=false;P.mseen={};missionClear();P.startT=-9;P.install=0;batUIHide();HOOD.open=false;HOOD.t=0;fuelUIHide();
  
  Object.assign(Wo,{climb:false,clue:-99,hunt:null,sniffSum:0,x:rand(-15,15),z:-42,y:undefined,vy:0,onG:true,leapT:0,state:'wander',hp:4,siege:null,enraged:false,pause:0,flee:0,lastChase:-99,dieT:0,grace:12,lastSeen:-99});
  Wo.target=randPoint();queueMicrotask(wolfFar);
  W.root.rotation.set(0,0,0);W.root.scale.set(1,1,1);W.head.scale.setScalar(1.2);W.eyes.forEach(e=>e.visible=true);W.eyeL.intensity=.7;
  for(let i=pickups.length-1;i>=0;i--)if(pickups[i].dyn){scene.remove(pickups[i].g);pickups.splice(i,1)}
  pickups.forEach(p=>{p.taken=false;p.g.visible=true});shuffleItems();for(const c of CONTS){c.open=false;c.t=0;for(const q of c.parts){if(q.ax==='z')q.o.position.z=0;else q.o.rotation[q.ax]=0}}for(const n of NOTES)n.read=0;for(const r of ROCKS)scene.remove(r.m);ROCKS.length=0;P.rocks=0;P.meds=0;P.spray=0;P.batCar=false;P.batIn=false;P.key=false;P.axe=false;P.chop=0;P.install=0;
  TREEX.cleared=false;TREEX.g.rotation.y=.25;TREEX.g.position.set(TREEX.x,groundY(TREEX.x,ROADZ),ROADZ);for(const o of TREEX.solids)if(!SOLIDS.includes(o))SOLIDS.push(o);LOCKER.locked=true;if(LOCKER.pad)LOCKER.pad.visible=true;P.heal=0;P.prop=0;P.vault=null;P.lean=0;P.hideN={};Wo.circle=null;Wo.watchCd=20;Wo.circleCd=15;Wo.bored=0;Wo.circled=null;Wo.clue=-99;
  
  time=0;P.cue330=P.cueLate=false;scene.background.copy(SKYC);scene.fog.color.copy(SKYC);HEMI.intensity=.42;for(const c of STARS.children)c.visible=true;clkKey='';howlT=rand(18,30);redA=0;$('red').style.opacity=0;$('fear').style.opacity=0;shake=0;started=false;
}
