/* furniture models (Kenney Furniture Kit, CC0) */
const FURN=[],BOXES=[];
/* caixas de papelão soltas: o jogador e o lobisomem chutam, elas deslizam, giram e batem nas paredes */
function updateBoxes(dt,running){
  const hitS=(x,z,r,y)=>SOLIDS.some(o=>!(o.top!==undefined&&y>=o.top-.08)&&!(o.bot!==undefined&&y+.3<o.bot)&&Math.abs(o.x-x)<o.hx+r&&Math.abs(o.z-z)<o.hz+r);
  for(const b of BOXES){b.hitT=Math.max(0,b.hitT-dt);
    for(const[ax,az,ay,rr,pw]of[[P.x,P.z,P.y,.33,running?3.4:P.crouch?1.1:2.2],[Wo.x,Wo.z,Wo.y||groundAt(Wo.x,Wo.z),.6,4.5]]){
      if(Math.abs(ay-b.y)>1)continue;const dx=b.x-ax,dz=b.z-az,d=Math.hypot(dx,dz)||.01,mn=rr+b.r;if(d>=mn)continue;
      const nx=dx/d,nz=dz/d,push=mn-d;if(!hitS(b.x+nx*push,b.z+nz*push,b.r,b.y)){b.x+=nx*push;b.z+=nz*push}
      const sp=Math.hypot(b.vx,b.vz);if(sp<pw){b.vx=nx*pw;b.vz=nz*pw;b.av=rand(-1,1)*pw*1.4;b.tilt=Math.min(.35,pw*.07)}
      if(b.hitT<=0&&pw>1.5){b.hitT=.4;if(ax===P.x)P.nSpike=Math.max(P.nSpike||0,.35);burst('lowpass',rand(380,620),.22,.12,{x:b.x,y:b.y+.2,z:b.z,ref:3},2)}}
    const sp=Math.hypot(b.vx,b.vz);if(sp<.01&&Math.abs(b.av)<.01&&b.tilt<.005)continue;
    const nx=b.x+b.vx*dt,nz=b.z+b.vz*dt;
    if(!hitS(nx,b.z,b.r,b.y))b.x=nx;else{b.vx*=-.35;if(sp>1.2&&b.hitT<=0){b.hitT=.3;thud(140,.15,{x:b.x,y:b.y,z:b.z,ref:3},.05)}}
    if(!hitS(b.x,nz,b.r,b.y))b.z=nz;else{b.vz*=-.35;if(sp>1.2&&b.hitT<=0){b.hitT=.3;thud(140,.15,{x:b.x,y:b.y,z:b.z,ref:3},.05)}}
    for(const o of BOXES)if(o!==b){const dx=b.x-o.x,dz=b.z-o.z,d=Math.hypot(dx,dz)||.01,mn=b.r+o.r;if(d<mn){const k=(mn-d)/2;b.x+=dx/d*k;b.z+=dz/d*k;o.x-=dx/d*k;o.z-=dz/d*k;o.vx+=b.vx*.4;o.vz+=b.vz*.4;b.vx*=.6;b.vz*=.6}}
    const fr=Math.exp(-3.2*dt);b.vx*=fr;b.vz*=fr;b.av*=Math.exp(-3*dt);b.tilt*=Math.exp(-6*dt);
    b.y=groundAt(b.x,b.z);b.g.position.set(b.x,b.y+b.tilt*b.r*.5,b.z);b.g.rotation.y+=b.av*dt;b.g.rotation.x=Math.sin(time*9)*b.tilt*.4;b.g.rotation.z=b.tilt*.6}
}
const furn=(m,x,z,rot,s,y,solidF)=>FURN.push({m,x,z,rot:rot||0,s:s||2.1,y,solid:solidF!==false});
{const b=CAB.base,R=Math.PI,H=Math.PI/2;
 /* cozinha */
 {const k=(m,x,z)=>{const q=IP(CAB,x,z);furn(m,q.x,q.z,-H,2.1,b)};k('kitchenFridge',6.59,10.75);k('kitchenStove',6.42,11.7);k('kitchenSink',6.42,12.6);k('kitchenCabinet',6.42,13.5)}
 furn('tableCloth',cx(2.3),cz(9.6),0,2.45,b);furn('chair',cx(2.3)-.55,cz(9.6)-.95,0,2.1,b);furn('chair',cx(2.3)+.55,cz(9.6)-.95,0,2.1,b);furn('trashcan',cx(.5),cz(10.8),0,2.1,b);
 /* sala */
 furn('loungeSofa',cx(-4.4),cz(5.2),H,2.1,b);furn('tableCoffee',cx(-3.0),cz(5.2),H,2.45,b);furn('rugRounded',cx(-2.9),cz(5.2),H,2.1,b,false);
 furn('cabinetTelevision',cx(-.9),cz(6.9),R,2.1,b);furn('televisionVintage',cx(-.9),cz(6.95),R,2.1,b+.66,false);
 furn('bookcaseClosedWide',cx(1.0),cz(6.92),R,2.1,b);furn('lampRoundFloor',cx(-4.5),cz(6.7),0,2.1,b);furn('loungeChair',cx(-3.0),cz(3.95),0,2.1,b);
 furn('pottedPlant',cx(4.5),cz(3.75),0,2.1,b);furn('coatRackStanding',cx(.45),cz(3.65),0,2.1,b);
 /* quarto */
 furn('bedSingle',cx(-4.3),cz(9.9),R,2.1,b);furn('cabinetBedDrawerTable',cx(-3.3),cz(10.8),R,2.1,b);furn('lampRoundTable',cx(-3.3),cz(10.8),R,1.6,b+.56,false);
 furn('rugRound',cx(-2.6),cz(9.2),0,2.1,b,false);furn('bookcaseOpen',cx(-.45),cz(7.95),-H,2.1,b);furn('cardboardBoxClosed',cx(-.6),cz(10.85),.4,2.1,b);
}
{/* cabana do caçador: coordenadas do desenho original, giradas junto com a cabana */
 const hp=(ox,oz)=>IPB(HUNT,-(ox-6)*1.28,-(oz+56)*1.16),b=HUNT.base,R=Math.PI,H=Math.PI/2;
 const f=(m,ox,oz,rot,s,y,sf)=>{const p=hp(ox,oz);furn(m,p.x,p.z,(rot||0)+R,s,y,sf)};
 f('bedSingle',8.85,-54.4,R,2.1,b);f('table',8.6,-57.6,H,2.0,b);f('chair',7.55,-57.6,H,2.1,b);f('radio',8.6,-57.2,-H,1.6,b+.66,false);
 f('cardboardBoxClosed',3.3,-58.3,.3,2.1,b);f('cardboardBoxOpen',3.4,-57.6,1.2,2.1,b);
}
{const b=SHED.base;{let q=IPB(SHED,-1.4,-1.0);furn('cardboardBoxClosed',q.x,q.z,.2,2.1,b);q=IPB(SHED,-1.5,-.2);furn('cardboardBoxOpen',q.x,q.z,1,2.1,b)}}
const MODELS={},MODELDIR='assets/models/';
function prepMat(o){o.traverse(c=>{if(c.isMesh){const col=(c.material.color||new THREE.Color(1,1,1)).clone(),gr=(col.r+col.g+col.b)/3;
  col.lerp(new THREE.Color(gr,gr,gr),.3).multiplyScalar(.6);c.material=new THREE.MeshLambertMaterial({color:col})}})}
