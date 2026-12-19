const GUNITEM={gun:true};
function nearestItem(){
  if(P.closet)return null;
  let best=null,bd=1.9;for(const p of pickups){if(p.taken)continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<bd){bd=d;best=p}}
  return best;
}
const itemName=it=>it.gun?'a espingarda':(it.type==='bullet'?'a bala de prata':it.type==='can'?'o galão de gasolina':it.type==='rock'?'as pedras':it.type==='med'?'o curativo':it.type==='spray'?'o spray de urso':it.type==='carbat'?'a bateria do carro':it.type==='key'?'a chave':it.type==='axe'?'o machado':it.type==='note'?'o bilhete':'a pilha');
/* ITENS ANTES DA HORA: gasolina, bateria do carro e chave só podem ser pegos depois que o personagem descobre que precisa deles.
   Antes disso ele só repara neles, e o lugar fica marcado no mapa (M); quando descobrir a necessidade, ele lembra onde viu. */
const NEEDKNOW={can:()=>P.know.fuel,carbat:()=>P.know.bat,key:()=>P.know.lock};
const SEENMSG={can:'Gasolina. Não preciso disso agora... mas é bom saber onde tem.',carbat:'Uma bateria de carro. Agora não serve pra nada... vou lembrar daqui.',key:'Uma chavinha. Não sei do que é... vou deixar aqui por enquanto.'};
const tooEarly=p=>NEEDKNOW[p.type]&&!NEEDKNOW[p.type]();
function markSeen(p){P.spot=P.spot||[];if(!P.spot.includes(p))P.spot.push(p)}
const itemPos=p=>p.cont?{x:p.cont.x,z:p.cont.z}:{x:p.x,z:p.z};
function placeName(q){const b=inB(q.x,q.z);if(b>=0){const n=BUILDS[b].name.toLowerCase();return (/^ruínas/.test(n)?'nas ':/^(celeiro|galpão)/.test(n)?'no ':'na ')+n}
  if(Math.hypot(q.x-CAMP.x,q.z-CAMP.z)<12)return 'no acampamento';if(Math.abs(q.z-ROADZ)<12)return 'perto da estrada';return 'no mato'}
/* quando descobre que precisa, lembra de onde viu */
function seenRemind(){P.reminded=P.reminded||{};for(const t of['can','carbat','key']){if(P.reminded[t]||!NEEDKNOW[t]())continue;
  const p=(P.spot||[]).find(q=>q.type===t&&!q.taken);if(!p)continue;P.reminded[t]=1;const w=placeName(itemPos(p));
  think('rem'+t,(t==='can'?'Eu vi gasolina ':t==='carbat'?'Eu vi uma bateria de carro ':'Aquela chavinha que eu vi ')+w+'. Tá marcado no mapa.',4)}}
