/* ---------- INTRO ---------- */
let introDone=false,IT=0,ev={},engine=null,ignSrc=null;
const cap=(t,d)=>{$('cap').textContent=t;$('cap').style.opacity=1;capT=d||3};
let capT=0;
function startIntro(){
  state='intro';IT=0;ev={};
  ['lbT','lbB'].forEach(i=>$(i).style.display='block');$('skip').style.display='block';
  $('black').style.transition='none';$('black').style.opacity=1;
  requestAnimationFrame(()=>{$('black').style.transition='opacity 1.2s';$('black').style.opacity=0});
  W.root.visible=false;
  if(AC)engine=startEngine(.55);
}
function startEngine(v){
  const t=AC.currentTime,g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.4);g.connect(master);
  if(SFX.engine){const src=AC.createBufferSource();src.buffer=SFX.engine;src.loop=true;src.connect(g);src.start();return{src,g,o:src,o2:null,v}}
  const o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=48;o2.type='square';o2.frequency.value=24;
  f.type='lowpass';f.frequency.value=260;o.connect(f);o2.connect(f);f.connect(g);o.start();o2.start();return{o,o2,g,v:v*.3}}
function stopEngine(){if(engine&&AC){const t=AC.currentTime;engine.g.gain.cancelScheduledValues(t);engine.g.gain.setTargetAtTime(.0001,t,.15);
  engine.o.stop(t+1);if(engine.o2)engine.o2.stop(t+1);engine=null}}
function crank(n){for(let i=0;i<n;i++)setTimeout(()=>{thud(95,.22,0,.06);burst('bandpass',380,.14,.07,0)},i*110)}
function whoosh(){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),pn=AC.createStereoPanner();
  s.buffer=noiseBuf;f.type='bandpass';f.Q.value=1.5;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(1800,t+.25);f.frequency.exponentialRampToValueAtTime(400,t+.6);
  pn.pan.setValueAtTime(-.9,t);pn.pan.linearRampToValueAtTime(.9,t+.5);env(g,t,.05,.7,.55);s.connect(f);f.connect(g);g.connect(pn);pn.connect(master);s.start(t);s.stop(t+.8)}
function sting(){if(!AC)return;const t=AC.currentTime,g=AC.createGain();env(g,t,.01,.55,1.4);g.connect(master);
  [233,247,370,523,740].forEach(fq=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(fq,t);o.frequency.linearRampToValueAtTime(fq*.94,t+1.4);o.connect(g);o.start(t);o.stop(t+1.5)});
  thud(50,.9,0,.6)}
function growl3(v){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();
  o.type='sawtooth';o.frequency.value=58;f.type='lowpass';f.frequency.value=420;l.frequency.value=16;lg.gain.value=v*.5;l.connect(lg);lg.connect(g.gain);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+1);g.gain.setValueAtTime(v,t+2);g.gain.exponentialRampToValueAtTime(.0001,t+2.3);
  o.connect(f);f.connect(g);g.connect(out(.4));o.start(t);l.start(t);o.stop(t+2.4);l.stop(t+2.4)}