/* deixa um corredor livre na frente do armário do machado: mesa e cadeira que caírem na frente dele são empurradas para o lado
   (o que estiver em cima delas, como o rádio, vai junto) */
function clearLockerFront(){if(typeof LOCKER==='undefined'||!LOCKER)return;const c=LOCKER,f=new THREE.Vector3(0,0,1).applyQuaternion(c.g.getWorldQuaternion(new THREE.Quaternion()));
  const lx=f.z,lz=-f.x,hw=c.K.w/2+.42,moved=[];
  const ext=(it,sz,ux,uz)=>{const r=it.rot||0;return Math.abs(ux*Math.cos(r)-uz*Math.sin(r))*sz.x/2+Math.abs(ux*Math.sin(r)+uz*Math.cos(r))*sz.z/2};
  for(const it of FURN){if(!it.solid||!MODELS[it.m])continue;const sz=new THREE.Box3().setFromObject(MODELS[it.m]).getSize(new THREE.Vector3()).multiplyScalar(it.s);
    const rx=it.x-c.x,rz=it.z-c.z,fwd=rx*f.x+rz*f.z,lat=rx*lx+rz*lz,fe=ext(it,sz,f.x,f.z),le=ext(it,sz,lx,lz);
    if(fwd-fe<1.6&&fwd+fe>0&&Math.abs(lat)-le<hw){if(/chair/i.test(it.m)){it.skip=true;continue}const nl=(lat>=0?1:-1)*(hw+le+.02),dl=nl-lat;moved.push({x:it.x,z:it.z,dx:lx*dl,dz:lz*dl});it.x+=lx*dl;it.z+=lz*dl}}
  for(const it of FURN){if(it.solid)continue;const m=moved.find(q=>Math.hypot(q.x-it.x,q.z-it.z)<.6);if(m){it.x+=m.dx;it.z+=m.dz}}
  /* bilhetes que estavam em cima da mesa acompanham a mesa */
  for(const p of pickups){if(p.type!=='note')continue;const m=moved.find(q=>Math.hypot(q.x-p.x,q.z-p.z)<.8);if(!m)continue;
    p.x+=m.dx;p.z+=m.dz;p.g.position.x+=m.dx;p.g.position.z+=m.dz;if(p.note){p.note.x=p.x;p.note.z=p.z}}}
