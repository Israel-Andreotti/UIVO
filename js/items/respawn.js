/* REPOSIÇÃO GRADUAL DE ITENS: quando o jogador fica sem um recurso e precisa dele (vida baixa sem curativo, lanterna fraca sem pilha,
   sem pedras), depois de um tempo o item volta a aparecer, longe dele e fora de vista: dentro de um móvel fechado, ou um monte de
   pedras no chão. Nunca mais de um de cada por vez, e com intervalo entre uma reposição e outra.
   Móveis deixados abertos fecham sozinhos depois de um tempo longe do jogador, e voltam a valer para a reposição. */
let RESP={};
function respawnReset(){RESP={}}
function respawnInCont(type,need){
  const r=RESP[type]=RESP[type]||{t:0,cd:0};r.cd=Math.max(0,r.cd-1);
  if(!need){r.t=0;return}
  if(pickups.some(p=>p.type===type&&!p.taken))return;            /* ainda tem um no mapa esperando */
  r.t+=1;if(r.t<(type==='med'?35:25)||r.cd>0)return;            /* precisa estar precisando há um tempo */
  const p=pickups.find(q=>q.type===type&&q.taken);if(!p)return;
  const cand=CONTS.filter(c=>c!==LOCKER&&!c.open&&!c.item&&Math.hypot(c.x-P.x,c.z-P.z)>14&&inB(c.x,c.z)!==P.bi)
    .sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));
  if(!cand.length)return;const c=cand[Math.floor(Math.random()*Math.min(4,cand.length))];
  p.taken=false;p.g.visible=true;if(p.glow)p.glow.material.opacity=0;(c.carry||c.g).add(p.g);itemSpot(c,p);
  r.t=0;r.cd=type==='med'?120:90;
  think('resp'+type,type==='med'?'Eu preciso me cuidar... deve ter mais curativo em algum armário por aí.':'A lanterna tá morrendo. Alguém por aqui devia guardar pilha em alguma gaveta.',3.4)}
function respawnRocks(need){
  const r=RESP.rock=RESP.rock||{t:0,cd:0};r.cd=Math.max(0,r.cd-1);
  if(!need){r.t=0;return}
  if(pickups.some(p=>p.type==='rock'&&!p.taken&&Math.hypot(p.x-P.x,p.z-P.z)<30))return;
  r.t+=1;if(r.t<20||r.cd>0)return;
  const piles=pickups.filter(p=>p.type==='rock'&&p.taken).map(p=>({p,d:Math.hypot(p.x-P.x,p.z-P.z)})).filter(o=>o.d>10&&o.d<35&&!los(P.x,P.z,o.p.x,o.p.z)||o.d>18&&o.d<35);
  if(!piles.length)return;const o=piles[Math.floor(Math.random()*piles.length)];o.p.taken=false;o.p.g.visible=true;r.t=0;r.cd=60}
/* roda uma vez por segundo */
let respAcc=0;
function itemDirector(dt){if(state!=='play')return;respAcc+=dt;if(respAcc<1)return;respAcc=0;seenRemind();
  respawnInCont('med',!P.meds&&P.hp<60);
  respawnInCont('batt',!P.cells&&P.batt<35);
  respawnRocks(!P.rocks);
  /* móvel deixado aberto fecha sozinho depois de uns 2 minutos com você longe e sem estar olhando (o vento bate a porta) */
  for(const c of CONTS){if(!c.open){c.awayT=0;continue}const d=Math.hypot(c.x-P.x,c.z-P.z);
    if(d>18&&(P.bi<0||inB(c.x,c.z)!==P.bi)&&(d>30||!los(P.x,P.z,c.x,c.z)))c.awayT=(c.awayT||0)+1;else c.awayT=0;
    if(c.awayT>=120){c.open=false;c.awayT=0}}}
