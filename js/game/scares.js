/* DIRETOR DE SUSTOS. A tensão vem do lobo caçando; aqui ficam os sobressaltos. Regras:
   - só um de cada vez, com SCGAP segundos de intervalo, e cada tipo tem um máximo por noite, para não virar rotina;
   - nunca em perseguição, escondido, abastecendo ou fazendo curativo, e nenhum tira vida;
   - espera a situação certa (olhar para uma janela, passar por uma moita, abrir um móvel) em vez de disparar no relógio.
   Tipos: rosto (ele surge na janela), vulto (cruza a trilha na sua frente), porta (pancadas do outro lado), janela (bate sozinha),
   bando (morcegos saem do móvel que você abriu ou da moita). Rosto e vulto usam o próprio lobo, que depois foge para longe. */
const SCMAX={rosto:2,vulto:2,porta:2,janela:2,bando:3},SCGAP=[70,130];
const SC={cd:60,chk:0,n:{},door:null,flock:null,last:0};
const calmMotion=matchMedia('(prefers-reduced-motion:reduce)');
function scaresReset(all){SC.cd=rand(50,80);SC.door=null;Wo.sc=null;Wo.scared=false;if(SC.flock)SC.flock.g.visible=false,SC.flock.t=9;if(all)SC.n={}}
function scareDone(kind){SC.n[kind]=(SC.n[kind]||0)+1;SC.cd=rand(...SCGAP);SC.last=time}
const scareOk=kind=>SC.cd<=0&&(SC.n[kind]||0)<SCMAX[kind]&&state==='play'&&Wo.state!=='chase'&&Wo.state!=='hunt'&&!P.hidden&&!P.closet&&!P.vault&&!P.ladder&&!mapOpen&&!(P.refuel>0||P.heal>0||P.install>0||P.chop>0||P.prop>0);
/* sobressalto: grito curto, tranco na câmera, coração disparado */
function sting(k){if(!playSeg('scream',.5*k,0,rand(.95,1.08),0,.9))burst('highpass',900,.6*k,.5,0);thud(44,.9*k,0,.6);
  shake=Math.max(shake,.75*k);P.scare=Math.max(P.scare||0,k);if(!calmMotion.matches){camera.fov=70-11*k;camera.updateProjectionMatrix()}
  setTimeout(()=>{if(state==='play'&&!P.hold)playBuf('breath',.8,0,1.15)},900)}
/* ângulo entre o olhar e um ponto do chão */
const lookAng=(x,z)=>{const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1;return Math.acos(clamp((dx*-Math.sin(P.yaw)+dz*-Math.cos(P.yaw))/d,-1,1))};
const spotFree=(x,z,r)=>Math.hypot(x,z)<MAPR-2&&!SOLIDS.some(o=>o.bot===undefined&&Math.abs(o.x-x)<o.hx+r&&Math.abs(o.z-z)<o.hz+r)&&!near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+r);
/* o lobo só pode ser "emprestado" se estiver rondando longe e fora de vista */
function wolfIdle(){if(NOWOLF||Wo.away>0||Wo.huntCue||Wo.state!=='wander'||Wo.climb)return false;const d=Math.hypot(Wo.x-P.x,Wo.z-P.z);return d>22&&!(lookAng(Wo.x,Wo.z)<.7&&los(P.x,P.z,Wo.x,Wo.z))}