function takeItem(it){
  {const k=it.gun?'gun':{rock:'rock',spray:'spray',med:'med',batt:'cell'}[it.type];if(k&&!canTake(k)){tip('Mochila cheia: só cabem 3 tipos de item. Largue algo com Q ou abra a mochila (Tab).',3);burst('lowpass',300,.12,.1,0);return}}
  if(it.gun){
    P.gun=true;WALLGUN.visible=false;chime();creak();say('Espingarda',1.6);think('gun',P.ammo?'Balas de prata servem nela. Ainda bem.':'Descarregada. Preciso de munição.',3);
    setObj();return}
  const p=it;
  /* o bilhete vai para a mochila (dá pra reler lá) e some do lugar */
  if(tooEarly(p)){markSeen(p);think('early'+p.type,SEENMSG[p.type],3.2);tip('Marcado no mapa (M).',2.4);return}
  if(p.type==='note'){p.taken=true;p.g.visible=false;showNote(p.note);return}
  if(p.type==='carbat'){if(P.can){tip('Você já está carregando um galão. Deixe no carro primeiro.',2.5);return}
    p.taken=true;p.g.visible=false;P.batCar=true;P.batP=p;burst('lowpass',300,.3,.2,0);think('bat1','Pesada... mas deve servir no carro.',3);tip('Leve até o carro.',3);setObj();return}
  if(p.type==='key'){p.taken=true;p.g.visible=false;P.key=true;burst('highpass',3200,.12,.08,0);think('key1','Uma chavinha de cadeado... do Seu Tonho?',3);setObj();return}
  if(p.type==='axe'){p.taken=true;p.g.visible=false;P.axe=true;burst('lowpass',500,.25,.2,0);think('axe1','Um machado. Dá pra abrir caminho na estrada.',3);setObj();return}
  if(p.type==='spray'){p.taken=true;p.g.visible=false;P.spray=(P.spray||0)+(p.uses||3);P.sel='spray';burst('highpass',1800,.12,.15,0);
    tip('Spray de urso: 3 jatos. Selecione com 4 ou a rodinha e clique perto dele.',4);think('spray1','Spray de urso... de perto, isso deve espantar aquela coisa.',3);setObj();return}
  if(p.type==='med'){if((P.meds||0)>=3){tip('Você já carrega 3 curativos.',2);return}
    p.taken=true;p.g.visible=false;P.meds=(P.meds||0)+1;burst('highpass',1800,.12,.15,0);
    tip(isTouch?'Toque em CURAR para usar quando estiver ferido.':'Aperte H para usar quando estiver ferido.',3.2);think('med1','Curativo. Vou guardar pra quando precisar.',2.8);setObj();return}
  if(p.type==='rock'){if(P.rocks>=4){tip('Seus bolsos já estão cheios de pedras.',2);return}
    p.taken=true;p.g.visible=false;P.rocks=Math.min(4,(P.rocks||0)+(p.n||2));burst('highpass',1500,.15,.12,0);
    tip(isTouch?'Toque em JOGAR para atirar uma pedra longe e atrair o bicho.':'Aperte G para atirar uma pedra longe e atrair o bicho.',3.5);think('rock1','Se eu jogar isso longe, ele vai atrás do barulho.',3);setObj();return}
  if(p.type==='can'){if(P.batCar){tip('Você está carregando a bateria. Leve ao carro primeiro.',2.5);return}if(P.can){tip('Você já está carregando gasolina. Leve ao carro primeiro.',2);return}
    p.taken=true;p.g.visible=false;P.can=true;P.canP=p;P.idleT=0;P.cans=(P.cans||0)+1;think(null,P.cans===1?(P.know.fuel?'Gasolina! Agora levar até o carro, sem fazer barulho.':'Gasolina... vai que o problema do carro é esse.'):p.size==='bottle'?'Uma garrafa só... mas cada gota ajuda.':p.size==='half'?'Pela metade. Melhor que nada.':'Esse tá cheio. Pro carro.',3.2);burst('lowpass',500,.35,.4,0);say(canName(p),1.4);
    tip(p.size==='bottle'?'Leve até o carro na estrada.':'Leve até o carro na estrada. Carregando, você anda mais devagar.',3.5);setObj();return}
  p.taken=true;p.g.visible=false;chime();
  if(p.type==='batt'){P.cells=(P.cells||0)+1;tip(isTouch?'Pilha guardada no inventário.':'Pilha guardada. Aperte R (ou 5) para trocar quando quiser.',2.6);return}
  P.bullets=Math.min(5,P.bullets+1);P.ammo++;Wo.grace=0;think('bul1',P.gun?'Bala de prata... alguém aqui sabia o que é essa coisa.':'Uma bala de prata? Preciso de uma arma pra isso.',3.4);
  say('+1 bala',1.4);
  tip(P.gun?['Uma bala de prata. Um tiro. Não desperdice.','Ele está mais perto agora.','Algo estalou atrás de você.','Ele sabe o que você está fazendo.','Agora a caça é você.'][P.bullets-1]
    :'Guardou no bolso. Sem uma arma, ela não serve de nada.',3.5);
  if(P.bullets===5&&!Wo.enraged){Wo.enraged=true;Wo.state='investigate';Wo.target={x:P.x,z:P.z}}
  setObj();
}
