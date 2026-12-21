/* ---------- AUDIO ---------- */
/* arquivos usados no jogo, já cortados e comprimidos a partir dos originais do Freesound (ver créditos no menu).
   Sem arquivo (ou se ele não carregar), o som é sintetizado. O uivo não tem gravação: para usar uma, adicione howl:'howl.mp3' */
const SFXDIR='assets/sfx/',SFXFILES={bark:'bark.mp3',ign:'ignition.mp3',dopen:'door_open.mp3',dclose:'door_close.mp3',engine:'engine.mp3',fuel:'fuel.mp3',wood:'wood.mp3',wstep:'wstep.mp3',
  sniff:'sniff.mp3',gun:'gun.mp3',breath:'breath.mp3',growl:'growl.mp3',scream:'scream.mp3',branch:'branch.mp3',ambient:'ambient.mp3'};
let AC=null,master,noiseBuf,growlNode=null,ambBus=null;
function initAudio(){
  if(AC){AC.resume();return}
  try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);
  for(const n in SFXFILES)loadSfx(n,SFXDIR+SFXFILES[n]);
  noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  /* wind */
  const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;
  const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=380;
  const g=AC.createGain();g.gain.value=.12;
  const lfo=AC.createOscillator();lfo.frequency.value=.13;const lg=AC.createGain();lg.gain.value=.07;lfo.connect(lg);lg.connect(g.gain);
  const lfo2=AC.createOscillator();lfo2.frequency.value=.07;const lg2=AC.createGain();lg2.gain.value=180;lfo2.connect(lg2);lg2.connect(f.frequency);
  ambBus=AC.createGain();ambBus.gain.value=1;ambBus.connect(master);
  n.connect(f);f.connect(g);g.connect(ambBus);n.start();lfo.start();lfo2.start();
  /* growl bed */
  const go=AC.createOscillator();go.type='sawtooth';go.frequency.value=78;{const fl=AC.createOscillator(),fg=AC.createGain();fl.frequency.value=3.3;fg.gain.value=14;fl.connect(fg);fg.connect(go.frequency);fl.start()}
  const gn=AC.createBufferSource();gn.buffer=noiseBuf;gn.loop=true;
  const gf=AC.createBiquadFilter();gf.type='bandpass';gf.frequency.value=380;gf.Q.value=2.2;
  const am=AC.createGain();am.gain.value=.5;const amL=AC.createOscillator();amL.frequency.value=17;const amG=AC.createGain();amG.gain.value=.5;amL.connect(amG);amG.connect(am.gain);
  const gg=AC.createGain();gg.gain.value=0;const gp=mkPanner(3,1.1);
  go.connect(gf);gn.connect(gf);gf.connect(am);am.connect(gg);gg.connect(gp);go.start();gn.start();amL.start();
  growlNode={g:gg,p:gp,f:go};
}
function mkPanner(ref,roll){const p=AC.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=ref||3.5;p.maxDistance=300;p.rolloffFactor=roll||1.1;p.connect(master);return p}
function setPos(p,x,y,z){if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}else p.setPosition(x,y,z)}
function out(pan){
  if(pan&&typeof pan==='object'){const p=mkPanner(pan.ref,pan.roll);setPos(p,pan.x,pan.y||1.9,pan.z);return p}
  const p=AC.createStereoPanner();p.pan.value=clamp(pan||0,-1,1);p.connect(master);return p}
const WP=(ref,roll)=>({x:Wo.x,y:1.9,z:Wo.z,ref,roll});
function setListener(){if(!AC)return;const L=AC.listener,c=camera.position,yw=camera.rotation.y,fx=-Math.sin(yw),fz=-Math.cos(yw);
  if(L.positionX){L.positionX.value=c.x;L.positionY.value=c.y;L.positionZ.value=c.z;L.forwardX.value=fx;L.forwardY.value=0;L.forwardZ.value=fz;L.upX.value=0;L.upY.value=1;L.upZ.value=0}
  else{L.setPosition(c.x,c.y,c.z);L.setOrientation(fx,0,fz,0,1,0)}}
function env(g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function thud(freq,vol,pan,dur){if(!AC||vol<.005)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.5,t+dur);env(g,t,.005,vol,dur);o.connect(g);g.connect(out(pan));o.start(t);o.stop(t+dur+.05)}
function burst(type,freq,vol,dur,pan,q){if(!AC||vol<.005)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=noiseBuf;s.playbackRate.value=rand(.8,1.2);f.type=type;f.frequency.value=freq;f.Q.value=q||1;env(g,t,.005,vol,dur);s.connect(f);f.connect(g);g.connect(out(pan));s.start(t,rand(0,1.5));s.stop(t+dur+.05)}
/* o personagem reage aos uivos: arrepio na tela, coração dispara, respiração e um comentário (com intervalo para não repetir) */
function reactHowl(k,line){if(state!=='play')return;P.scare=Math.max(P.scare||0,clamp(k,0,1));shake=Math.max(shake,.12+.25*k);
  setTimeout(()=>{if(state==='play'&&!P.hold)playBuf('breath',.35+.45*k,0,rand(1.05,1.2))},450);
  if(line===false)return;if(line){think(null,line,3);return}
  if(time-(P.howlLineT||-99)<25)return;P.howlLineT=time;
  const L=k>.66?['Meu Deus... foi aqui do lado.','Tá perto. Muito perto.','Não, não, não...']:k>.33?['Esse uivo... ele tá caçando.','Arrepiou tudo.','Calma... respira.']:['Lá longe... ainda.','Ele tá chamando alguém?','Esse som não sai da minha cabeça.'];
  think(null,pick(L),2.8)}