/* ---------- rosto na janela ---------- */
function tryFace(){const B=P.bi>=0?BUILDS[P.bi]:null;if(!B||!B.wins||!wolfIdle())return false;
  for(const w of B.wins){if(!w.open)continue;const d=Math.hypot(w.x-P.x,w.z-P.z);if(d<1.5||d>4.2||lookAng(w.x,w.z)>.4||(P.x-w.x)*w.nx+(P.z-w.z)*w.nz>-.5)continue;
    if(!spotFree(w.x+w.nx*1.1,w.z+w.nz*1.1,.35)||!los(P.x,P.z,w.x,w.z))continue;
    Object.assign(Wo,{sc:{kind:'rosto',t:0,w},path:null,x:w.x+w.nx*1.3,z:w.z+w.nz*1.3,dir:Math.atan2(-w.nx,-w.nz),speed:0,vy:0,climb:false});Wo.y=groundAt(Wo.x,Wo.z);
    sting(1);roar(1,{x:w.x,y:1.8,z:w.z,ref:4});think(null,pick(['Na janela! Ele tava na janela!','Meu Deus, MEU DEUS!']),2.6);scareDone('rosto');return true}
  return false}
/* ---------- vulto cruzando a trilha ---------- */
function tryCross(moving){if(P.bi>=0||!moving||!wolfIdle())return false;
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),D=rand(10,13),s=pick([-1,1]),cx=P.x+fx*D,cz=P.z+fz*D;if(inB(cx,cz)>=0||!los(P.x,P.z,cx,cz))return false;
  const a={x:cx-fz*8*s,z:cz+fx*8*s},b={x:cx+fz*8*s,z:cz-fx*8*s};
  for(let i=0;i<=20;i++){const x=lerp(a.x,b.x,i/20),z=lerp(a.z,b.z,i/20);if(inB(x,z)>=0||!spotFree(x,z,.4))return false}
  Object.assign(Wo,{sc:{kind:'vulto',t:0,a,b,step:0},path:null,x:a.x,z:a.z,dir:Math.atan2(b.x-a.x,b.z-a.z),speed:9,vy:0});Wo.y=groundAt(a.x,a.z);
  scareDone('vulto');return true}
/* chamado no lugar da inteligência dele enquanto dura a cena; devolve true se ela está no controle */
function scareWolf(dt){const S=Wo.sc;if(!S)return false;if(Wo.state!=='wander'){Wo.sc=null;return false}/* levou tiro, spray ou pedrada */
  S.t+=dt;const leave=()=>{Object.assign(Wo,{sc:null,state:'flee',flee:2.6,scared:true,pause:0,grace:14,path:null,onG:true})};
  if(S.kind==='rosto'){Wo.pause=.2;Wo.aspd=Wo.speed=0;if(S.t>1.15||P.bi!==inB(S.w.x-S.w.nx,S.w.z-S.w.nz)){leave();whoosh()}return true}
  const k=S.t/1.75,px=Wo.x,pz=Wo.z;Wo.x=lerp(S.a.x,S.b.x,Math.min(1,k));Wo.z=lerp(S.a.z,S.b.z,Math.min(1,k));Wo.y=groundAt(Wo.x,Wo.z);Wo.aspd=Math.hypot(Wo.x-px,Wo.z-pz)/Math.max(dt,.001);
  S.step-=dt;if(S.step<=0){S.step=.2;playSeg('wstep',1.3,WP(5,1),rand(.95,1.1),pick(WSTEP_ON)-.03,.4)}
  if(!S.hit&&k>.32){S.hit=1;sting(.6);think(null,pick(['O que foi AQUILO?','Alguma coisa passou na minha frente...']),2.6)}
  if(k>=1)leave();return true}
/* pose do rosto: abaixa o corpo até a cabeça ficar na altura da janela e dá o bote para dentro do vão */
const _hp=new THREE.Vector3();
function scarePose(){const S=Wo.sc;if(!S||S.kind!=='rosto')return;const w=S.w,t=S.t,k=t<.1?t/.1:t>.95?Math.max(0,1-(t-.95)/.2):1;
  W.torso.rotation.x=.75;W.head.rotation.set(-.6+Math.sin(t*31)*.05,Math.sin(t*23)*.07,Math.sin(t*17)*.12);W.jaw.rotation.x=.55+Math.sin(t*38)*.1;
  W.arms.forEach((a,i)=>a.rotation.x=-1.9+Math.sin(t*20+i)*.12);W.eyes.forEach(e=>e.visible=true);
  W.body.position.y=1.45;W.root.position.set(Wo.x,Wo.y,Wo.z);W.root.rotation.y=Wo.dir;W.root.updateMatrixWorld(true);W.head.getWorldPosition(_hp);
  const out=lerp(1.1,.32,k);W.root.position.x+=w.x+w.nx*out-_hp.x;W.root.position.z+=w.z+w.nz*out-_hp.z;W.body.position.y+=w.wy-.02-.5*(1-k)-_hp.y}

