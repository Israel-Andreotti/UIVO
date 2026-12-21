function update(dt){
  updateClock();
  time+=dt;
  /* --- player --- */
  let mx=0,mz=0;
  if(keys.KeyW||keys.ArrowUp)mz-=1;if(keys.KeyS||keys.ArrowDown)mz+=1;if(keys.KeyA||keys.ArrowLeft)mx-=1;if(keys.KeyD||keys.ArrowRight)mx+=1;
  if(P.prop>0&&Math.hypot(mx,mz)>.3){P.prop=0;tip('Parou de escorar',1.2)}
  if(P.install>0&&Math.hypot(mx,mz)>.3){P.install=0;batUIHide();tip('Parou de instalar',1.2)}
  if(P.refuel>0){if(Math.hypot(mx,mz)>.3){P.refuel=0;stopFuel();fuelUIHide();tip('Abastecimento interrompido',1.5)}else{mx=mz=0}}
  if(P.heal>0){if(Math.hypot(mx,mz)>.3){P.heal=0;tip('Curativo interrompido',1.5)}else{mx=mz=0}}
  /* no armário: encostado nas frestas para espiar; segurando S, recua para o fundo */
  if(P.closet){P.lean=lerp(P.lean||0,(keys.KeyS||keys.ArrowDown||P.holdBtn||(P.qte&&keys.Space))?1:0,Math.min(1,dt*6));P.z=P.cl.z+P.cl.dir*(.08-.32*P.lean);mx=mz=0;P.yaw=clamp(P.yaw,P.cl.yaw-.6,P.cl.yaw+.6)}else P.lean=0
  const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const moving=ml>.15;
  const wantRun=(keys.ShiftLeft||keys.ShiftRight||P.run)&&moving&&mz<.3;
  if(P.exh&&P.stam>30)P.exh=false;
  const running=wantRun&&!P.exh&&P.stam>0;
  if(running&&P.crouch){P.crouch=false;}
  P.stam=clamp(P.stam+(P.hold?-6:running?(P.can?-20:-14):(moving?11:18))*dt,0,100);
  if(P.stam<=0){P.exh=true;tip('Sem fôlego...',1.5);think('exh','Não aguento mais correr... preciso me esconder.',3)}
  const wet=inCreek(P.x,P.z)&&P.y<groundAt(P.x,P.z)+.3;P.wet=wet;
  const sp=(running?7.6:(P.crouch?1.8:(P.exh?2.5:3.4)))*(P.can||P.batCar?.82:1)*(wet?.6:1);
  const s=Math.sin(P.yaw),c=Math.cos(P.yaw);
  if(P.vault){const v=P.vault;v.t+=dt/.7;const k=Math.min(1,v.t);P.x=lerp(v.fx,v.tx,k);P.z=lerp(v.fz,v.tz,k);if(v.t>=1)P.vault=null}
  else if(P.ladder){/* na escada: frente sobe, trás desce; no topo entra na passarela, embaixo solta no chão */
    const L=TOWER.lad,wx=(mx*c+mz*s),wz=(-mx*s+mz*c),toward=wx*L.nx+wz*L.nz;P.x=L.x+.3;P.z=L.z;P.vy=0;P.onG=false;
    P.y+=clamp(toward*2.4,-2.6,2.4)*dt*(moving?1:0);P.climbB=(P.climbB||0)+Math.abs(toward)*dt*(moving?1:0);
    if(P.climbB>.32){P.climbB=0;burst('bandpass',1200,.06,.05,{x:L.x,y:P.y,z:L.z,ref:2})}
    if(P.y>=L.y1){P.y=L.y1;P.x=L.x-.8;P.ladder=false;P.onG=true}
    else if(P.y<=L.y0+.02&&toward<0){P.y=L.y0;P.x=L.x+.7;P.ladder=false;P.onG=true}}
  else if(!P.closet){
    {const L=TOWER.lad,dl=Math.hypot(P.x-L.x,P.z-L.z),wx=(mx*c+mz*s),wz=(-mx*s+mz*c),toward=wx*L.nx+wz*L.nz;
     /* agarra a escada: de baixo andando na direção dela, ou do alto saindo pela abertura */
     if(moving&&dl<.95&&Math.abs(P.z-L.z)<.45&&((P.y<L.y0+1.5&&toward>.4)||(P.y>L.y1-.3&&toward<-.4&&P.x>L.x-.9))){P.ladder=true;P.crouch=false;if(P.y>L.y1-.3)P.y=L.y1-.05}}
    CY=P.y;const pos=moveCol({x:P.x,z:P.z},(mx*c+mz*s)*sp*dt,(-mx*s+mz*c)*sp*dt,.4);CY=-99;
    if(Math.hypot(pos.x,pos.z)>MAPR-.05&&Math.random()<.01)tip('O morro é íngreme demais para subir.',2);
    P.x=pos.x;P.z=pos.z;
  }
  const inBush=P.y-groundAt(P.x,P.z)<.5&&bushes.some(b=>Math.hypot(b.x-P.x,b.z-P.z)<1.35);
  const bi=inB(P.x,P.z);if(bi!==P.bi){P.bi=bi;if(bi>0&&!P.seen[bi]){P.seen[bi]=1;say(BUILDS[bi].name,1.8);const B=BUILDS[bi];
    think('b'+bi,B===BARN?'Um celeiro velho. Cheira a feno molhado.':B===CHAPEL?'Uma capela no meio do mato. Que lugar é esse?':B===HUNT?'Cabana de caçador. Esse cara sabia o que tinha por aqui.':B===SHED?'Um galpão de ferramentas. Pode ter gasolina.':'Só ruína... mas vale olhar.',3.4)}
  if(bi===0&&!P.seen[0]){P.seen[0]=1;think('cab','Vazia. Alguém saiu daqui com pressa.',3)}}
  const wasHid=P.hidden;P.hidden=P.closet||(P.crouch&&(inBush||inCorn(P.x,P.z)));if(P.hidden&&!wasHid)onHide();
  if(P.wet)think('agua','Água gelada... e cada passo faz barulho.',2.8);
  if(inCorn(P.x,P.z))think('milho','Milharal. Se eu me agachar aqui, ele não me vê.',3);
  if(moving){P.bob+=dt*(running?13:(P.crouch?4.5:7.2));P.stepAcc+=sp*dt;if(P.stepAcc>(running?2.1:1.35)){P.stepAcc=0;
    const onWood=(bi>=0&&BUILDS[bi]!==RUIN)||P.y>groundAt(P.x,P.z)+.3;
    if(P.wet){burst('bandpass',running?1800:1300,running?.35:(P.crouch?.1:.22),.22,rand(-.2,.2));burst('lowpass',500,running?.2:.12,.15,0)}
    else if(inBush||inCorn(P.x,P.z))rustle();else if(!(onWood&&playSeg('wood',running?.9:(P.crouch?.25:.55),rand(-.1,.1),rand(.95,1.08),pick(WOOD_ON)-.04,.5)))burst('lowpass',running?900:600,running?.12:(P.crouch?.025:.06),.12,rand(-.2,.2))}}
  P.h=lerp(P.h,P.closet?(P.cl.eye||1.6):(P.crouch?1.0:1.7),Math.min(1,dt*8));
  if(P.vault){const v=P.vault,k=Math.min(1,v.t);P.y=lerp(v.y0,v.y1,k)+Math.sin(k*Math.PI)*.55;P.vy=0;P.onG=true}
  else if(P.closet){P.y=P.cl.base;P.vy=0;P.onG=true}
  else if(P.ladder){}
  else{const fl=floorAt(P.x,P.z,P.y);
    if(P.onG&&P.vy<=0&&fl>P.y-.45&&fl<=P.y+.55){P.y=fl}
    else{P.vy-=15*dt;P.y+=P.vy*dt;P.onG=false;
      for(const c of CEILS)if(P.x>c.x0&&P.x<c.x1&&P.z>c.z0&&P.z<c.z1&&P.y<c.y-1.2&&P.y+P.h+.08>c.y){P.y=c.y-P.h-.08;if(P.vy>0)P.vy=0}if(P.y<=fl){if(P.vy<-6)thud(70,.3,0,.12);P.landV=Math.min(.32,Math.max(P.landV||0,-P.vy*.035));P.y=fl;P.vy=0;P.onG=true}}
    if(P.y<fl-.6)P.y=fl}
  /* hiding prompts */
  const nearX=nearestInteract();if(nearX&&nearX.kind==='win'&&nearX.o.bar)barThought(nearX.o);
  const nxKey=nearX?nearX.kind+interText(nearX):'';
  P.nxKey=nxKey;
  if(inBush&&!P.crouch&&time-P.bushTip>25){P.bushTip=time;tip(isTouch?'Toque em AGACHAR para se esconder na moita':'Aperte C para se agachar na moita',3)}
  /* breath */
  const wantHold=(keys.Space||P.holdBtn)&&P.hidden&&P.gaspLock<=0;
  /* prender a respiração gasta o mesmo fôlego da corrida (uma barra só) */
  const wasHold=P.hold;P.hold=wantHold&&P.stam>0;if(P.hold&&!wasHold)playBuf('breath',.8,0,rand(.95,1.05));
  breathQTE(dt);itemDirector(dt);
  P.breath=P.stam;
  P.gaspLock=Math.max(0,P.gaspLock-dt);
  let gasped=false;
  if(wantHold&&P.stam<=0){gasp();P.gaspLock=2.2;gasped=true;tip('Você soltou o ar!',1.5)}
  /* battery */
  $('cellb').classList.toggle('low',P.batt<25&&P.cells>0);
  if(P.light&&P.batt<20){think('batt',P.cells?'A pilha tá acabando... tenho uma reserva.':'A pilha tá acabando... preciso achar outra. Gaveta, armário, caixa...',2.8);if(P.cells&&!P.cellTip){P.cellTip=1;tip('Lanterna fraca — aperte R para trocar a pilha',3.5)}}
  if(P.batt>40)P.cellTip=0;
  if(P.light){P.batt=Math.max(0,P.batt-dt*1.25);if(P.batt<=0){P.light=false;tip(P.cells?(isTouch?'A pilha acabou. Troque pela reserva.':'A pilha acabou. Aperte R para trocar.'):'A pilha acabou. Procure pilhas amarelas.',3)}}
  /* só comenta da árvore quando ela está perto e na frente dos olhos, não ao entrar num raio grande atrás de você */
  if(!TREEX.cleared&&!P.know.tree&&Math.hypot(P.x-TREEX.x,P.z-TREEX.z)<8&&(-Math.sin(P.yaw)*(TREEX.x-P.x)-Math.cos(P.yaw)*(TREEX.z-P.z))/Math.hypot(P.x-TREEX.x,P.z-TREEX.z)>.82&&los(P.x,P.z,TREEX.x,TREEX.z)){P.know.tree=true;talk('tree1',['Uma árvore caída fechando a estrada.','Sem um machado o carro não passa daqui.']);setObj()}
  P.idleT=(P.idleT||0)+dt;if(P.idleT>70&&P.know.fuel&&P.fuel<FUELNEED&&!P.can){P.idleT=0;const left=[BARN,CHAPEL,HUNT,SHED,RUIN].filter(b=>!P.seen[BUILDS.indexOf(b)]).map(b=>b.name.toLowerCase());
    think(null,left.length?'Ainda não olhei: '+left.slice(0,3).join(', ')+'. A gasolina tem que estar em algum lugar.':'Preciso procurar com calma... olhar em cima, nos cantos.',4.2)}
  updateRocks(dt);updateBoxes(dt,running);
  if(sealed(P.bi>=0?BUILDS[P.bi]:null))think('sealed','Porta e janelas fechadas. Aqui dentro ele não me vê.',3.2);
  /* items: press E */
  fpGun.visible=P.gun&&!P.closet&&(P.sel||'gun')==='gun';
  /* gasolina e bateria do carro não aparecem na mão: quem diz que você está carregando é o ícone na barra e o cartão de missão */
  let ringOn=false;
  if(P.heal>0){P.heal+=dt;ringOn=true;ringUI(Math.min(1,P.heal/1.8),'Fazendo o curativo');
    if(P.heal>=1.8){P.heal=0;P.meds--;P.hp=Math.min(100,P.hp+100/3);redA=0;say('+1 coração',1.2);burst('highpass',1500,.2,.3,0);think(P.hp>=100?'healfull':null,P.hp>=100?'Bem melhor.':'Ainda dói... mas dá pra andar.',2.4);setObj()}}
  
  const RFT=P.canP?1.2+(P.canP.amt||30)/35*2.2:2.8;
  /* para de despejar quando o tanque enche: fEnd é a fração do recipiente que cabe no tanque (o resto fica nele) */
  const fAmt=P.canP?P.canP.amt:30,fEnd=clamp((FUELNEED-P.fuel)/fAmt,.05,1);
  if(P.refuel>0&&!holdingE()){P.refuel=0;stopFuel();fuelUIHide();tip('Segure E para abastecer',1.6)}
  if(P.refuel>0){P.refuel+=dt;ringOn=true;ringUI(Math.min(1,P.refuel/(RFT*fEnd)),'Abastecendo',true);P.nSpike=Math.max(P.nSpike||0,.55);
    Wo.gurT=(Wo.gurT||0)-dt;if(!fuelSrc&&Wo.gurT<=0){Wo.gurT=.32;burst('bandpass',rand(280,520),.12,.3,{x:CARX,y:.8,z:ROADZ,ref:3},3)}
    if(!Wo.heardFuel&&P.refuel>.8&&Wo.state!=='chase'&&Wo.state!=='flee'&&Wo.state!=='dead'&&Math.hypot(Wo.x-CARX,Wo.z-ROADZ)<22){Wo.heardFuel=true;Wo.state='investigate';Wo.target={x:CARX,z:ROADZ+2.5};Wo.search=0}
    fuelUI(Math.min(1,P.refuel/RFT));
    if(P.refuel>=RFT*fEnd){const amt=Math.round(fAmt*fEnd);P.refuel=0;stopFuel();P.can=false;P.canP=null;P.fuel=Math.min(FUELNEED,P.fuel+amt);P.pours=(P.pours||0)+1;P.lastAmt=amt;fuelUI(fEnd,true);fuelUIHide(1600);thud(110,.4,{x:CARX,y:.8,z:ROADZ,ref:3},.1);
      say(P.fuel>=FUELNEED?'Tanque cheio':P.batIn?'Tanque '+P.fuel+'%':'+ gasolina no tanque',1.6);think(null,P.fuel>=FUELNEED?(fEnd<1?'Tanque cheio. Sobrou um pouco, mas não precisa mais.':'Cheio! Hora de ir embora daqui.'):P.fuel>=70?'Falta pouco...':P.fuel>=40?'Uns quarenta, cinquenta por cento. Preciso de mais.':'Isso mal molhou o tanque. Preciso de mais.',3);
      tip(P.fuel>=FUELNEED?(isTouch?'Toque em FUGIR perto do carro.':'Aperte E perto do carro para fugir.'):'Ainda falta gasolina.',3);setObj()}}
  if(P.prop>0&&!holdingE()){P.prop=0;tip('Segure E para escorar',1.6)}
  if(P.prop>0){const d=P.propD;P.prop+=dt;P.nSpike=Math.max(P.nSpike||0,.6);ringOn=true;ringUI(Math.min(1,P.prop/3.5),'Escorando a porta',true);
    Wo.propT=(Wo.propT||0)-dt;if(Wo.propT<=0){Wo.propT=.55;thud(rand(110,160),.22,{x:d.x,y:1,z:d.z,ref:3},.05)}
    if(Math.hypot(P.x-d.x,P.z-d.z)>2.6){P.prop=0}
    else if(P.prop>=3.5){P.prop=0;d.broken=false;d.hp=2;d.open=true;toggleDoor(d);say('Porta escorada',1.6);think(null,'Escorei como deu. Não vai segurar ele por muito tempo.',3)}}
  if(P.install>0&&!holdingE()){P.install=0;batUIHide();tip('Segure E para instalar',1.6)}
  if(P.install>0){P.install+=dt;batUI(Math.min(1,P.install/3));ringOn=true;ringUI(Math.min(1,P.install/3),'Instalando a bateria',true);
    Wo.insT=(Wo.insT||0)-dt;if(Wo.insT<=0){Wo.insT=.45;burst('bandpass',rand(1800,3200),.18,.05,{x:CARX+1.6,y:.8,z:ROADZ,ref:3})}
    if(P.install>=3){P.install=0;P.batCar=false;P.batP=null;P.batIn=true;batUI(1,true);batUIHide(1800);thud(120,.4,{x:CARX,y:.8,z:ROADZ,ref:3},.1);say('Bateria instalada',1.6);think(null,'Pronto, o painel acendeu.',2.6);setObj()}}
  if(P.chop>0&&!holdingE()){P.chop=0;tip('Segure E para cortar',1.6)}
  if(P.chop>0){P.chop+=dt;P.nSpike=Math.max(P.nSpike||0,.9);ringOn=true;ringUI(Math.min(1,P.chop/6),'Cortando a árvore',true);
    Wo.chT=(Wo.chT||0)-dt;if(Wo.chT<=0){Wo.chT=.55;const pp={x:TREEX.x,y:.8,z:TREEX.z,ref:5};thud(150,.6,pp,.08);burst('highpass',1400,.4,.06,pp)}
    if(Wo.state!=='chase'&&Wo.state!=='flee'&&Wo.state!=='dead'&&Math.hypot(Wo.x-TREEX.x,Wo.z-TREEX.z)<38&&!Wo.heardChop){Wo.heardChop=true;Wo.state='investigate';Wo.target={x:TREEX.x+rand(-2,2),z:TREEX.z+3};Wo.search=0;Wo.clue=time}
    if(Math.hypot(P.x-TREEX.x,P.z-TREEX.z)>3.6){P.chop=0;tip('Você se afastou.',1.5)}
    if(P.chop>=6){P.chop=0;TREEX.cleared=true;Wo.heardChop=false;for(const o of TREEX.solids){const i=SOLIDS.indexOf(o);if(i>=0)SOLIDS.splice(i,1)}
      TREEX.g.rotation.y=1.45;TREEX.g.position.x+=1;TREEX.g.position.z+=4.5;thud(60,.8,{x:TREEX.x,y:1,z:TREEX.z,ref:6},.4);say('Estrada livre',1.6);think(null,'Abri caminho. Agora dá pra passar de carro.',3);setObj()}}
  if(!ringOn){if(ringK>=1&&!(P.ringHoldT>0))P.ringHoldT=.4;if(P.ringHoldT>0){P.ringHoldT-=dt;if(P.ringHoldT<=0){P.ringHoldT=0;ringHide()}}else ringHide()}
  P.recoil=Math.max(0,P.recoil-dt*5);
  fpGun.position.set(.2+Math.sin(P.bob*.5)*(moving?.012:0),-.22+Math.abs(Math.cos(P.bob*.5))*(moving?.01:0)-(running?.05:0),-.32+P.recoil*.12);
  fpGun.rotation.x=P.recoil*.35+(running?-.25:0);
/* pickups */
  for(const p of pickups){if(p.taken)continue;
    if(!p.cont&&p.type==='bullet'){p.g.rotation.y+=dt*1.5;p.g.position.y=p.fy+.6+Math.sin(time*2+p.x)*.08}
  }

  /* --- werewolf AI --- */
  if(Wo.state==='investigate'&&Wo._ps!=='investigate')Wo.rush=true;if(Wo.state!=='investigate')Wo.rush=false;if(Wo.state!=='wander')Wo.dashT=0;if(Wo.state!=='hunt')Wo.hunt=null;Wo._ps=Wo.state;
  if(state==='play')Wo.relief=Math.max(0,(Wo.relief||0)-dt);
  if(!NOWOLF&&Wo.away>0&&state==='play'){Wo.away-=dt;W.root.visible=false;Wo.x=400;Wo.z=400;Wo.path=null;
    if(!Wo.awayHalf&&Wo.away<30){Wo.awayHalf=true;const a=rand(0,6.28);howl(.14,{x:P.x+Math.cos(a)*70,y:3,z:P.z+Math.sin(a)*70,ref:25});reactHowl(.2,false);think('farhowl'+(P.deaths||0),'Que uivo foi esse...? Parecia longe.',3)}
    if(Wo.away<=0)wolfArrive()}
  if(NOWOLF){W.root.visible=false;Object.assign(Wo,{x:400,z:400,y:0,state:'wander',grace:99,target:{x:400,z:400},path:null});}
  const dx=P.x-Wo.x,dz=P.z-Wo.z,d=Math.hypot(dx,dz);
  let sniffing=false;
  Wo.grace=Math.max(0,Wo.grace-dt);
  if(state==='play'&&!NOWOLF&&!(Wo.away>0)&&Wo.state!=='dead'&&Wo.state!=='chase'&&!Wo.huntCue){howlT-=dt;if(howlT<=0){howlT=rand(isLate()?45:70,isLate()?80:130);
    const dd=Math.hypot(Wo.x-P.x,Wo.z-P.z);howl(clamp(.15+(1-dd/60)*.4,.12,.55),WP(6,1));reactHowl(clamp(1-dd/50,0,1))}}
  if(Wo.huntCue&&Wo.grace<=0&&state==='play'&&Wo.state!=='dead'){Wo.huntCue=false;{const a=Math.atan2(Wo.z-P.z,Wo.x-P.x),hp={x:P.x+Math.cos(a)*14,y:3,z:P.z+Math.sin(a)*14,ref:30};howl(.6,hp);setTimeout(()=>howl(.2,{...hp,x:P.x-Math.cos(a)*30,z:P.z-Math.sin(a)*30}),900);reactHowl(.6,false)}shake=Math.max(shake,.2);say('Um uivo corta a floresta',2);think('hunt'+(P.deaths||0),'Esse uivo... ele começou a caçar.',3)}Wo.atkCd=Math.max(0,(Wo.atkCd||0)-dt);
  if(Wo.state!=='chase'&&time-P.lastHit>8)P.hp=Math.min(100,P.hp+dt*3);
  let spd=0,tx=Wo.target.x,tz=Wo.target.z;
  /* VELOCIDADES DELE (m/s). Para comparar, você: agachado 1,8 · andando 3,4 · correndo 7,6.
     ronda 3,3 · indo embora 3,6 · voltando para a sua região 4 · investigando 4,3 · correndo até um barulho 5,8 · perseguindo 5,1 (+ aggro) */
  const aggro=P.bullets*.22+Math.min(.9,(P.deaths||0)*.25)+(isLate()?.6:0);
  if(scareWolf(dt)){/* cena de susto no controle dele: ver scares.js */}
  else if(Wo.state==='dead'){
    Wo.dieT+=dt;const k=Math.min(1,Wo.dieT/1.1);W.root.rotation.x=-k*Math.PI/2*.95;W.eyeL.intensity=.7*(1-k);
    if(Wo.dieT>1.2)W.eyes.forEach(e=>e.visible=false);
    if(Wo.dieT>3&&state==='play'){state='win';if(document.pointerLockElement)document.exitPointerLock();
      showMenu('A fera caiu','Às '+clockStr()+', a última bala de prata o derrubou. Você sobreviveu à noite.','Jogar de novo')}
  }else{
    if(Wo.state==='watch'&&P.light){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),ang=Math.acos(clamp((fx*(Wo.x-P.x)+fz*(Wo.z-P.z))/(d||1),-1,1));
      if(ang<.3&&d<28&&los(P.x,P.z,Wo.x,Wo.z)){Wo.state='flee';Wo.flee=2.2;Wo.grace=3.5;whoosh();think('vanish','Tinha alguma coisa ali... me olhando.',3)}}
    /* mais difícil de se esgueirar: enxerga mais longe no escuro, agachado só ajuda um pouco, e de perto ele sente o cheiro */
    let seeR=(P.light?32:15)+(running?6:0);
    if(P.crouch&&!P.hidden)seeR*=.82;
    /* já te perseguindo ele está com os olhos cravados em você: enxerga bem mais longe */
    if(Wo.state==='chase')seeR=Math.max(seeR*1.6,26);
    if(P.hidden)seeR=P.light?10:(moving&&d<2.5?2.5:0);
    const pB0=P.bi>=0?BUILDS[P.bi]:null,smell=!P.hidden&&!P.closet&&!(sealed(pB0)&&inB(Wo.x,Wo.z)!==P.bi)&&d<(P.crouch?2.4:4);
    /* ele só enxerga para onde os olhos apontam: o corpo mais o giro da cabeça. Fora do cone ele não te vê,
       a não ser que a lanterna esteja apontada para a cara dele (o clarão chama atenção de lado) */
    const eyeYaw=Wo.dir+W.head.rotation.y,eyeCos=(Math.sin(eyeYaw)*dx+Math.cos(eyeYaw)*dz)/(d||1);
    const lightAtHim=P.light&&(-Math.sin(P.yaw)*-dx+-Math.cos(P.yaw)*-dz)/(d||1)>.93;
    const inView=d<1.6||eyeCos>(Wo.state==='chase'?-.3:.45)||(lightAtHim&&eyeCos>-.35);
    const canSee=Wo.grace<=0&&((d<seeR&&inView&&los(Wo.x,Wo.z,P.x,P.z))||smell);
    const pB=P.bi>=0?BUILDS[P.bi]:null,inSealed=sealed(pB)&&inB(Wo.x,Wo.z)!==P.bi;
    const hearR=(P.closet?0:inSealed?(moving&&running?5:0):moving?(P.wet?(running?32:(P.crouch?10:17)):(running?28:(P.crouch?4:10))):0)*(isLate()?1.3:1);P.noiseNow=Math.min(1,hearR/32);
    if(gasped&&d<(inSealed?4:12)&&Wo.state!=='flee'&&Wo.state!=='chase'&&!huntOnPlayer()){Wo.state='investigate';Wo.target={x:P.x,z:P.z};Wo.search=0;Wo.clue=time}
    if(Wo.state==='flee'){
      Wo.flee-=dt;spd=7.5;tx=Wo.x-dx;tz=Wo.z-dz;
      if(Wo.flee<=0&&Wo.scared){/* depois de um susto ele some de verdade */Wo.scared=false;Wo.state='wander';Wo.leaveT=25;Wo.relief=rand(25,40);Wo.clue=-99;Wo.target=randPoint(true)}
      else if(Wo.flee<=0){Wo.state='investigate';Wo.target={x:P.x+rand(-8,8),z:P.z+rand(-8,8)}}
    }else{
      if(canSee){
        if(Wo.state!=='chase'){Wo.state='chase';
          if(time-Wo.lastChase>14){Wo.pause=1.1;roar(1,WP(5,1));if(time-(SC.seen||-99)>60){SC.seen=time;sting(.7)}say('Ele te viu',1.8);think('chase1','Ele me viu... corre, corre!',2.4)}
          Wo.lastChase=time}
        Wo.lastSeen=time;Wo.lastPos={x:P.x,z:P.z};Wo.clue=time;
      }else if(Wo.state==='chase'&&!P.hidden&&!P.closet&&(d<hearR*1.3||d<7)){
        /* sem te ver, mas ouvindo seus passos ou muito perto: continua no seu rastro e não esquece */
        Wo.lastSeen=Math.max(Wo.lastSeen,time-1.2);Wo.lastPos={x:P.x,z:P.z};
      }else if(Wo.state!=='chase'&&d<hearR&&Wo.grace<=0){if(Wo.state!=='investigate'||time-(P.heardT||-9)>6){P.heardT=time;if(d>12)playBuf('bark',.35,WP(3,1),rand(.95,1.05))}Wo.state='investigate';Wo.target={x:P.x,z:P.z};Wo.clue=time}
      if(Wo.state==='chase'){
        const lost=time-Wo.lastSeen;
        /* nos primeiros segundos sem te ver ele ainda vai no seu cheiro, direto em você; depois corre para onde você estava indo */
        if(lost<3.2&&!P.hidden){tx=P.x;tz=P.z;Wo.lastPos={x:P.x,z:P.z};const pv=Wo.pPrev||{x:P.x,z:P.z};Wo.lastV={x:Wo.lastV?Wo.lastV.x*.85+(P.x-pv.x)/Math.max(dt,.001)*.15:0,z:Wo.lastV?Wo.lastV.z*.85+(P.z-pv.z)/Math.max(dt,.001)*.15:0};Wo.pPrev={x:P.x,z:P.z}}
        else{Wo.pPrev=null;const v=Wo.lastV||{x:0,z:0},k=Math.min(2.5,lost-3.2);tx=Wo.lastPos.x+v.x*k;tz=Wo.lastPos.z+v.z*k}
        spd=5.1+aggro*.7;
        if(lost>9||d>60||(P.hidden&&lost>3)){Wo.relief=rand(35,55);Wo.state='investigate';Wo.target={...Wo.lastPos};Wo.search=0;growl3(.35);say('Ele te perdeu de vista',1.6)}
        if(d<1.6&&Math.abs(P.y-(Wo.y||0))<1.3&&state==='play'&&!P.hidden&&Wo.atkCd<=0&&!OCC.some(w=>segBox(Wo.x,Wo.z,P.x,P.z,w))){hurt(34);if(state!=='play')return}
      }else if(Wo.state==='investigate'){
        if(Wo.siege){if(P.bi!==BUILDS.indexOf(Wo.siege)||inB(Wo.x,Wo.z)===P.bi)Wo.siege=null;else{Wo.target={x:Wo.siege.x,z:Wo.siege.z};Wo.sniffSum=0;Wo.bored=0;Wo.search=0}}
        spd=4.3+aggro*.55;
        /* ouviu algo: vai correndo até perto do barulho e só então diminui para farejar */
        if(Wo.rush){if(Math.hypot(tx-Wo.x,tz-Wo.z)>5)spd=5.8+aggro*.5;else Wo.rush=false}
        const smax=Wo.circle?5:2.6;
        if(Math.hypot(tx-Wo.x,tz-Wo.z)<(Wo.circle?1.2:2)){spd=0;Wo.search+=dt;
          if(Wo.circle){Wo.scrT=(Wo.scrT||0)-dt;if(Wo.scrT<=0){Wo.scrT=rand(.9,1.4);scratch(WP(3,1));if(P.bi===BUILDS.indexOf(Wo.circle))think('scratch','Ele tá arranhando a parede... do lado de fora.',3)}}
          if(Wo.search>smax){Wo.search=0;const pb=P.bi>=0?BUILDS[P.bi]:null;
            if(pb&&pb.dr&&inB(Wo.x,Wo.z)<0&&inB(Wo.target.x,Wo.target.z)===P.bi&&time-(Wo.clue||-99)<12&&Math.random()<.6){Wo.state='lurk';Wo.lurkT=rand(7,11);Wo.lurkB=pb;Wo.target={x:pb.door.x+rand(-.6,.6),z:pb.fz+pb.out*2.6};Wo.circle=null;
              if(P.hidden||!pb.dr.open)think('lurk','Ele parou lá fora... tá esperando eu sair.',3.2)}
            /* pista recente: vai conferir os esconderijos por perto, um por um */
            else if(time-(Wo.clue||-99)<25&&(!Wo.circle||Math.random()<.4)&&huntStart(Wo.circle?Wo.circle.x:Wo.target.x,Wo.circle?Wo.circle.z:Wo.target.z)){}
            else{Wo.state='wander';Wo.circle=null;Wo.leaveT=P.hidden?14:6;Wo.target=randPoint(P.hidden)}}}
      }else if(Wo.state==='hunt'){const h=huntStep(dt,aggro);spd=h.spd;tx=h.tx;tz=h.tz
      }else if(Wo.state==='lurk'){
        const arr=Math.hypot(tx-Wo.x,tz-Wo.z)<1.1;spd=arr?0:4;Wo.lurkT-=dt;
        if(arr){Wo.path=null;tx=Wo.lurkB.door.x;tz=Wo.lurkB.fz;Wo.lgT=(Wo.lgT||0)-dt;if(Wo.lgT<=0){Wo.lgT=rand(3,5);sniff(.5,WP(2,1.2))}}
        if(Wo.lurkT<=0||P.bi!==BUILDS.indexOf(Wo.lurkB)){
          /* casa trancada não é esconderijo eterno: cansado de esperar, ele tenta arrombar */
          if(Wo.lurkT<=0&&P.bi===BUILDS.indexOf(Wo.lurkB)&&sealed(Wo.lurkB)&&time-(Wo.lastSeen||-99)<40&&Math.random()<.35+(P.deaths||0)*.1+(isLate()?.35:0)){Wo.state='investigate';Wo.siege=Wo.lurkB;Wo.target={x:Wo.lurkB.x,z:Wo.lurkB.z};Wo.search=0;Wo.rush=false;Wo.path=null;
            roar(.8,WP(4,1));think('siege','Ele não vai embora... tá forçando a entrada!',3)}
          /* cansou de esperar do lado de fora: entra para procurar */
          else if(Wo.lurkT<=0&&!sealed(Wo.lurkB)&&Math.random()<.5&&huntStart(Wo.lurkB.x,Wo.lurkB.z)){}
          else{Wo.state='wander';Wo.target=randPoint(true);Wo.leaveT=8}}
      }else if(Wo.state==='watch'){
        spd=0;Wo.path=null;tx=P.x;tz=P.z;Wo.watchT-=dt;
        if(Wo.watchT<=0||d<9){Wo.state=d<9?'investigate':'wander';Wo.target=d<9?{x:P.x,z:P.z}:randPoint(true);Wo.leaveT=6;Wo.search=0}
      }else{
        spd=(Wo.leaveT>0?3.6:3.3)+aggro*.44;
        /* de vez em quando dispara numa corrida curta para outro ponto */
        Wo.dashCd=(Wo.dashCd===undefined?rand(10,20):Wo.dashCd)-dt;
        if(Wo.dashCd<=0&&!(Wo.dashT>0)&&!Wo.leash){Wo.dashCd=rand(14,30);Wo.dashT=rand(2,3.5);Wo.target=randPoint(false);Wo.path=null}
        if(Wo.dashT>0){Wo.dashT-=dt;spd=6}
        /* coleira: longe demais -> vai para a região do jogador; perto -> ronda em volta dele */
        const L=leashLen();Wo.leashT=(Wo.leashT||0)-dt;
        if(d>L&&Wo.leashT<=0&&!(Wo.dashT>0)){Wo.leashT=rand(6,10);Wo.leash=true;Wo.target=leashPoint(L);Wo.path=null}
        if(Wo.leash&&d>L)spd=Math.max(spd,4+aggro*.5);
        if(Math.hypot(tx-Wo.x,tz-Wo.z)<2){if(Wo.leash&&d<L*1.3){Wo.target=leashPoint(L);if(d<30&&Math.random()<.5)sniff(.4,WP(2,1.3))}else{Wo.leash=false;Wo.target=randPoint()}}
        Wo.watchCd=(Wo.watchCd===undefined?20:Wo.watchCd)-dt;Wo.circleCd=(Wo.circleCd===undefined?15:Wo.circleCd)-dt;
        const pb=P.bi>=0?BUILDS[P.bi]:null;
        if(pb&&pb.dr&&!sealed(pb)&&Wo.circleCd<=0&&Wo.circled!==Wo.clue&&time-(Wo.clue||-99)<25&&Math.hypot(Wo.x-pb.x,Wo.z-pb.z)<24){Wo.circleCd=rand(30,45);Wo.circled=Wo.clue;Wo.circle=pb;Wo.state='investigate';Wo.search=0;
          const sd=Math.random();Wo.target=sd<.33?{x:pb.lx-.9,z:pb.z+rand(-pb.d/3,pb.d/3)}:sd<.66?{x:pb.rx+.9,z:pb.z+rand(-pb.d/3,pb.d/3)}:{x:pb.x+rand(-pb.w/3,pb.w/3),z:pb.bz-pb.out*.9}}
        else if(Wo.watchCd<=0&&d>11&&d<24&&!P.closet&&!P.hidden&&inView&&los(Wo.x,Wo.z,P.x,P.z)){Wo.watchCd=rand(35,60);Wo.state='watch';Wo.watchT=rand(4,6);Wo.path=null}
      }
    }
    /* boredom: no new clue for a while near the player -> go far away */
    if(Wo.state!=='chase'&&Wo.state!=='flee'&&Wo.state!=='dead'&&Wo.state!=='hunt'&&!Wo.siege){
      if(d<20&&time-(Wo.clue||-99)>12)Wo.bored=(Wo.bored||0)+dt;else if(d>=26)Wo.bored=Math.max(0,(Wo.bored||0)-dt*2);
      if(Wo.bored>(P.hidden?14:22)){Wo.bored=0;Wo.relief=rand(30,45);Wo.state='wander';Wo.circle=null;Wo.path=null;Wo.search=0;Wo.leaveT=30;Wo.circleCd=45;Wo.watchCd=Math.max(Wo.watchCd||0,30);Wo.target=randPoint(true);
        if(P.hidden)think('bored','Ele desistiu... tá indo embora.',2.6)}
    }else Wo.bored=0;
    /* sniffing out a hidden player */
    sniffing=P.hidden&&(Wo.state==='investigate'||Wo.state==='chase')&&d<5.5&&inB(Wo.x,Wo.z)===P.bi;
    if(sniffing)P.sus+=dt*(P.hold?.05:.45)*(1.5-d/5.5)*(P.light?2.5:1);
    /* farejada tem limite: depois de ~5 s sem achar ninguém ele desiste e vai embora */
    if(sniffing)Wo.sniffSum=(Wo.sniffSum||0)+dt;else if(Wo.state!=='investigate')Wo.sniffSum=0;
    if(Wo.state==='hunt'&&huntSense(dt,moving,gasped))sniffing=true;
    else if(Wo.sniffSum>5&&Wo.state==='investigate'&&time-(Wo.clue||-99)<25&&huntStart(Wo.target.x,Wo.target.z)){}
    else if(Wo.sniffSum>5&&Wo.state!=='chase'){Wo.sniffSum=0;Wo.state='wander';Wo.circle=null;Wo.path=null;Wo.search=0;Wo.leaveT=25;Wo.bored=0;Wo.watchCd=Math.max(Wo.watchCd||0,25);Wo.grace=4;Wo.target=randPoint(true);P.sus=Math.max(0,P.sus-.5);think('bored','Ele desistiu... tá indo embora.',2.6)}
    else P.sus=Math.max(0,P.sus-dt*(Wo.state==='wander'?.9:.35));
    Wo.leaveT=Math.max(0,(Wo.leaveT||0)-dt);
    if(gasped&&sniffing&&Wo.state!=='hunt')P.sus+=.5;
    Wo.sniffT-=dt;
    if((sniffing||((Wo.state==='investigate'||Wo.state==='hunt')&&Wo.speed<1))&&d<14&&Wo.sniffT<=0){Wo.sniffT=rand(.8,1.4);sniff(.55,WP(2,1.3))}
    if(P.sus>=1){P.sus=0;
      if(P.closet){const c=P.cl;P.closet=false;P.x=c.x;P.z=c.z+c.dir*1.05;P.h=1.7;bang();hurt(40);if(state!=='play')return}
      P.crouch=false;
      Wo.state='chase';Wo.lastSeen=time;Wo.lastPos={x:P.x,z:P.z};Wo.pause=.6;Wo.lastChase=time;
      roar(1,WP(4,1));say('Ele te achou',1.6)}
    if(Wo.pause>0){Wo.pause-=dt;spd=0;tx=P.x;tz=P.z}
    /* jogador no mirante: o lobisomem vai até o pé da escada e sobe degrau por degrau */
    let towerDirect=false;
    {const L=TOWER.lad,E=TOWER.E,onT=P.y>TOWER.top-.6&&Math.abs(P.x-TOWER.x)<E&&Math.abs(P.z-TOWER.z)<E;
     if(onT&&(Wo.state==='chase'||Wo.state==='investigate')&&(Wo.y||0)<TOWER.top-.4&&!Wo.climb){tx=L.x+.7;tz=L.z;
       if(Math.hypot(Wo.x-tx,Wo.z-tz)<.8){Wo.climb=true;Wo.path=null;roar(.6,WP(4,1));think('wclimb','Ele tá subindo a escada!',2.4)}}
     if(Wo.climb){towerDirect=true;spd=0;tx=TOWER.x;tz=TOWER.z}}
    /* move */
    let nt;
    Wo.repT=(Wo.repT||0)-dt;
    if(!towerDirect&&spd>0&&(!Wo.path||!Wo.pg||Math.hypot(tx-Wo.pg.x,tz-Wo.pg.z)>1.2||Wo.repT<=0)){Wo.repT=.9;Wo.path=findPath(Wo.x,Wo.z,tx,tz);Wo.pg={x:tx,z:tz};Wo.pi=0}
    if(!towerDirect&&Wo.path&&Wo.path.length){while(Wo.pi<Wo.path.length-1&&Math.hypot(Wo.path[Wo.pi].x-Wo.x,Wo.path[Wo.pi].z-Wo.z)<.5)Wo.pi++;nt={...Wo.path[Wo.pi]}}else nt={x:tx,z:tz};
    if(!(Wo.state==='hunt'&&Wo.hunt&&Wo.hunt.ph!=='go'))for(const dr of DOORS)if(!dr.open&&Math.hypot(dr.x-Wo.x,dr.z-Wo.z)<1.7&&Math.hypot(dr.x-nt.x,dr.z-nt.z)<2.6){nt.dr=dr;break}
    let ddx=nt.x-Wo.x,ddz=nt.z-Wo.z;const dl=Math.hypot(ddx,ddz)||1;ddx/=dl;ddz/=dl;
    if(Wo.sideT>0){Wo.sideT-=dt;const a=Wo.side*1.25,cs=Math.cos(a),sn=Math.sin(a);[ddx,ddz]=[ddx*cs-ddz*sn,ddx*sn+ddz*cs]}
    const desired=Math.atan2(ddx,ddz);
    let da=desired-Wo.dir;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;Wo.dir+=da*Math.min(1,dt*8);
    if(nt.dr&&!nt.dr.open){
      spd=0;Wo.speed=0;Wo.scr=(Wo.scr||0)+dt;
      if(Wo.scr<3.5){Wo.scrT=(Wo.scrT||0)-dt;if(Wo.scrT<=0){Wo.scrT=.42;scratch({x:nt.dr.x,y:1.2,z:nt.dr.z,ref:4});nt.dr.ang=.05}if(Math.hypot(P.x-nt.dr.x,P.z-nt.dr.z)<10)think('doorscr','Ele tá arranhando a porta...',2.4)}
      else Wo.bashT=(Wo.bashT||0)-dt;
      if(Wo.scr>=3.5&&Wo.bashT<=0){Wo.bashT=1.35;const dr=nt.dr;dr.hp--;if(dr.hp===2&&Math.hypot(P.x-dr.x,P.z-dr.z)<14)think('dooraguenta','A porta não vai aguentar muito... preciso sair por outro lado.',3);bangAt(dr.x,dr.z);dr.ang=.18;
        if(Math.hypot(P.x-dr.x,P.z-dr.z)<14)shake=Math.max(shake,.35);
        if(dr.hp<=0){dr.broken=true;dr.open=true;setBlock(dr.box,false);for(const o of dr.obox)setLeaf(o,false);burst('highpass',900,1,.6,{x:dr.x,y:1,z:dr.z,ref:5});
          if(Math.hypot(P.x-dr.x,P.z-dr.z)<20)say('Ele arrombou a porta',1.6)}}
    }
    else Wo.scr=0;
    Wo.speed=lerp(Wo.speed,spd,Math.min(1,dt*4));
    const np=moveCol({x:Wo.x,z:Wo.z},Math.sin(Wo.dir)*Wo.speed*dt,Math.cos(Wo.dir)*Wo.speed*dt,.45,{x:Math.sin(Wo.dir)*.55,z:Math.cos(Wo.dir)*.55});
    const moved=Math.hypot(np.x-Wo.x,np.z-Wo.z);
    Wo.aspd=lerp(Wo.aspd||0,moved/Math.max(dt,1e-3),Math.min(1,dt*10));Wo.moved=moved;
    if(Wo.speed>1&&moved<Wo.speed*dt*.35){Wo.stuck+=dt;if(Wo.stuck>.25){Wo.stuck=0;Wo.repT=0;if(Wo.stuckN=(Wo.stuckN||0)+1,Wo.stuckN>2){Wo.sideT=.6;Wo.side=Math.random()<.5?-1:1;Wo.stuckN=0}}}else{Wo.stuck=0;if(moved>Wo.speed*dt*.7)Wo.stuckN=0}
    Wo.x=np.x;Wo.z=np.z;
    if(Wo.climb){const L=TOWER.lad;Wo.x=L.x+.4;Wo.z=L.z;Wo.dir=-Math.PI/2;Wo.y=(Wo.y||L.y0)+2.1*dt;Wo.vy=0;
      if(Wo.y>=L.y1){Wo.y=L.y1;Wo.x=L.x-1;Wo.climb=false;Wo.onG=true}}
    else {if(Wo.y===undefined)Wo.y=groundAt(Wo.x,Wo.z);const fl=floorAt(Wo.x,Wo.z,Wo.y);
     if((Wo.vy||0)<=0&&fl>Wo.y-.45&&fl<=Wo.y+.55&&Wo.onG!==false)Wo.y=fl;
     else{Wo.vy=(Wo.vy||0)-15*dt;Wo.y+=Wo.vy*dt;Wo.onG=false;if(Wo.y<=fl){Wo.y=fl;Wo.vy=0;Wo.onG=true}}
     if(Wo.y<fl-.6)Wo.y=fl;
     if(Wo.state==='chase'&&P.y-Wo.y>1.2&&P.y-Wo.y<2.6&&d<4.5&&Wo.onG!==false&&!Wo.climb){Wo.leapT=(Wo.leapT||0)+dt;
       if(Wo.leapT>2.3){Wo.leapT=0;Wo.vy=Math.sqrt(2*15*(P.y-Wo.y+.9));Wo.onG=false;roar(1,WP(4,1));say('Ele saltou',1.2)}}
     else Wo.leapT=0}
    /* steps */
    Wo.stepAcc+=Wo.moved||0;
    if(Wo.stepAcc>(Wo.speed>4.4?2.2:1.5)){Wo.stepAcc=0;
      if(d<42){const pn=WP(3,1.15),run=Wo.speed>4.4;if(!playSeg('wstep',run?1.3:.9,pn,rand(.85,1)*(run?1.05:.9),pick(WSTEP_ON)-.03,.45)){thud(run?80:62,run?1:.75,pn,.16);burst('lowpass',380,.55,.11,pn);burst('highpass',2400,run?.28:.16,.07,pn)}}}
    /* panting while hunting, twigs while roaming */
    Wo.breathT=(Wo.breathT||0)-dt;
    if(!(SFX.growl&&Wo.gOn)&&(Wo.state==='chase'||(Wo.state==='investigate'&&Wo.speed>1))&&d<30&&Wo.breathT<=0){Wo.breathT=Wo.state==='chase'?.45:.95;
      const pn=WP(2.5,1.2);burst('bandpass',520,.5,.2,pn,1.6);setTimeout(()=>burst('bandpass',700,.3,.15,pn,1.6),210)}
    if(Wo.speed>.5&&d<32&&Math.random()<dt*(Wo.state==='wander'?.45:.25))burst('highpass',1500,.8,.1,WP(4,1));
  }
  /* howls */
  /* animate wolf */
  if(Wo.state!=='dead'){
    W.root.position.set(Wo.x,Wo.y,Wo.z);W.root.rotation.y=Wo.dir;
    const as=Wo.aspd||0,run=as>4.4;Wo.phase+=dt*as*(run?1.5:2.1);
    const sw=Math.sin(Wo.phase),amp=Math.min(1,as/3);
    W.legs[0].rotation.x=sw*.8*amp;W.legs[1].rotation.x=-sw*.8*amp;
    wolfPosture(dt,run,sw,amp);
    W.body.position.y=1.45+Math.abs(sw)*.12*amp-(run?.2:0)-(W.drop||0);
    W.jaw.rotation.x=(Wo.state==='chase'||Wo.pause>0)?.35+Math.sin(time*20)*.08:.05;
    const ed=d<42;W.eyes.forEach(e=>e.visible=ed);
  }
  /* growl */
  if(growlNode){const v=(Wo.state==='chase'||Wo.pause>0)?(d<30?.55:0):(Wo.state==='hunt'&&sniffing&&Wo.hunt&&Wo.hunt.ph==='peek'?.42:(Wo.state==='investigate'||Wo.state==='hunt')&&d<10?.28:0);
    Wo.gT=(Wo.gT||0)-dt;if(Wo.gT<=0){Wo.gOn=!Wo.gOn;
      if(Wo.gOn&&SFX.growl&&v>0){const sg=pick(GROWL_SEG),r=rand(.82,.95);Wo.gT=sg[1]/r;playSeg('growl',v*2.4,WP(3,1.1),r,sg[0],sg[1])}
      else Wo.gT=Wo.gOn?rand(.6,1.4):rand(.8,2.2)}
    growlNode.g.gain.setTargetAtTime(SFX.growl?0:v*(Wo.gOn?1:0),AC.currentTime,.07);setPos(growlNode.p,Wo.x,1.9,Wo.z)}

  /* fear & heartbeat */
  P.scare=Math.max(0,(P.scare||0)-dt*.12);
  let fear=Wo.state==='dead'?0:clamp(1-d/34,0,1);if(Wo.state==='chase')fear=Math.max(fear,.5);fear=Math.max(fear,P.scare*.8);
  $('fear').style.opacity=fear*.32+(P.hidden?Math.min(.5,P.sus*.5):0);
  const hf=Wo.state==='dead'?0:Math.max(Wo.state==='chase'?.75:0,clamp(1-d/26,0,1),P.hold?.5:0,P.scare);
  hbT-=dt;if(hbT<=0&&hf>.25){const pd=Math.max(Wo.state==='dead'?0:clamp(1-d/26,0,1),(P.scare||0)*.7),v=.05+.5*pd*pd;
    thud(62,v,0,.09);burst('lowpass',140,v*.7,.08,0,.7);
    setTimeout(()=>{thud(74,v*.6,0,.07);burst('lowpass',160,v*.45,.06,0,.7)},230-hf*60);hbT=lerp(1.05,.42,hf)}
  /* flashlight */
  const flick=d<14&&Wo.state!=='dead'&&Math.random()<.18;
  /* lanterna perto de uma superfície (parede, carro) fica mais fraca, para o facho não estourar num círculo branco */
  if((P.nearT=(P.nearT||0)+1)%4===0){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);P.nearD=3;for(let s=.3;s<3;s+=.25){const qx=P.x+fx*s,qz=P.z+fz*s;if(SOLIDS.some(o=>Math.abs(o.x-qx)<o.hx&&Math.abs(o.z-qz)<o.hz&&!(o.top!==undefined&&P.y+P.h>o.top+.3))){P.nearD=s;break}}}
  const nearK=.35+.65*clamp((P.nearD||3)/3,0,1);
  flash.intensity=P.light?(flick?rand(0,1.2):2.4*nearK*(P.batt<15?rand(.5,1):1)):0;
  /* lanterna desligada: o alcance vira quase zero e o mapa de sombra dela deixa de ser refeito a cada quadro (ver shadows.js) */
  flash.distance=P.light?34:.2;
  glow.intensity=P.light?.35:0;
  muzzle.intensity=Math.max(0,muzzle.intensity-dt*60);
  updateScares(dt,moving);
  /* camera */
  shake=Math.max(0,shake-dt*1.5);
  /* movimento de câmera: balanço ao andar, mais forte correndo (com leve inclinação e campo de visão maior), tranco ao pular e ao cair */
  const mv=moving&&P.onG&&!P.ladder?1:0,amp=running?.085:(P.crouch?.025:.048);P.bobW=lerp(P.bobW||0,mv,Math.min(1,dt*8));
  P.landO=((P.landO||0)+(P.landV||0))*Math.exp(-dt*7);P.landV=0;P.jumpK=(P.jumpK||0)*Math.exp(-dt*6);
  const bob=Math.sin(P.bob)*amp*P.bobW,sway=Math.cos(P.bob*.5)*(running?.05:.025)*P.bobW,rl=Math.sin(P.bob*.5)*(running?.03:.012)*P.bobW;
  const lad=P.ladder?Math.sin((P.climbB||0)/.32*Math.PI)*.03:0;
  camera.position.set(P.x+Math.cos(P.yaw)*sway+rand(-1,1)*shake*.08,P.y+P.h+bob+lad-P.landO*.9+rand(-1,1)*shake*.08,P.z-Math.sin(P.yaw)*sway);
  camera.rotation.set(P.pitch-P.landO*.25+P.jumpK,P.yaw,rl);
  const fv=running&&mv?76:70;if(Math.abs(camera.fov-fv)>.05){camera.fov=lerp(camera.fov,fv,Math.min(1,dt*5));camera.updateProjectionMatrix()}
  /* hud */
  {P.nSpike=Math.max(0,(P.nSpike||0)-dt*.9);const n=clamp(Math.max(P.noiseNow||0,P.nSpike),0,1),nb=$('nz').firstChild;nb.style.width=(n*100).toFixed(0)+'%';
   nb.style.background=n>.7?'#d4473a':n>.4?'#d6a23a':'#8a9';const hh=time-(P.heardT||-9)<1.2;$('nz').classList.toggle('heard',hh);$('nzl').classList.toggle('heard',hh);$('nzl').textContent=hh?'Barulho — ele ouviu!':'Barulho'}
  $('st').firstChild.style.width=P.stam+'%';$('st').firstChild.style.background=P.exh?'#a33':'#c9c2b2';
  updateHUD(nearX);
  if(sniffing)think('sniff1','Não respira... não respira...',2.4);
  $('hidebox').style.display='none';SNIFF=sniffing?(Wo.state==='hunt'&&Wo.hunt?Wo.hunt.ph:'near'):'';
  $('hs').textContent=sniffing?'Ele está farejando aqui perto':((Wo.state==='investigate'||Wo.state==='chase')&&d<15?'Ele ainda está procurando por perto. Fique quieto.':(Wo.leaveT>0&&Wo.state==='wander'?'Ele está se afastando':(P.light?'Escondido, mas a luz te denuncia':(P.closet?'Escondido no '+P.cl.label:(bi>=0?'Escondido no feno':'Escondido na moita')))));
  $('hk').textContent=sniffing?(isTouch?'Segure PRENDER AR':'Segure Espaço para prender a respiração'):(P.closet?(isTouch?'Toque em SAIR para sair':'E para sair'):'');
  $('st').firstChild.style.background=(P.gaspLock>0||P.exh)?'#c43':P.hold?'#8fb7d8':'#c9c2b2';
  $('su').style.display=P.sus>.02?'block':'none';$('su').lastChild.firstChild.style.width=Math.min(100,P.sus*100)+'%';
  $('leaf').style.opacity=P.hidden&&!P.closet?1:0;
  

  
  $('vig').style.opacity=P.hold?1:.85;
}
