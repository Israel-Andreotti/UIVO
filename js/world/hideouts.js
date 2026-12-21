/* ESCONDERIJOS NO CAMINHO: ao longo das trilhas e da estrada, a cada ~17 m, aparece um lugar para se esconder,
   a poucos metros da trilha: moitas densas (agachado e parado ele não vê) e troncos ocos (funcionam como armário,
   com o QTE da respiração). Na beira da estrada há dois carros abandonados onde dá para entrar. */
{
const bg=new THREE.IcosahedronGeometry(1,1),bm=new THREE.MeshLambertMaterial({color:0x1a3322,map:TEX.needles});
const barkM=new THREE.MeshLambertMaterial({color:0x3a2c20,map:TEX.bark,side:THREE.DoubleSide}),darkM=new THREE.MeshBasicMaterial({color:0x050403});
/* tronco oco: casca por fora, madeira escura por dentro e anel de madeira apodrecida nas pontas, para a parede ter espessura */
const logOutM=new THREE.MeshLambertMaterial({color:0x3a2c20,map:TEX.bark}),logInM=new THREE.MeshLambertMaterial({color:0x2a1e14,map:TEX.bark,side:THREE.BackSide}),logCutM=new THREE.MeshLambertMaterial({color:0x33261a,side:THREE.DoubleSide});
const rustM=new THREE.MeshLambertMaterial({color:0x4a2f22}),glassM=new THREE.MeshLambertMaterial({color:0x0c1014,transparent:true,opacity:.75});
const HIDES=[];
const okSpot=(x,z,r)=>Math.hypot(x,z)<MAPR-8&&!nearBuild(x,z,r+1.5)&&Math.abs(z-ROADZ)>3.6+r*.5&&creekNear(x,z).d>CRW+1.5&&Math.hypot(x-CARX,z-ROADZ)>10
  &&!near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+r+.4)&&!SOLIDS.some(o=>Math.abs(o.x-x)<o.hx+r&&Math.abs(o.z-z)<o.hz+r)
  &&!HIDES.some(h=>Math.hypot(h.x-x,h.z-z)<7)&&!doorZone(x,z,.6);
function bushAt(x,z){const g=new THREE.Group();
  for(let k=0;k<6;k++){const m=new THREE.Mesh(bg,bm);const sc=rand(.6,.95);m.scale.set(sc*1.15,sc*.9,sc*1.15);m.position.set(rand(-.55,.55),.45+rand(0,.35),rand(-.55,.55));m.rotation.set(rand(0,3),rand(0,3),0);g.add(m)}
  g.position.set(x,groundY(x,z),z);scene.add(g);bushes.push({x,z})}
function bushClump(x,z){const a=rand(0,6.28);bushAt(x,z);bushAt(x+Math.cos(a)*1.7,z+Math.sin(a)*1.7);if(Math.random()<.5)bushAt(x+Math.cos(a+2)*1.6,z+Math.sin(a+2)*1.6)}
/* tronco oco deitado ao longo de z; a boca aberta fica do lado "dir" */
function hollowLog(x,z,dir){const gy=groundY(x,z),L=3.1,R=.72,g=new THREE.Group();g.position.set(x,gy,z);scene.add(g);
  const T=.1,cyl=new THREE.Mesh(new THREE.CylinderGeometry(R,R*1.05,L,14,1,true),logOutM);cyl.rotation.x=Math.PI/2;cyl.position.y=R*.82;g.add(cyl);
  const inn=new THREE.Mesh(new THREE.CylinderGeometry(R-T,R*1.05-T,L,14,1,true),logInM);inn.rotation.x=Math.PI/2;inn.position.y=R*.82;g.add(inn);
  /* depois de girar, a ponta +L/2 fica em z+ com raio R; a -L/2, em z- com raio R*1,05 */
  for(const e of[1,-1]){const r=e>0?R:R*1.05,ring=new THREE.Mesh(new THREE.RingGeometry(r-T,r,14),logCutM);ring.position.set(0,R*.82,e*L/2);g.add(ring)}
  const cap=new THREE.Mesh(new THREE.CircleGeometry(R*.9,14),darkM);cap.position.set(0,R*.82,-dir*(L/2-.03));cap.rotation.y=dir>0?0:Math.PI;g.add(cap);/* fundo tapado de terra/folhas */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(R*1.5,L),bm);floor.rotation.x=-Math.PI/2;floor.position.y=.14;g.add(floor);
  for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,rand(.6,1),5),barkM);s.position.set(rand(-.3,.3),R*1.82+.3,rand(-1,1));s.rotation.set(rand(-.5,.5),0,rand(-.5,.5));g.add(s)}
  solid(x,z,R*2,L,true);
  const lv=[new THREE.Group(),new THREE.Group()];lv.forEach(o=>g.add(o));
  CLOSETS.push({x,z,base:gy,label:'tronco oco',dir,yaw:dir<0?0:Math.PI,leaves:lv,openT:0,eye:.62,exit:L/2+.7,tx:x,tz:z+dir*(L/2-.2)});HIDES.push({x,z})}