/* ---------- pancadas na porta ---------- */
function tryDoor(){const B=P.bi>=0?BUILDS[P.bi]:null;if(!B||!B.extDoors||Math.hypot(Wo.x-P.x,Wo.z-P.z)<14)return false;
  const d=B.extDoors.find(q=>!q.open&&!q.broken&&Math.hypot(q.x-P.x,q.z-P.z)<3.6&&Math.hypot(q.x-P.x,q.z-P.z)>.9&&los(P.x,P.z,q.x-q.nx*.35,q.z-q.nz*.35));if(!d)return false;
  SC.door={d,t:0,n:0};scareDone('porta');return true}
function stepDoor(dt){const S=SC.door;if(!S)return;S.t-=dt;if(S.d.open||state!=='play'){SC.door=null;return}if(S.t>0)return;
  S.n++;S.t=S.n===1?.55:.4;bangAt(S.d.x,S.d.z);S.d.ang=.16;shake=Math.max(shake,.4);P.scare=1;if(S.n===1)thud(44,.8,0,.5);
  if(S.n>=3){SC.door=null;setTimeout(()=>{if(state==='play')think(null,pick(['...Parou. Quem bateu?','Eu não vou abrir. Não vou.']),3)},1300)}}
/* ---------- janela batendo sozinha ---------- */
function trySlam(){const B=P.bi>=0?BUILDS[P.bi]:null;if(!B||!B.wins)return false;
  const w=B.wins.find(q=>q.open&&Math.hypot(q.x-P.x,q.z-P.z)<4.5&&Math.hypot(q.x-P.x,q.z-P.z)>1&&los(P.x,P.z,q.x,q.z));if(!w)return false;
  w.open=false;if(!OCC.includes(w.occ))OCC.push(w.occ);bangAt(w.x,w.z);thud(90,.7,{x:w.x,y:1.5,z:w.z,ref:4},.2);shake=Math.max(shake,.45);P.scare=Math.max(P.scare||0,.8);
  setTimeout(()=>{if(state==='play')think(null,'...Foi o vento. Só o vento.',2.6)},1400);scareDone('janela');return true}
