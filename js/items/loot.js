/* SORTEIO DOS ITENS: a cada partida balas, curativos e sprays trocam de móvel, e galões e pilhas trocam de lugar (a espingarda não muda) */
/* posição de cada item apoiado na prateleira/fundo certo de cada móvel (y = altura da superfície em coordenadas do móvel) */
function itemSpot(c,p){const big=p.type==='carbat'||(p.type==='can'&&p.size!=='bottle'),g=p.g;g.scale.setScalar(p.type==='can'?FUELSZ[p.size||'full'].sc:1);g.rotation.set(0,0,0);
  let x=0,y=0,z=0,ry=0;
  switch(c.kind){
    case 'cab':y=big?.105:.795;x=big?0:rand(-.17,.17);z=big?.05:.08;/* mais perto da porta, à vista */ry=big?rand(-.15,.15):rand(-.5,.5);break;
    case 'wall':y=.296;x=rand(-.07,.07);z=0;ry=rand(-.2,.2);break;
    case 'drawer':y=-.0825;x=rand(-.14,.14);z=0;ry=rand(-.3,.3);break;
    case 'locker':y=big?.06:.91;x=big?0:rand(-.08,.08);z=big?.04:.07;ry=big?rand(-.1,.1):rand(-.4,.4);break;
    case 'crate':y=.05;x=rand(-.14,.14);z=0;ry=rand(-.25,.25);
      /* o galão não cabe em pé no baú: vai deitado */
      if(p.type==='can'&&p.size!=='bottle'){const k=FUELSZ[p.size].sc;g.rotation.z=Math.PI/2;y=.05+.17*k;x=.25*k;ry=0}break}
  g.position.set(x,y,z);g.rotation.y=ry;
  c.g.updateMatrixWorld(true);const wp=new THREE.Vector3();g.getWorldPosition(wp);p.x=wp.x;p.z=wp.z;p.fy=c.base;p.hy=wp.y-c.base+(p.type==='can'&&p.size!=='bottle'?(c.kind==='crate'?.05:.25*FUELSZ[p.size].sc):.06);p.cont=c;c.item=p}
function shuffleItems(){
  const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  for(const p of pickups)if(p.type==='can'){const r=FUELSZ[p.size||'full'].amt;p.amt=Math.round(rand(r[0],r[1]))}
  const isBig=p=>p.type==='carbat'||(p.type==='can'&&p.size!=='bottle');
  const BIG=['can','carbat'],items=sh(pickups.filter(p=>!p.fixed&&['bullet','med','spray','key','batt','can','carbat'].includes(p.type))).sort((a,b)=>isBig(b)-isBig(a));
  /* o armário do machado fica sempre fora do sorteio, mesmo destrancado: ao recomeçar, a chave poderia cair dentro dele e ficar presa */
  const open=CONTS.filter(c=>c!==LOCKER),free=sh([...open]);for(const c of open)c.item=null;
  /* itens de missão vão longe do carro (onde o jogador começa): bateria e chave sempre entre os móveis mais distantes,
     galão cheio entre os mais distantes da metade de cima; o resto continua espalhado ao acaso */
  const FAR={carbat:.35,key:.4},far=p=>FAR[p.type]||(p.type==='can'&&p.size==='full'?.6:0),dCar=c=>Math.hypot(c.x-CARX,c.z-ROADZ);
  items.sort((a,b)=>(far(b)>0)-(far(a)>0)||isBig(b)-isBig(a));
  items.forEach(p=>{const big=isBig(p),fits=c=>!big||['cab','locker'].includes(c.kind)||(c.kind==='crate'&&p.size!=='full');/* o galão cheio deitado não cabe no baú raso */
    let i=-1;const f=far(p);
    if(f){const cand=free.filter(fits).sort((a,b)=>dCar(b)-dCar(a)),pick=cand[Math.floor(Math.random()*Math.max(1,Math.ceil(cand.length*f)))];i=pick?free.indexOf(pick):-1}
    else i=free.findIndex(fits);
    if(i<0){console.warn('sem móvel para',p.type);return}
    const c=free.splice(i,1)[0],par=c.carry||c.g;par.add(p.g);itemSpot(c,p);
  });
  const w=(B,i)=>B.wings&&B.wings[i]?{x:B.wings[i].x,z:B.wings[i].z}:null;
}
shuffleItems();
