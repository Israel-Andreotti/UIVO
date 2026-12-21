/* item na mão: a rodinha do mouse troca, o clique usa (as teclas F, G e H continuam funcionando) */
/* só 3 espaços: cada tipo de item ocupa um (balas, chave e machado não ocupam; galão e bateria vão nas mãos) */
const SLOTN=3,SLOTID={gun:'sGun',rock:'sRock',spray:'sSpray',med:'sMed',cell:'sCell'};
const HAS=k=>k==='gun'?!!P.gun:k==='rock'?P.rocks>0:k==='spray'?P.spray>0:k==='med'?P.meds>0:k==='cell'?P.cells>0:false;
function slotsSync(){P.slots=(P.slots||[]).filter(HAS);for(const k of Object.keys(SLOTID))if(HAS(k)&&!P.slots.includes(k))P.slots.push(k);if(!P.slots.includes(P.sel)&&P.slots.length)P.sel=P.slots[0]}
const canTake=k=>{slotsSync();return P.slots.includes(k)||P.slots.length<SLOTN};
const SELS=()=>{slotsSync();return P.slots.length?P.slots:['gun']};
const selOk=k=>k==='light'||(k==='gun'&&P.gun)||(k==='rock'&&P.rocks)||(k==='med'&&P.meds)||(k==='spray'&&P.spray)||(k==='cell'&&P.cells);
function useSel(){const k=P.sel||'gun';
  if(!selOk(k)){tip(k==='gun'?'Mãos vazias. Pegue pedras, spray ou curativos para usar aqui.':k==='rock'?'Sem pedras. Procure no chão, perto da estrada e das casas.':k==='spray'?'Sem spray de urso. Procure nas gavetas e caixas.':k==='cell'?'Sem pilhas reserva. Procure nas gavetas e armários.':'Sem curativos. Procure nos armários.',2);return}
  if(k==='gun')shoot();else if(k==='light')toggleLight();else if(k==='rock')throwRock();else if(k==='med')startHeal();else if(k==='spray')useSpray();else if(k==='cell')useCell()}
function useCell(){if(!P.cells){tip('Sem pilhas reserva.',1.6);return}if(P.batt>=97){tip('A lanterna já está com carga cheia.',1.8);return}
  P.cells--;P.batt=100;burst('highpass',2400,.06,.2,0);setTimeout(()=>burst('highpass',1800,.05,.25,0),220);tip('Pilha trocada',1.6);setObj()}
/* rodinha (ou 1–5) troca o espaço selecionado */
/* a rodinha pula os espaços vazios; se não tiver nada, fica parado */
const selStep=d=>{const SEL=SELS();let i=SEL.indexOf(P.sel||'gun');if(i<0)i=0;for(let k=0;k<SEL.length;k++){i=(i+d+SEL.length)%SEL.length;if(selOk(SEL[i])){if(SEL[i]!==(P.sel||'gun')){P.sel=SEL[i];P.selT=time;click()}return}}};
let wheelAcc=0,wheelT=0;
document.addEventListener('wheel',e=>{if(state!=='play')return;e.preventDefault();const now=performance.now();if(now-wheelT>250)wheelAcc=0;
  let d=e.deltaY||e.deltaX||0;if(e.deltaMode===1)d*=40;else if(e.deltaMode===2)d*=400;wheelAcc+=d;
  /* um passo por 'clique' da roda; touchpad precisa rolar um pouco mais e há um intervalo mínimo entre trocas */
  if(Math.abs(wheelAcc)<45||now-wheelT<110)return;selStep(wheelAcc>0?1:-1);wheelAcc=0;wheelT=now},{passive:false});
addEventListener('keydown',e=>{if(state!=='play')return;const di={Digit1:0,Digit2:1,Digit3:2}[e.code];const n=di!==undefined?SELS()[di]:null;if(n&&selOk(n)){P.sel=n;P.selT=time;click()}if(e.code==='KeyR')useCell();if(e.code==='KeyQ')dropItem()});