/* carro abandonado na beira da estrada: entra pela porta do motorista e fica abaixado no banco */
function wreck(x,z,dir){const gy=groundY(x,z);
  /* cópia do modelo do carro do jogador, sem luzes nem efeitos, com pintura velha e enferrujada e meio afundado num lado */
  const tint=[0x3a2418,0x2a3034,0x3a3a2a][Math.floor(Math.random()*3)],matMap=new Map();
  const g=CAR.clone(true);g.userData={};
  const drop=[];g.traverse(o=>{if(o.isLight||o.isSprite||(o.material&&o.material.isMeshBasicMaterial&&!o.material.transparent&&o.material.color&&o.material.color.getHex()>0x404040))drop.push(o);
    if(o.isMesh&&o.material&&o.material.isMeshPhongMaterial&&o.material.color.getHex()===0x4a1414){if(!matMap.has(o.material)){const m=new THREE.MeshLambertMaterial({color:tint});matMap.set(o.material,m)}o.material=matMap.get(o.material)}
    if(o.isMesh)o.visible=o.visible});
  for(const o of drop)o.parent&&o.parent.remove(o);
  g.position.set(x,gy-.08,z);g.rotation.set(rand(-.05,.05),dir>0?-Math.PI/2:Math.PI/2,rand(-.04,.04));scene.add(g);
  solid(x,z,1.9,4.6,true);
  const dmy=[new THREE.Group(),new THREE.Group()];dmy.forEach(o=>g.add(o));
  CLOSETS.push({x,z,base:gy+.35,label:'carro abandonado',dir,yaw:dir<0?0:Math.PI,leaves:dmy,openT:0,eye:.85,exit:2.8,tx:x-1.05,tz:z});HIDES.push({x,z})}
/* nenhum ponto livre ao lado da trilha: procura um que só esteja bloqueado por árvores (no máximo duas) e as derruba.
   Sem isso, a mata densa engolia parte dos esconderijos. O ponto escolhido fica em CF. */
let CF=null;
function clearFor(px,pz,uz,ux,o0,o1,r){let best=null;
  for(let k=0;k<24;k++){const s=Math.random()<.5?-1:1,o=rand(o0,o1),x=px-uz*o*s,z=pz+ux*o*s,blk=near(x,z).filter(t=>Math.hypot(t.x-x,t.z-z)<t.r+r+.4);
    if(blk.length>2||blk.some(t=>t.rock||t.sap||!trees.includes(t)))continue;
    const tmp=blk.map(t=>(dropTree(t),t)),ok=okSpot(x,z,r);tmp.forEach(addTree);if(ok&&(!best||blk.length<best.blk.length))best={x,z,blk}}
  if(!best)return false;best.blk.forEach(dropTree);CF=best;return true}
/* anda pelas trilhas colocando um esconderijo a cada ~17 m, alternando moitas e troncos */
let kind=0;
const along=(pts,off0,off1,logEvery)=>{let acc=rand(6,12);
  for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],ax=a.x??a[0],az=a.z??a[1],bx=b.x??b[0],bz=b.z??b[1],L=Math.hypot(bx-ax,bz-az);if(!L)continue;
    const ux=(bx-ax)/L,uz=(bz-az)/L;let t=0;
    while(acc<=L-t){t+=acc;acc=rand(15,19);const px=ax+ux*t,pz=az+uz*t;
      for(let k=0;k<30;k++){const s=Math.random()<.5?-1:1,o=rand(off0,off1);let x=px-uz*o*s,z=pz+ux*o*s;
        const log=logEvery&&kind%logEvery===logEvery-1;
        if(!okSpot(x,z,log?1.8:1.6)){if(k<29||!clearFor(px,pz,uz,ux,off0,off1,log?1.8:1.6))continue;x=CF.x;z=CF.z;CF=null}
        if(log)hollowLog(x,z,Math.random()<.5?-1:1);else{bushClump(x,z);HIDES.push({x,z})}
        kind++;break}}
    acc-=L-t}};
for(const pts of TRAILPTS)along(pts,2.6,4.2,3);
along([{x:-(MAPR-10),z:ROADZ},{x:MAPR-10,z:ROADZ}],5,7,4);
for(const[x0,s]of[[-52*WS/2,1],[30*WS/2,-1],[75*WS/2,1]]){let put=false;for(let k=0;k<40&&!put;k++){const x=x0+rand(-12,12),z=ROADZ+s*rand(4.6,5.4);if(okSpot(x,z,2.4)){wreck(x,z,Math.random()<.5?-1:1);put=true}}
  /* margem tomada pelo mato: derruba até três árvores para o carro caber */
  for(let k=0;k<30&&!put;k++){const x=x0+rand(-12,12),z=ROADZ+s*rand(4.6,5.4),blk=near(x,z).filter(t=>Math.hypot(t.x-x,t.z-z)<t.r+2.8);
    if(blk.length>3||blk.some(t=>t.rock||t.sap||!trees.includes(t)))continue;blk.forEach(dropTree);if(okSpot(x,z,2.4)){wreck(x,z,Math.random()<.5?-1:1);put=true}else blk.forEach(addTree)}}
}
