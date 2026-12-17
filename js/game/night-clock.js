const clock=new THREE.Clock();
/* ---------- RELÓGIO: o carro quebra às 23h. Cada minuto do jogo dura 4 s (a noite toda dá uns 28 min).
   Até 4h ele age como sempre; das 4h às 6h fica mais agressivo; às 6h o dia nasce. ---------- */
const CLK0=23*60,SPM=4,LATE=5*60,DAWN=7*60;
const gameMin=()=>time/SPM;const clockStr=()=>{const m=Math.floor(CLK0+gameMin())%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const isLate=()=>gameMin()>=LATE;
const SKYC=new THREE.Color(SKY),DAWNC=new THREE.Color(0x26304a);let clkKey='';
function updateClock(){const gm=gameMin(),k=clockStr();if(k!==clkKey){clkKey=k;$('clk').textContent=k}
  $('clock').classList.toggle('late',gm>=LATE&&gm<DAWN-60);$('clock').classList.toggle('dawn',gm>=DAWN-60);
  if(gm>=60*3+30&&!P.cue330){P.cue330=true;think(null,'Três e meia... a noite tá passando rápido demais.',3)}
  if(gm>=LATE&&!P.cueLate){P.cueLate=true;if(Wo.state!=='dead'&&!(Wo.away>0)){howl(.6,WP(5,1));shake=Math.max(shake,.25);reactHowl(.75,false)}think(null,'Quatro da manhã... esse uivo foi diferente. Ele tá mais agitado.',3.6);say('04:00',1.6)}
  /* amanhecer: o céu clareia aos poucos entre 5h e 6h */
  const k2=clamp((gm-(DAWN-60))/60,0,1);scene.background.copy(SKYC).lerp(DAWNC,k2);scene.fog.color.copy(scene.background);HEMI.intensity=.42+k2*.4;
  /* neblina: fecha mais depois das 4h e abre um pouco com o dia nascendo */
  scene.fog.density=lerp(gm>=LATE?.06:.052,.04,k2);
  for(const c of STARS.children)c.visible=k2<.85;
  if(gm>=DAWN&&state==='play')dawnEnd()}
function dawnEnd(){state='win';if(document.pointerLockElement)document.exitPointerLock();stopEngine();
  showMenu('Amanheceu','Com a primeira luz, ele sumiu na mata. Você sobreviveu à noite... mas o carro continua parado na estrada.','Jogar de novo')}
