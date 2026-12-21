/* trees */
const trees=[],grid=new Map(),CELL=6;
const key=(cx,cz)=>cx+','+cz;
/* tira uma árvore já sorteada (os esconderijos da trilha podem derrubar até duas para caber) */
function dropTree(t){trees.splice(trees.indexOf(t),1);const a=grid.get(key(Math.floor(t.x/CELL),Math.floor(t.z/CELL)));a.splice(a.indexOf(t),1)}
/* as malhas das árvores só são montadas depois dos esconderijos (ver saplings.js), quando a lista já está fechada */
let plantTrees;
function addTree(t){trees.push(t);const k=key(Math.floor(t.x/CELL),Math.floor(t.z/CELL));if(!grid.has(k))grid.set(k,[]);grid.get(k).push(t)}
function near(x,z){const cx=Math.floor(x/CELL),cz=Math.floor(z/CELL),out=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=grid.get(key(cx+i,cz+j));if(a)out.push(...a)}return out}
{const t=TOWER.tankC,k=key(Math.floor(t.x/CELL),Math.floor(t.z/CELL));if(!grid.has(k))grid.set(k,[]);grid.get(k).push(t)}

/* bosques e clareiras: 1 no miolo do bosque, perto de .3 na clareira */
const grove=(x,z)=>clamp(.68+.4*Math.sin(x*.09+1.7)*Math.cos(z*.08-.6)+.22*Math.sin(x*.21-z*.17),.3,1);

/* items placed before trees so trees avoid them */
const spots=[];
function freeSpot(minR,maxR){
  for(let n=0;n<400;n++){const a=rand(0,Math.PI*2),r=rand(minR,maxR),x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(!nearBuild(x,z,4)&&spots.every(s=>Math.hypot(s.x-x,s.z-z)>12))return{x,z}}
  return{x:rand(-28,28),z:rand(-28,28)};
}
const bulletSpots=[];/* balas agora ficam guardadas em armários e gavetas (ver CONTÊINERES) */
const battSpots=[IPB(RUIN,-.5,.5),IPB(SHED,.6,-.6),IPB(HUNT,-.5,-2)];spots.push(...battSpots);for(let i=0;i<1;i++){const s=freeSpot(12*WS,38*WS);spots.push(s);battSpots.push(s)}

{
let tries=0;
while(trees.length<Math.round(375*WS*WS)&&tries<60000){tries++;
  const a=rand(0,Math.PI*2),r=Math.sqrt(Math.random())*70*WS,x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(Math.random()>grove(x,z)||nearBuild(x,z,3.5)||Math.abs(z-ROADZ)<4.5||Math.hypot(x-CARX,z-ROADZ)<7||doorZone(x,z,.5))continue;
  if(Math.hypot(x,z)<5)continue;
  if(spots.some(s=>Math.hypot(s.x-x,s.z-z)<2.5))continue;
  if(near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<2.2))continue;
  addTree({x,z,r:rand(.22,.45),h:rand(7,14),dead:Math.random()<.18});
}
const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3();
plantTrees=()=>{
const trunkG=new THREE.CylinderGeometry(.7,1,1,6);trunkG.translate(0,.5,0);
const coneG=new THREE.ConeGeometry(1,1,7);coneG.translate(0,.5,0);
const T=[],C=[],B=[];
const live=trees.filter(t=>!t.dead);
trees.forEach(t=>{q.setFromAxisAngle(new THREE.Vector3(Math.random()-.5,0,Math.random()-.5).normalize(),rand(0,.06));
  m.compose(p.set(t.x,groundY(t.x,t.z)-.2,t.z),q,s.set(t.r*1.4,t.h,t.r*1.4));T.push({x:t.x,z:t.z,m:m.clone()})});
live.forEach(t=>{for(let k=0;k<3;k++){const w=(3.2-k*.8)*rand(.85,1.15),y=t.h*(.3+k*.2);
  q.setFromAxisAngle(new THREE.Vector3(0,1,0),rand(0,6));m.compose(p.set(t.x,groundY(t.x,t.z)+y,t.z),q,s.set(w,t.h*.45,w));C.push({x:t.x,z:t.z,m:m.clone()})}});
/* galhos secos: nas árvores mortas em toda a altura; nas vivas, alguns tocos abaixo da copa */
const brG=new THREE.CylinderGeometry(.25,1,1,4);brG.translate(0,.5,0);const up=new THREE.Vector3(0,1,0),dv=new THREE.Vector3();
for(const t of trees){const n=t.dead?Math.round(rand(6,10)):Math.random()<.5?2:0;
  for(let k=0;k<n;k++){const f=t.dead?rand(.28,.95):rand(.17,.3),a=rand(0,6.28),L=t.dead?(1.15-f)*rand(1.6,2.8):rand(.5,1.1),w=t.dead?.05:.03;
    dv.set(Math.cos(a),rand(.1,.7),Math.sin(a)).normalize();q.setFromUnitVectors(up,dv);B.push({x:t.x,z:t.z,m:m.compose(p.set(t.x,groundY(t.x,t.z)-.2+t.h*f,t.z),q,s.set(w,L,w)).clone()})}}
const barkM=new THREE.MeshLambertMaterial({color:0x2a2018,map:TEX.bark});
chunked(trunkG,barkM,T,15);chunked(coneG,new THREE.MeshLambertMaterial({color:0x11221a,map:TEX.needles}),C,7);chunked(brG,barkM,B,4,38)};
/* rocks */
const rockG=new THREE.DodecahedronGeometry(1,0),rockM=new THREE.MeshLambertMaterial({color:0x34363a,map:TEX.stone});
const NROCK=Math.round(90*WS*WS*.6),rocks=new THREE.InstancedMesh(rockG,rockM,NROCK);
for(let i=0;i<NROCK;i++){let a,r,x,z,sc,tries=0;do{a=rand(0,6.28);r=rand(8,48)*WS;x=Math.cos(a)*r;z=Math.sin(a)*r;sc=rand(.3,1.1);tries++}while((Math.abs(z-ROADZ)<4.5||nearBuild(x,z,1.5)||Math.hypot(x-CARX,z-ROADZ)<6||Math.hypot(x-BRIDGE.x,z-BRIDGE.z)<6||doorZone(x,z,sc)||near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<(t.r||.3)+sc*1.35+.15))&&tries<200);
  q.setFromEuler(new THREE.Euler(rand(0,3),rand(0,3),rand(0,3)));m.compose(p.set(x,groundY(x,z),z),q,s.set(sc*1.3,sc*.7,sc));rocks.setMatrixAt(i,m);
  /* pedras grandes também têm colisão (para o jogador e para o lobisomem) */
  if(sc>.4){const k=key(Math.floor(x/CELL),Math.floor(z/CELL)),tp=groundY(x,z)+sc*.62;if(!grid.has(k))grid.set(k,[]);grid.get(k).push({x,z,r:sc*1.05,rock:1,top:tp});
    const a=sc*.75;PLATS.push({x0:x-a,x1:x+a,z0:z-a,z1:z+a,y:tp})}}
scene.add(rocks);
}