function howl(vol,pan){if(!AC)return;if(playBuf('howl',vol,pan,1))return;const t=AC.currentTime;
  const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=850;f.Q.value=1.6;
  const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.7);g.gain.setValueAtTime(vol,t+2.4);g.gain.exponentialRampToValueAtTime(.0001,t+3.8);
  const rev=AC.createDelay();rev.delayTime.value=.23;const fb=AC.createGain();fb.gain.value=.45;rev.connect(fb);fb.connect(rev);
  g.connect(f);f.connect(out(pan));f.connect(rev);rev.connect(out(typeof pan==='object'?pan:-pan));
  [1,1.5,2.01].forEach((m,i)=>{const o=AC.createOscillator();o.type=i?'triangle':'sawtooth';
    o.frequency.setValueAtTime(230*m,t);o.frequency.exponentialRampToValueAtTime(440*m,t+.9);o.frequency.linearRampToValueAtTime(470*m,t+2.4);o.frequency.exponentialRampToValueAtTime(260*m,t+3.8);
    const v=AC.createOscillator();v.frequency.value=5.5;const vg=AC.createGain();vg.gain.value=9*m;v.connect(vg);vg.connect(o.frequency);
    const og=AC.createGain();og.gain.value=i?.35:.6;o.connect(og);og.connect(g);o.start(t);v.start(t);o.stop(t+4);v.stop(t+4)});
}
const SFX={};
function loadSfx(name,url){fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>AC.decodeAudioData(b)).then(buf=>{SFX[name]=buf}).catch(()=>{})}
function playBuf(name,vol,pan,rate){if(!AC||!SFX[name])return false;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX[name];s.playbackRate.value=rate||1;g.gain.value=vol;s.connect(g);g.connect(out(pan));s.start();s.vol=g.gain;return s}
const WOOD_ON=[.32,1.2,2.1,3.02,3.96,4.88,5.78,6.66,7.52,8.44],WSTEP_ON=[.46,1.7,2.02,2.92,4.1,4.4,5.34,6.54,6.8,7.7];
function playSeg(name,vol,pan,rate,off,dur){if(!AC||!SFX[name])return false;const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=SFX[name];s.playbackRate.value=rate||1;
  g.gain.setValueAtTime(vol,t);g.gain.setValueAtTime(vol,t+dur*.75/(rate||1));g.gain.linearRampToValueAtTime(0,t+dur/(rate||1));s.connect(g);g.connect(out(pan));s.start(t,Math.max(0,off),dur);return s}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const GROWL_SEG=[[0,1.45],[2,3.4],[8.75,2.4],[12,2.2],[15,2.2],[18,3],[22,3]];
function roar(vol,pan){if(!AC)return;if(playBuf('bark',vol*1.4,pan,rand(.7,.8))){thud(48,vol*.5,pan,.4);return}const t=AC.currentTime;
  const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(90,t);o.frequency.linearRampToValueAtTime(140,t+.3);o.frequency.exponentialRampToValueAtTime(60,t+1.2);
  const g=AC.createGain();env(g,t,.05,vol,1.2);const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
  o.connect(f);f.connect(g);g.connect(out(pan));o.start(t);o.stop(t+1.4);burst('bandpass',500,vol*.8,1.1,pan,.8)}
function scream(){if(!AC)return;if(playBuf('scream',.7,0,1))return;const t=AC.currentTime,g=AC.createGain();env(g,t,.02,.9,1.8);g.connect(master);
  [620,700,910,1240,330].forEach(fq=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(fq,t);o.frequency.exponentialRampToValueAtTime(fq*.45,t+1.8);
    const v=AC.createOscillator();v.frequency.value=31;const vg=AC.createGain();vg.gain.value=fq*.08;v.connect(vg);vg.connect(o.frequency);o.connect(g);o.start(t);v.start(t);o.stop(t+2);v.stop(t+2)});
  burst('highpass',800,.7,1.6,0)}
function chime(){if(!AC)return;[880,1320,1760].forEach((f,i)=>{const t=AC.currentTime+i*.09,o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;env(g,t,.01,.18,.9);o.connect(g);g.connect(master);o.start(t);o.stop(t+1)})}
function shotSnd(){if(playBuf('gun',1,0,1)){thud(55,.6,0,.4);return}thud(70,.9,0,.5);burst('lowpass',2500,.9,.45,0);burst('bandpass',300,.5,1.2,0)}
function click(){burst('highpass',3000,.15,.04,0)}
function sniff(vol,pan){if(playSeg('sniff',vol*1.8,pan,rand(.78,.9),rand(0,3),1.3))return;for(let i=0;i<3;i++)setTimeout(()=>burst('bandpass',1700,vol,.1,pan,3),i*150)}
function rustle(){burst('highpass',2200,.07,.18,rand(-.3,.3))}
function creak(){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(150,t);o.frequency.linearRampToValueAtTime(95,t+.55);f.type='bandpass';f.frequency.value=700;f.Q.value=4;
  env(g,t,.03,.16,.55);o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+.7)}
function gasp(){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=noiseBuf;f.type='bandpass';f.Q.value=2.5;f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1500,t+.45);
  env(g,t,.04,.45,.5);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+.6)}
function bang(){thud(60,.9,0,.4);burst('lowpass',1200,.8,.35,0);burst('highpass',1500,.4,.5,0)}
