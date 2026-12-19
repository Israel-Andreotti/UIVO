const _cv=new THREE.Vector3();
/* linha de visão até o objeto: parede (ou qualquer sólido) no meio do caminho impede pegar/usar através dela.
   Ignora o próprio móvel/porta do alvo (sólidos que contêm o ponto do alvo ou o jogador) e obstáculos baixos por cima dos quais se alcança */
function losBlocked(tx,tz,ty,ey,m){m=m||.12;const ax=P.x,az=P.z,dx=tx-ax,dz=tz-az;
  for(const w of SOLIDS){if(Math.abs(tx-w.x)<w.hx+m&&Math.abs(tz-w.z)<w.hz+m)continue;if(Math.abs(ax-w.x)<w.hx+.05&&Math.abs(az-w.z)<w.hz+.05)continue;
    if(w.top!==undefined&&Math.min(ty,ey)>w.top-.05)continue;if(w.bot!==undefined&&Math.max(ty,ey)<w.bot)continue;
    let t0=0,t1=1;const sl=(p,d,mn,mx)=>{if(Math.abs(d)<1e-6)return p>=mn&&p<=mx;let a=(mn-p)/d,b=(mx-p)/d;if(a>b){const t=a;a=b;b=t}t0=Math.max(t0,a);t1=Math.min(t1,b);return t0<=t1};
    if(sl(ax,dx,w.x-w.hx,w.x+w.hx)&&sl(az,dz,w.z-w.hz,w.z+w.hz))return true}
  return false}
function nearestInteract(){
  if(P.closet)return null;let best=null,bs=99;
  const cy=P.y+P.h,cp=Math.cos(P.pitch),fx=-Math.sin(P.yaw)*cp,fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*cp;
  const con=(kind,o,x,z,r,y,h,rad)=>{const fl=y===undefined?groundAt(x,z):y;if(Math.abs(P.y-fl)>1.2)return;
    const d=Math.hypot(P.x-x,P.z-z);if(d>r)return;if(Array.isArray(h))h=clamp(cy-fl+Math.tan(P.pitch)*d,h[0],h[1]);const vx=x-P.x,vy=fl+h-cy,vz=z-P.z,L=Math.hypot(vx,vy,vz)||1;
    if(kind==='item'&&o.type){const hl=Math.hypot(vx,vz)||1,ha=Math.acos(clamp((vx*-Math.sin(P.yaw)+vz*-Math.cos(P.yaw))/hl,-1,1));
      if(!((ha<.55&&P.pitch<.35)||d<1))return;const sc=ha*.7+d*.15-.2;if(sc<bs){bs=sc;best={kind,o}}return}
    const ang=Math.acos(clamp((vx*fx+vy*fy+vz*fz)/L,-1,1)),lim=Math.max(.22,Math.atan(rad/L)),sc=o&&o.gun?ang-.25:ang;
    if(ang<lim&&sc<bs&&!losBlocked(x,z,fl+h,cy,kind==='door'||kind==='win'?(rad||.6)*.9:.12)){bs=sc;best={kind,o}}};
  for(const c of CONTS)if(!(c.open&&c.item&&!c.item.taken))con('cont',c,c.x,c.z,1.9,c.y0,c.K.y0?[.05,c.K.h]:[.05,Math.min(1.4,c.K.h)],.45);
  /* com o móvel aberto, mirar na porta/tampa aberta também serve para fechar */
  for(const c of CONTS)if(c.open&&c.t>.5)for(const q of c.parts){if(q.ax==='z')continue;const m=q.o.children[0];if(!m)continue;m.getWorldPosition(_cv);
    con('cont',c,_cv.x,_cv.z,2,c.base,Math.max(.05,_cv.y-c.base),.4)}
  for(const p of pickups)if(!p.taken&&!(p.cont&&p.cont.t<.6))con('item',p,p.x,p.z,2.4,p.fy,p.cont?p.hy:{bullet:.6,batt:.08,can:.25,med:.06,rock:.06,note:.02,carbat:.2}[p.type]||.1,p.type==='can'?.45:.4);
  /* dar partida só pela porta do motorista (lado esquerdo do carro); na frente do capô ou atrás, não */
  if(P.z<ROADZ-.6&&P.x>CARX-2.6&&P.x<CARX+1.5)con('car',CAR,CARX-.4,ROADZ-.85,3.4,undefined,.9,1);
  con('hood',CAR,CARX+1.75,ROADZ,2.6,undefined,.9,.75);
  con('fuel',CAR,CARX-1.3,ROADZ+.86,2.2,undefined,.84,.3);
  if(!TREEX.cleared)con('tree',TREEX,TREEX.x,TREEX.z,3.2,undefined,.6,2.5);
  for(const d of DOORS)con('door',d,d.x,d.z,2.2,undefined,[.2,1.95],.75);
  /* porta aberta: dá para fechar olhando para a própria folha, não só para o vão (de dentro do cômodo a folha fica de lado) */
  for(const d of DOORS)if(d.open&&!d.broken&&d.obox)for(const o of d.obox)con('door',d,o.x,o.z,2.2,undefined,[.2,1.95],.55);
  for(const w of WINS)con('win',w,w.x,w.z,2,undefined,[1,1.95],.6);
  for(const c of CLOSETS)con('closet',c,c.tx??c.x,c.tz??c.z,2,c.base,[.2,2.1],.7);
  return best;
}
const interText=n=>n.kind==='fuel'?(P.can?'abastecer o carro':'tampa do tanque'):n.kind==='hood'?(HOOD.open?(P.batCar?'instalar a bateria':'fechar o capô'):'abrir o capô'):n.kind==='car'?(escReady()?'entrar no carro e fugir':P.batCar?'':'tentar dar partida'):n.kind==='item'?(n.o.type==='note'?'ler o bilhete':'pegar '+itemName(n.o)):n.kind==='door'?(n.o.broken?'escorar a porta':(n.o.open?'fechar a porta':'abrir a porta')):n.kind==='win'?(n.o.open?'fechar a janela  ·  Espaço: pular por ela':'abrir a janela'):n.kind==='cont'?(n.o.locked?(P.key?'destrancar ':'trancado: ')+n.o.label:(n.o.open?'fechar ':'abrir ')+n.o.label):n.kind==='tree'?(P.axe?'cortar a árvore com o machado':'a árvore bloqueia a estrada'):n.kind==='car'&&P.batCar?'instalar a bateria':'entrar no '+n.o.label;
const interBtn=n=>n.kind==='fuel'?'TANQUE':n.kind==='hood'?'CAPÔ':n.kind==='car'?(escReady()?'FUGIR':'PAR&shy;TIDA'):n.kind==='item'?(n.o.type==='note'?'LER':'PEGAR'):n.kind==='door'?(n.o.broken?'ESCO&shy;RAR':'PORTA'):n.kind==='win'?'JANELA':n.kind==='cont'?'ABRIR':'ESCON&shy;DER';
function setLeaf(o,on){const i=SOLIDS.indexOf(o);if(on&&i<0)SOLIDS.push(o);if(!on&&i>=0)SOLIDS.splice(i,1)}
function setBlock(o,on){const i=SOLIDS.indexOf(o);if(on&&i<0)SOLIDS.push(o);if(!on&&i>=0)SOLIDS.splice(i,1);
  const j=OCC.indexOf(o);if(on&&j<0)OCC.push(o);if(!on&&j>=0)OCC.splice(j,1)}
