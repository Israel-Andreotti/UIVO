/* VISTORIA (estilo Alien: Isolation): quando perde o rastro, ele não sabe onde você está. Monta uma lista curta de esconderijos
   perto da última pista e confere um por um: chega, fareja de frente e só então se abaixa para olhar lá dentro.
   Se for o seu, é preciso recuar da porta (S) e prender a respiração (Espaço) enquanto ele olha.
   Wo.hunt={list,i,ph,t,T,fake,know}   fases (ph): go (andando até lá), front (farejando de pé), peek (olhando lá dentro) */
const HIDEK={closet:'armário',bush:'moita',corn:'milharal'};
/* onde o jogador está escondido agora (ou null) */
function hidePlace(){if(!P.hidden)return null;if(P.closet)return{kind:'closet',ref:P.cl};
  const b=bushes.find(b=>Math.hypot(b.x-P.x,b.z-P.z)<1.35);return b?{kind:'bush',ref:b}:{kind:'corn',ref:null}}
/* ele aprende: quanto mais você repete um tipo de esconderijo, mais cedo ele olha esse tipo e mais vezes ele volta para conferir */
const learned=k=>Math.min(4,Math.max(0,((P.hideN&&P.hideN[k])||0)-1));
const freeAt=(x,z)=>{const k=cellOf(x,z);return k>=0&&!NG.g[k]};
/* ele olha por uma das folhas (o batente do meio taparia o rosto dele) */
function closetPlace(c){const s=Math.random()<.5?-.4:.4;return{kind:'closet',ref:c,x:c.x,z:c.z,sx:c.x+s,sz:c.z+c.dir*2.42}}
/* lugar a ~1,9 m do ponto, de preferência do lado de onde ele já vem, no mesmo cômodo e sem parede no meio */
function openPlace(kind,ref,x,z){const a0=Math.atan2(Wo.x-x,Wo.z-z),b=inB(x,z);
  for(let i=0;i<12;i++){const a=a0+(i%2?1:-1)*Math.ceil(i/2)*.52,sx=x+Math.sin(a)*1.9,sz=z+Math.cos(a)*1.9;
    if(freeAt(sx,sz)&&inB(sx,sz)===b&&!OCC.some(w=>segBox(x,z,sx,sz,w)))return{kind,ref,x,z,sx,sz}}
  return null}
function lookPlace(cx,cz){const b=inB(cx,cz);for(let i=0;i<14;i++){const a=rand(0,6.28),r=rand(2.2,6),x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
    if(inB(x,z)===b&&freeAt(x,z))return{kind:'look',x:x+Math.cos(a)*2,z:z+Math.sin(a)*2,sx:x,sz:z}}
  return null}
function huntPlaces(cx,cz){
  const b=inB(cx,cz),c=[],add=(p,w)=>{if(p)c.push({p,s:Math.hypot(p.x-cx,p.z-cz)*.6+rand(0,6)+(w||0)-learned(p.kind)*1.6})};
  for(const q of CLOSETS){const qb=inB(q.x,q.z),dd=Math.hypot(q.x-cx,q.z-cz);if(b>=0?qb===b:(dd<12&&!sealed(BUILDS[qb])))add(closetPlace(q),b>=0?0:3)}
  for(const q of bushes){const dd=Math.hypot(q.x-cx,q.z-cz);if(dd<11&&inB(q.x,q.z)===b)add(openPlace('bush',q,q.x,q.z))}
  if(b<0&&cx>CORN.x0-6&&cx<CORN.x1+6&&cz>CORN.z0-6&&cz<CORN.z1+6)for(let i=0;i<2;i++){const x=clamp(cx+rand(-3.5,3.5),CORN.x0+.8,CORN.x1-.8),z=clamp(cz+rand(-3.5,3.5),CORN.z0+.8,CORN.z1-.8);add(openPlace('corn',null,x,z))}
  const n=Math.min(4,2+(learned('closet')+learned('bush')+learned('corn')>2?1:0)+(isLate()||(P.deaths||0)>1?1:0));
  c.sort((u,v)=>u.s-v.s);const list=c.slice(0,n).map(u=>u.p);
  /* com poucos esconderijos por perto, ele também para e olha em volta */
  for(let i=list.length;i<2;i++){const l=lookPlace(cx,cz);if(l)list.splice(Math.random()<.6?0:list.length,0,l)}
  return list}
function huntStart(cx,cz){const list=huntPlaces(cx,cz);if(!list.length)return false;
  Wo.state='hunt';Wo.hunt={list,i:0,ph:'go',t:0,T:0,fake:false,know:false};Wo.path=null;Wo.circle=null;Wo.search=0;Wo.bored=0;Wo.sniffSum=0;Wo.leaveT=0;return true}