function once(k,at){if(IT>=at&&!ev[k]){ev[k]=1;return true}return false}
function updateIntro(dt){
  IT+=dt;
  const cx=IT<3.2?CARX-(3.2-IT)**2*3.5:CARX;
  CAR.position.set(cx,groundY(cx,ROADZ),ROADZ);
  flash.intensity=0;glow.intensity=0;fpGun.visible=false;
  let lamp=3;
  if(once('a',.3))cap('Estrada da serra. 23h. Sem sinal no celular.',3.2);
  if(IT>1.8&&IT<2.6&&engine){engine.g.gain.cancelScheduledValues(AC.currentTime);engine.g.gain.value=Math.random()<.5?engine.v*.1:engine.v;if(engine.src)engine.src.playbackRate.value=lerp(1,.6,(IT-1.8)/.8)}
  if(once('b',2.6)){stopEngine();thud(55,.7,0,.35);burst('lowpass',900,.5,.3,0);burst('highpass',2500,.2,.5,0)}
  if(once('c',3.4))cap('O motor engasgou... e as luzes do painel apagaram.',2.8);
  if(once('ig',2.5)&&SFX.ign)ignSrc=playBuf('ign',.9,0,1);
  if(once('d',4.4)&&!ignSrc)crank(10);
  if(IT>4.4&&IT<5.9)lamp=rand(1,2.6);
  if(once('e',7.2)){if(!ignSrc)crank(5);cap('Pega... por favor.',2)}
  if(IT>7.2&&IT<8.5)lamp=rand(.6,2.2);
  if(once('f',8.9)){burst('highpass',1800,.45,.18,.7);setTimeout(()=>burst('highpass',1500,.3,.15,.6),260)}
  const wx=CARX+8.5;
  const pose=(spd,run)=>{Wo.phase+=dt*spd;const sw=Math.sin(Wo.phase),amp=spd>0?1:0;
    W.legs[0].rotation.x=sw*(run?.9:.5)*amp;W.legs[1].rotation.x=-sw*(run?.9:.5)*amp;
    W.arms[0].rotation.x=-sw*(run?1:.5)*amp-(run?.5:0);W.arms[1].rotation.x=sw*(run?1:.5)*amp-(run?.5:0);
    W.torso.rotation.x=run?.9:.5;W.body.position.y=(run?1.25:1.45)+Math.abs(sw)*(run?.15:.06)*amp};
  if(once('g',9.9)){W.root.visible=true;W.head.rotation.y=0}
  if(IT>=9.9&&IT<11.4){const k=(IT-9.9)/1.5,wz=ROADZ-7+k*7;
    W.root.position.set(wx,groundY(wx,wz),wz);W.root.rotation.set(0,0,0);pose(9,false);W.jaw.rotation.x=.05}
  if(once('g2',10.9))growl3(.5);
  if(IT>=11.4&&IT<13.1){const k=Math.min(1,(IT-11.4)/.6);
    W.root.position.set(wx,groundY(wx,ROADZ),ROADZ);W.root.rotation.set(0,-k*Math.PI/2,0);pose(0,false);
    W.torso.rotation.x=.5;W.body.position.y=1.45+Math.sin(IT*3)*.03;W.head.rotation.y=k>=1?Math.sin((IT-12.0)*2)*.12:0;W.jaw.rotation.x=.12+Math.max(0,IT-12.1)*.25;
    if(IT>11.8&&IT<13.0)lamp=rand(1.6,3)}
  if(once('g3',11.7))cap('...',1.2);
  if(once('g4',13.1)){roar(1,.4);setTimeout(sting,60);shake=1.1}
  if(IT>=13.1&&IT<13.7){const k=(IT-13.1)/.6,wz=ROADZ+k*16;
    W.root.position.set(wx,groundY(wx,wz),wz);W.root.rotation.set(0,0,0);W.head.rotation.y=0;pose(32,true);W.jaw.rotation.x=.4}
  if(once('h',13.7)){W.root.position.set(Wo.x,groundY(Wo.x,Wo.z),Wo.z)}
  if(once('i',14.1)){gasp();cap('O que... era aquilo?',2)}
  if(once('j',15.1))howl(.32,.6);
  if(once('k',16.3)){say('CORRA',1.8)}
  if(once('l',17.3)){$('black').style.opacity=1}
  if(IT>=18.0)endIntro();
  carLamp.intensity=lamp;
  shake=Math.max(0,shake-dt*1.2);
  const vib=IT<2.6?.006:0;
  camera.position.set(cx-.25+rand(-1,1)*(vib+shake*.04),CAR.position.y+1.3+rand(-1,1)*(vib+shake*.04),ROADZ-.4);
  const look=IT>8.9&&IT<9.9?Math.min(1,(IT-8.9)*2)*.25:(IT>=9.9&&IT<11.1?.25-Math.min(1,(IT-9.9)*1.2)*.17:(IT>=11.1&&IT<13.7?.08:0));
  camera.rotation.set(-.05,-Math.PI/2-look,0);
}
/* começo calmo: o lobisomem começa longe e passa ~40 s sem conseguir te notar, só rondando lá longe */
/* começo calmo: o lobisomem nem está por perto. Passa um tempo longe do mapa (só um uivo distante avisando) e depois chega pela borda */
function wolfFar(away){Object.assign(Wo,{away:away===undefined?75:away,awayHalf:false,huntCue:true,x:400,z:400,y:undefined,state:'wander',grace:99,leaveT:0,path:null,circle:null,climb:false,rush:false,dashT:0,siege:null,target:{x:400,z:400}});W.root.visible=false}
function wolfArrive(){let best=null,bd=0;for(let i=0;i<40;i++){const a=rand(0,6.28),r=rand(MAPR-16,MAPR-8),x=Math.cos(a)*r,z=Math.sin(a)*r;if(inB(x,z)>=0)continue;const d=Math.hypot(x-P.x,z-P.z);if(d>bd){bd=d;best={x,z}}}
  Object.assign(Wo,{away:0,x:best.x,z:best.z,y:undefined,state:'wander',grace:8,leaveT:10,path:null,dashCd:rand(20,35),target:randPoint(true)});
  W.root.position.set(Wo.x,groundY(Wo.x,Wo.z),Wo.z);W.root.visible=true}
function endIntro(){
  introDone=true;stopEngine();if(ignSrc){try{ignSrc.stop()}catch(e){}ignSrc=null}carLamp.intensity=0;CAR.userData.hl.color.set(0x2a2620);
  CAR.position.set(CARX,groundY(CARX,ROADZ),ROADZ);
  W.root.visible=true;Wo.phase=0;W.body.position.y=1.45;W.torso.rotation.x=.45;wolfPoseReset();
  W.root.position.set(Wo.x,groundY(Wo.x,Wo.z),Wo.z);
  ['lbT','lbB'].forEach(i=>$(i).style.display='none');$('skip').style.display='none';$('cap').style.opacity=0;
  P.x=CARX-.9;P.z=ROADZ-2.05;P.yaw=-Math.PI/2;P.pitch=0;P.y=groundAt(P.x,P.z);P.vy=0;P.onG=true;
  wolfFar();
  setTimeout(()=>talk('open',['Sem sinal no celular... e esse barulho lá no mato.','O carro morreu do nada. Nem o painel acendeu.','Vou ver o que houve com ele antes de qualquer coisa.']),900);
  $('black').style.opacity=0;
  enterPlay();
}
$('skip').addEventListener('click',e=>{e.stopPropagation();if(state==='intro'){$('black').style.opacity=0;endIntro()}});
addEventListener('keydown',e=>{if(state==='intro'&&(e.code==='Enter'||e.code==='Space'))endIntro()});