/* ---------- bando de morcegos ---------- */
function flock(x,y,z,inside){
  if(!SC.flock){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0x17120f}),wg=new THREE.BufferGeometry(),bg=new THREE.SphereGeometry(.022,7,6),b=[];m.side=THREE.DoubleSide;
    /* asa: ponta para a frente e duas reentrâncias atrás */
    wg.setAttribute('position',new THREE.BufferAttribute(new Float32Array([0,0,.03, .09,0,.055, .06,0,-.015, 0,0,.03, .06,0,-.015, 0,0,-.045, .09,0,.055, .17,0,.01, .11,0,-.035, .09,0,.055, .11,0,-.035, .06,0,-.015]),3));
    for(let i=0;i<9;i++){const o=new THREE.Group(),l=new THREE.Mesh(wg,m),r=new THREE.Mesh(wg,m),c=new THREE.Mesh(bg,m);c.scale.z=1.8;r.scale.x=-1;const rp=new THREE.Group();rp.add(r);o.add(l,rp,c);g.add(o);b.push({o,l,r:rp,v:new THREE.Vector3(),d:0,f:rand(0,6)})}
    g.visible=false;scene.add(g);SC.flock={g,b,t:9}}
  const F=SC.flock;F.t=0;F.g.visible=true;const cx=P.x-x,cz=P.z-z,L=Math.hypot(cx,cz)||1,up=inside?.9:2.4;
  for(const q of F.b){q.o.position.set(x+rand(-.15,.15),y+rand(-.1,.2),z+rand(-.15,.15));q.d=rand(0,.28);const sp=rand(4,6.2),a=rand(-.55,.55),ux=cx/L,uz=cz/L;
    q.v.set((ux*Math.cos(a)-uz*Math.sin(a))*sp,(P.y+P.h-y)/L*sp*.8+rand(-.2,up),(ux*Math.sin(a)+uz*Math.cos(a))*sp);q.o.rotation.y=Math.atan2(q.v.x,q.v.z);q.o.visible=true}
  const pn={x,y,z,ref:3};for(let i=0;i<14;i++)setTimeout(()=>burst('bandpass',rand(700,1300),rand(.25,.5),.05,pn,1.5),i*55);
  if(AC)for(let i=0;i<9;i++)setTimeout(()=>{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),f=rand(3600,5600);o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+.07);env(g,t,.005,.16,.08);o.connect(g);g.connect(out(pn));o.start(t);o.stop(t+.1)},rand(0,600));
  thud(60,.6,0,.25);shake=Math.max(shake,.5);P.scare=Math.max(P.scare||0,.8)}
function stepFlock(dt){const F=SC.flock;if(!F||!F.g.visible)return;F.t+=dt;if(F.t>2.6){F.g.visible=false;return}
  for(const q of F.b){if(F.t<q.d)continue;q.o.position.addScaledVector(q.v,dt);q.v.y+=dt*(P.bi>=0?.3:2.2);q.v.x+=rand(-7,7)*dt;q.v.z+=rand(-7,7)*dt;
    const c=Math.sin(F.t*42+q.f)*.95;q.l.rotation.z=c;q.r.rotation.z=-c;if(P.bi>=0&&(inB(q.o.position.x,q.o.position.z)!==P.bi||q.o.position.y>P.y+2.7))q.o.visible=false}}
/* ao abrir um móvel (interaction.js): de vez em quando tem bicho dentro */
function scareCont(c){if(c.kind==='drawer'||c.kind==='wall'||!scareOk('bando')||Math.random()>.45)return false;
  const s=Math.sin(c.yaw),k=Math.cos(c.yaw);setTimeout(()=>{if(state!=='play'||!c.open)return;flock(c.x+s*.2,c.y0+Math.min(1.1,c.K.h),c.z+k*.2,true);think(null,'Morcegos! Droga... quase enfartei.',2.6)},170);scareDone('bando');return true}
function tryBush(moving){if(P.bi>=0||!moving)return false;const b=bushes.find(q=>{const d=Math.hypot(q.x-P.x,q.z-P.z);return d>1.6&&d<3.4&&lookAng(q.x,q.z)<.9});if(!b)return false;
  flock(b.x,groundY(b.x,b.z)+.7,b.z,false);think(null,pick(['Só bichos... só bichos.','Calma. Eram só morcegos.']),2.6);scareDone('bando');return true}

function updateScares(dt,moving){
  scarePose();stepDoor(dt);stepFlock(dt);
  if(state!=='play')return;SC.cd-=dt;if(SC.cd>0)return;SC.chk-=dt;if(SC.chk>0)return;SC.chk=.25;
  /* os que dependem de olhar para o lugar certo têm preferência; os outros entram por sorteio para não dispararem sempre no mesmo ponto */
  if(scareOk('rosto')&&tryFace())return;
  const r=Math.random();
  if(r<.12){if(scareOk('vulto'))tryCross(moving)}
  else if(r<.2){if(scareOk('porta'))tryDoor()}
  else if(r<.26){if(scareOk('janela'))trySlam()}
  else if(r<.36){if(scareOk('bando'))tryBush(moving)}}