/* chamado quando o jogador acaba de se esconder: conta o hábito e vê se ele estava olhando bem na hora */
function onHide(){const h=hidePlace();if(!h)return;const on=Wo.state==='chase'||Wo.state==='investigate'||Wo.state==='hunt';
  if(on){P.hideN=P.hideN||{};const n=P.hideN[h.kind]=(P.hideN[h.kind]||0)+1;
    if(n===3)think('learn'+h.kind,h.kind==='closet'?'Armário de novo... ele tá começando a aprender.':h.kind==='bush'?'Moita de novo... ele vai começar a olhar nelas.':'De novo no milharal... ele já conhece esse truque.',3.2)}
  if(Wo.state==='chase'&&time-Wo.lastSeen<.5&&Math.hypot(Wo.x-P.x,Wo.z-P.z)<16&&h.ref){
    const p=h.kind==='closet'?closetPlace(h.ref):openPlace('bush',h.ref,h.ref.x,h.ref.z);if(!p)return;
    Wo.state='hunt';Wo.hunt={list:[p],i:0,ph:'go',t:0,T:0,fake:true,know:true};Wo.path=null;think('sawhide','Ele me viu entrar aqui!',2.2)}}
/* o esconderijo que ele está conferindo é o do jogador? */
function huntOnPlayer(){const H=Wo.hunt;if(!H||Wo.state!=='hunt'||H.ph==='go'||!P.hidden)return false;const p=H.list[H.i];
  return p.kind==='closet'?P.closet&&P.cl===p.ref:p.kind!=='look'&&!P.closet&&Math.hypot(P.x-p.x,P.z-p.z)<1.7}
function huntLeave(){Wo.state='wander';Wo.hunt=null;Wo.path=null;Wo.circle=null;Wo.search=0;Wo.bored=0;Wo.sniffSum=0;Wo.leaveT=25;Wo.grace=Math.max(Wo.grace,4);
  Wo.circleCd=Math.max(Wo.circleCd||0,35);Wo.watchCd=Math.max(Wo.watchCd||0,25);Wo.target=randPoint(true);if(P.hidden)think('bored','Ele desistiu... tá indo embora.',2.6)}
function huntNext(){const H=Wo.hunt;H.i++;H.ph='go';H.t=0;Wo.path=null;if(H.i>=H.list.length||H.T>55)huntLeave()}
/* um passo da vistoria: devolve para onde ir e em que velocidade */
function huntStep(dt,aggro){
  const H=Wo.hunt,p=H.list[H.i],at={spd:0,tx:p.kind==='closet'?p.sx:p.x,tz:p.z};H.t+=dt;H.T+=dt;
  if(H.ph==='go'){
    if(Math.hypot(p.sx-Wo.x,p.sz-Wo.z)<(H.know?.9:.55)){Wo.path=null;H.t=0;H.ph='front';
      if(H.know){if(huntOnPlayer())P.sus=1;else{H.know=false}}
      H.dur=p.kind==='look'?rand(1.3,2.2):p.again?.6:rand(1.5,2.4);return at}
    if(H.t>(H.know?9:16)){huntNext();return at}
    return{spd:H.know?5.6:(2.8+aggro*.4)*(p.kind==='look'&&H.fake?1.25:1),tx:p.sx,tz:p.sz}}
  Wo.path=null;
  /* acerta o pé devagar até ficar bem de frente */
  const k=Math.min(1,dt*3),np=moveCol({x:Wo.x,z:Wo.z},(p.sx-Wo.x)*k,(p.sz-Wo.z)*k,.45);Wo.x=np.x;Wo.z=np.z;
  if(H.ph==='front'){if(H.t>=H.dur){if(p.kind==='look')huntNext();else{H.ph='peek';H.t=0;H.dur=(p.kind==='closet'?rand(2.6,3.6):rand(2,2.8))*(p.again?.8:1)+Math.min(.7,aggro*.35);growl3(.3)}}return at}
  if(H.t>=H.dur){const mine=huntOnPlayer();
    if(p.kind==='closet'&&Math.random()<(mine?.35:.2)){bangAt(p.x,p.z+p.ref.dir*.5);p.ref.rattle=.5;if(mine){shake=Math.max(shake,.45);P.scare=1}}
    /* finge que foi embora e volta para olhar de novo */
    if(mine&&!H.fake&&Math.random()<.22+learned(p.kind)*.12+(isLate()?.12:0)){H.fake=true;const l=lookPlace(p.sx+(p.sx-p.x)*1.2,p.sz+(p.sz-p.z)*1.2);if(l)H.list.splice(H.i+1,0,l,{...p,again:true})}
    huntNext()}
  return at}
/* o quanto ele percebe do jogador escondido: devolve true quando é o esconderijo do jogador que está sendo conferido */
function huntSense(dt,moving,gasped){
  const H=Wo.hunt,on=huntOnPlayer(),lit=P.light;if(!on)return false;
  if(H.ph==='front'){P.sus+=dt*((P.hold?0:.08)+(lit?.9:0)+(moving?.5:0));return true}
  const back=P.closet&&P.lean>.6;let r=P.closet?(back?(P.hold?0:.42):(P.hold?.25:1.15)):(P.hold?.03:.9)+(moving?1:0);
  P.sus+=dt*(r+(lit?2:0));if(gasped)P.sus+=.6;return true}