function placeFurniture(){
  clearLockerFront();
  for(const f of FURN){const src=MODELS[f.m];if(!src||f.skip)continue;const o=src.clone(true);prepMat(o);
    const bx=new THREE.Box3().setFromObject(o),c=new THREE.Vector3(),sz=new THREE.Vector3();bx.getCenter(c);bx.getSize(sz);
    const g=new THREE.Group();o.position.set(-c.x,-bx.min.y,-c.z);g.add(o);g.scale.setScalar(f.s);g.rotation.y=f.rot;
    g.position.set(f.x,f.y!==undefined?f.y:groundAt(f.x,f.z),f.z);g.traverse(c=>{if(c.isMesh){c.castShadow=c.receiveShadow=true}});scene.add(g);
    if(/cardboard/i.test(f.m)){BOXES.push({g,x:f.x,z:f.z,y:g.position.y,r:Math.max(sz.x,sz.z)*f.s*.45,vx:0,vz:0,av:0,tilt:0,hitT:0});continue}
    if(f.solid&&sz.y*f.s>.25){let w=sz.x*f.s,d=sz.z*f.s;if(Math.abs(Math.sin(f.rot))>.7)[w,d]=[d,w];solid(f.x,f.z,w*.92,d*.92,false);SOLIDS[SOLIDS.length-1].rt=g.position.y+sz.y*f.s}}
  buildNav();mergeStatic();cullBuild();shadowsReset();
}
/* chamada em main.js: só pode rodar depois que todos os arquivos carregaram (usa buildNav e outros definidos mais adiante) */
function loadFurniture(){if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader(),names=[...new Set(FURN.map(f=>f.m))];let left=names.length;
  const done=()=>{if(--left===0)placeFurniture()};
  /* no site publicado os .glb vão empacotados em assets/models.json (base64); sem ele, carrega cada .glb da pasta */
  const parse=(n,b64)=>{const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);L.parse(u.buffer,'',g=>{MODELS[n]=g.scene;done()},done)};
  fetch('assets/models.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(pack=>{for(const n of names)pack[n]?parse(n,pack[n]):done()})
    .catch(()=>{for(const n of names)L.load(MODELDIR+n+'.glb',g=>{MODELS[n]=g.scene;done()},undefined,done)})}
