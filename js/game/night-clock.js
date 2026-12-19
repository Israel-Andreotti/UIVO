const clock=new THREE.Clock();
/* ---------- RELÓGIO: o carro quebra às 23h. Cada minuto do jogo dura 4 s (a noite toda dá uns 28 min).
   Até 4h ele age como sempre; das 4h às 6h fica mais agressivo; às 6h o dia nasce. ---------- */
const CLK0=23*60,SPM=4*WS,LATE=5*60,DAWN=7*60;
const gameMin=()=>time/SPM;const clockStr=()=>{const m=Math.floor(CLK0+gameMin())%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const isLate=()=>gameMin()>=LATE;
const SKYC=new THREE.Color(SKY),DAWNC=new THREE.Color(0x26304a);let clkKey='';
/* relógio analógico de bolso: mostrador amarelado, ponteiros de hora e minuto, e a faixa das 4h às 6h marcada em vermelho */
function drawClock(){const c=$('aclk'),x=c.getContext('2d'),S=c.width,R=S/2-6,cx=S/2,cy=S/2,m=(CLK0+gameMin())%1440,hh=(m/60)%12,mm=m%60;
  x.clearRect(0,0,S,S);
  x.fillStyle='#2a1d12';x.beginPath();x.arc(cx,cy,R+5,0,7);x.fill();x.strokeStyle='#8a6a3a';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R+3,0,7);x.stroke();
  const g=x.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,'#e6dcc0');g.addColorStop(1,'#a8987a');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
  const ang=h=>(h/12)*Math.PI*2-Math.PI/2;
  x.strokeStyle='rgba(150,30,20,.55)';x.lineWidth=R*.14;x.beginPath();x.arc(cx,cy,R*.8,ang(4),ang(6));x.stroke();
  for(let i=0;i<60;i++){const a=i/60*Math.PI*2,big=i%5===0;x.strokeStyle='#2a1d12';x.lineWidth=big?3:1.2;x.beginPath();x.moveTo(cx+Math.cos(a)*R*(big?.8:.88),cy+Math.sin(a)*R*(big?.8:.88));x.lineTo(cx+Math.cos(a)*R*.95,cy+Math.sin(a)*R*.95);x.stroke()}
  x.fillStyle='#2a1d12';x.font=`${Math.round(R*.26)}px "IM Fell English", serif`;x.textAlign='center';x.textBaseline='middle';
  [['XII',0],['III',3],['VI',6],['IX',9]].forEach(([t,h])=>x.fillText(t,cx+Math.cos(ang(h))*R*.6,cy+Math.sin(ang(h))*R*.6));
  const hand=(a,len,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(cx-Math.cos(a)*len*.15,cy-Math.sin(a)*len*.15);x.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);x.stroke()};
  hand(ang(hh),R*.5,R*.09,'#1a110a');hand((mm/60)*Math.PI*2-Math.PI/2,R*.78,R*.05,'#1a110a');
  x.fillStyle='#8a6a3a';x.beginPath();x.arc(cx,cy,R*.07,0,7);x.fill()}
function updateClock(){const gm=gameMin(),k=clockStr();if(k!==clkKey){clkKey=k;drawClock()}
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