function toggleDoor(d){
  if(d.broken){tip('A porta foi arrombada.',2);return}
  P.nSpike=Math.max(P.nSpike||0,.5);
  d.open=!d.open;setBlock(d.box,!d.open);for(const o of d.obox)setLeaf(o,d.open);const dp={x:d.x,y:1.2,z:d.z,ref:3};
  if(!playBuf(d.open?'dopen':'dclose',1.1,dp,rand(.92,1.05))){creak();if(!d.open)thud(95,.4,dp,.12)}
}
function toggleWin(w){P.nSpike=Math.max(P.nSpike||0,.35);w.open=!w.open;const j=OCC.indexOf(w.occ);if(!w.open&&j<0)OCC.push(w.occ);if(w.open&&j>=0)OCC.splice(j,1);
  const wp={x:w.x,y:1.5,z:w.z,ref:2.5};if(!playBuf(w.open?'dopen':'dclose',.7,wp,rand(1.3,1.45))){creak();if(!w.open)thud(120,.25,wp,.08)}}
function bangAt(x,z){const p={x,y:1.2,z,ref:5,roll:1};playBuf('dclose',.9,p,rand(.75,.9));thud(55,1,p,.4);burst('lowpass',1100,.9,.3,p);burst('highpass',1800,.45,.4,p)}
function act(){
  if(state!=='play')return;
  if(P.closet){const c=P.cl;P.closet=false;P.x=c.x;P.z=c.z+c.dir*(c.exit||1.05);P.h=1.7;c.openT=.7;creak();return}
  /* com o curativo na mão e nada para interagir por perto, E faz o curativo */
  if(P.sel==='med'&&P.meds&&P.hp<100){const n=nearestInteract();if(!n||!interText(n)){startHeal();return}}
  const n=nearestInteract();if(!n)return;
  if(n.kind==='item'){takeItem(n.o);return}
  if(n.kind==='door'){if(n.o.broken){P.prop=.001;P.propD=n.o;P.crouch=false;tip('Escorando a porta...',1);return}toggleDoor(n.o);return}
  if(n.kind==='win'){toggleWin(n.o);return}
  if(n.kind==='cont'&&n.o.locked){if(!P.key){burst('bandpass',1600,.15,.08,{x:n.o.x,y:n.o.y0+1,z:n.o.z,ref:2});P.know.lock=true;think('lock0','Trancado com cadeado. Deve ter uma chave por aí.',3);return}
    n.o.locked=false;if(n.o.pad)n.o.pad.visible=false;burst('highpass',2500,.2,.1,0);think('lock1','A chave serviu!',2)}
  if(n.kind==='cont'){const c=n.o;c.open=!c.open;const pos={x:c.x,y:c.y0+.6,z:c.z,ref:2};
    if(c.kind==='drawer')burst('lowpass',380,.18,.28,pos);else if(c.kind==='locker'){burst('bandpass',1300,.12,.12,pos);thud(160,.25,pos,.06)}else creak();
    if(c.open){c.seen=1;const it=c.item;if(!it||it.taken)think(null,pick(['Vazio.','Nada aqui.','Só poeira.']),1.6);
      else if(tooEarly(it)){markSeen(it);think(null,SEENMSG[it.type],3);tip('Marcado no mapa (M).',2.4)}
      else think(null,({med:'Um curativo. Isso vai servir.',key:'Uma chavinha... de algum cadeado.',batt:'Pilhas! A lanterna agradece.',spray:'Spray de urso. Melhor que nada.',
        carbat:'Uma bateria de carro! É disso que eu preciso.',can:it.size==='bottle'?'Uma garrafa com gasolina.':'Gasolina!'})[it.type]||'Tem alguma coisa aqui.',2.2)}
    return}
  if(n.kind==='tree'){if(!P.axe){think('tree0','Pesada demais pra mover. Preciso de um machado.',3);return}if(!P.chop){P.chop=.001;P.crouch=false}return}
  if(n.kind==='hood'){if(!HOOD.open){HOOD.open=true;const pp={x:CARX+2,y:1,z:ROADZ,ref:3};burst('bandpass',520,.35,.12,pp,4);thud(90,.25,pp,.05);
      setTimeout(()=>{if(!HOOD.open)return;if(!P.batIn){P.know.bat=true;talk('batseen',['A bateria tá estufada, vazando ácido...','Morreu de vez. Preciso arrumar outra.','Sozinho aqui na estrada não resolvo isso. Deve ter alguma casa ou galpão por perto... alguém aqui tinha carro.']);setObj()}else think('hoodok','Bateria nova no lugar. O motor parece inteiro.',2.6)},900);return}
    if(P.batCar&&!P.batIn){P.install=.001;P.crouch=false;CAR.updateMatrixWorld(true);P.instFrom=CAR.worldToLocal(fpBat.getWorldPosition(new THREE.Vector3()));return}
    HOOD.open=false;setTimeout(()=>thud(70,.55,{x:CARX+2,y:1,z:ROADZ,ref:4},.08),420);return}
  if(n.kind==='fuel'){if(P.can){P.know.fuel=true;setObj();P.refuel=.001;P.crouch=false;Wo.heardFuel=false;tip('Abastecendo...',1);fuelSrc=playBuf('fuel',.5,{x:CARX-1.3,y:.8,z:ROADZ+.9,ref:3},1)}else tip(P.know.fuel?'Preciso de um galão de gasolina.':'A tampa do tanque.',2);return}
  if(n.kind==='car'&&P.batCar){tip('A bateria vai debaixo do capô.',2.2);return}
  if(n.kind==='car'&&P.can&&!escReady()){tip('O tanque fica atrás, do lado direito.',2.2);return}
  if(n.kind==='car'&&!escReady()){tryStart();return}
  if(n.kind==='car'){startEscape();return}
  const c=n.o;
  {
    P.closet=true;P.cl=c;P.crouch=false;P.x=c.x;P.lean=0;P.z=c.z+c.dir*.08;P.yaw=c.yaw;P.pitch=-.05;c.openT=.7;creak();
    tip(P.light?'Apague a lanterna. A luz vaza pelas frestas.':'Fique quieto. Se ele chegar perto, prenda a respiração.',4);
  }
}
