/* Q larga no chão: primeiro o que está nas mãos (galão ou bateria do carro), senão uma unidade do item selecionado */
function dropSpot(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(const r of[.8,.55,.35]){const x=P.x+fx*r,z=P.z+fz*r;if(!SOLIDS.some(o=>o.top===undefined&&Math.abs(o.x-x)<o.hx+.15&&Math.abs(o.z-z)<o.hz+.15))return{x,z}}return{x:P.x,z:P.z}}
function placeDrop(p,x,z){p.taken=false;p.cont=null;p.hy=undefined;if(p.g.parent!==scene)scene.add(p.g);p.x=x;p.z=z;p.fy=P.bi>=0?P.y:groundAt(x,z);p.g.position.set(x,p.fy,z);p.g.rotation.set(0,rand(0,6.28),0);p.g.visible=true}
function dropItem(kind){if((state!=='play'&&state!=='inv')||P.closet||P.ladder)return;if(P.refuel>0||P.install>0||P.chop>0||P.heal>0||P.prop>0){tip('Termine o que está fazendo primeiro.',1.6);return}
  const s=dropSpot();
  if((!kind||kind==='can')&&P.can&&P.canP){const _bt=P.canP.size==='bottle';placeDrop(P.canP,s.x,s.z);P.canP.g.scale.setScalar(FUELSZ[P.canP.size||'full'].sc);P.can=false;P.canP=null;thud(110,.3,{x:s.x,y:.3,z:s.z,ref:3},.06);P.nSpike=Math.max(P.nSpike||0,.3);tip(_bt?'Garrafa largada':'Galão largado',1.4);setObj();return}
  if((!kind||kind==='carbat')&&P.batCar&&P.batP){placeDrop(P.batP,s.x,s.z);P.batCar=false;P.batP=null;thud(80,.45,{x:s.x,y:.3,z:s.z,ref:3},.08);P.nSpike=Math.max(P.nSpike||0,.4);tip('Bateria largada',1.4);setObj();return}
  const k=kind||P.sel||'gun';let g=null,type=k,extra={};
  if(k==='med'&&P.meds>0){P.meds--;g=makeMed()}
  else if(k==='cell'&&P.cells>0){P.cells--;g=makeCell();type='batt'}
  else if(k==='spray'&&P.spray>0){extra.uses=P.spray;P.spray=0;g=makeSpray()}
  else if(k==='rock'&&P.rocks>0){P.rocks--;extra.n=1;g=new THREE.Group();const m=new THREE.Mesh(pebG,pebM);m.position.y=.06;g.add(m)}
  if(!g){tip(k==='gun'?'A espingarda fica com você.':'Nada para largar.',1.6);return}
  scene.add(g);const p=Object.assign({g,type,x:0,z:0,fy:0,dyn:true},extra);pickups.push(p);placeDrop(p,s.x,s.z);
  click();tip({med:'Curativo largado',batt:'Pilha largada',spray:'Spray largado',rock:'Pedra largada'}[type],1.4);
  if(!selOk(P.sel))selStep(1);if(state==='inv')bagRender()}
