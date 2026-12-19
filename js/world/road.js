/* road */
{
const L=2*MAPR+16,g=new THREE.PlaneGeometry(L,5.4,150,1);g.rotateX(-Math.PI/2);
const pp=g.attributes.position;for(let i=0;i<pp.count;i++)pp.setY(i,groundY(pp.getX(i),ROADZ+pp.getZ(i))+.04);
g.computeVertexNormals();
const road=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x26262a,map:TEX.asphalt}));road.position.z=ROADZ;scene.add(road);
const lineM=new THREE.MeshLambertMaterial({color:0x9a9070}),edgeM=new THREE.MeshLambertMaterial({color:0x6a6a66});
const dashG=new THREE.BoxGeometry(2,.02,.14),edgeG=new THREE.BoxGeometry(3.05,.02,.1);
const dash=new THREE.InstancedMesh(dashG,lineM,Math.ceil(L/4)+1),edge=new THREE.InstancedMesh(edgeG,edgeM,Math.ceil(L/3)*2+4);
const m=new THREE.Matrix4();let n=0,e=0;
for(let x=-L/2+2;x<L/2;x+=4){m.makeTranslation(x,groundY(x,ROADZ)+.06,ROADZ);dash.setMatrixAt(n++,m)}
for(let x=-L/2+1.5;x<L/2;x+=3){for(const s of[-1,1]){m.makeTranslation(x,groundY(x,ROADZ+s*2.45)+.06,ROADZ+s*2.45);edge.setMatrixAt(e++,m)}}
dash.count=n;edge.count=e;scene.add(dash,edge);
const postG=new THREE.BoxGeometry(.12,.9,.12),postM=new THREE.MeshLambertMaterial({color:0x8a8478}),refM=new THREE.MeshBasicMaterial({color:0x7a1a10});
/* balizas a cada 10 m nos dois lados da estrada: régua para medir distância (ele ouve seus passos andando mais ou menos de uma baliza à outra) */
const NP=Math.ceil(MAPR/10)*4+4,posts=new THREE.InstancedMesh(postG,postM,NP),refl=new THREE.InstancedMesh(new THREE.BoxGeometry(.13,.12,.13),refM,NP);let k=0;
for(let x=-Math.floor(MAPR/10)*10;x<=MAPR&&k<NP-2;x+=10){if(Math.abs(x-24*WS)<2)continue;for(const s of[-1,1]){const z=ROADZ+s*3.1;m.makeTranslation(x,groundY(x,z)+.45,z);posts.setMatrixAt(k,m);m.makeTranslation(x,groundY(x,z)+.78,z);refl.setMatrixAt(k,m);k++}}
posts.count=refl.count=k;scene.add(posts,refl);
/* placa "LOMBADA 10 m" e a lombada 10 m depois */
{const SX=CARX+4,BX=SX+10,SZ=ROADZ-3.3,gs=groundY(SX,SZ);
 const tx=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
 const dia=tx(256,256,x=>{x.fillStyle='#d8b020';x.fillRect(0,0,256,256);x.strokeStyle='#111';x.lineWidth=14;x.strokeRect(14,14,228,228);
   x.save();x.translate(128,128);x.rotate(Math.PI/4);x.fillStyle='#111';x.fillRect(-70,22,140,12);x.beginPath();x.arc(0,22,40,Math.PI,0);x.fill();x.restore()});
 const plate=tx(256,96,x=>{x.fillStyle='#e8e4d8';x.fillRect(0,0,256,96);x.strokeStyle='#111';x.lineWidth=8;x.strokeRect(4,4,248,88);x.fillStyle='#111';x.font='bold 64px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('10 m',128,52)});
 const pm=new THREE.MeshLambertMaterial({color:0x6a6e72});const post=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.4,8),pm);post.position.set(SX,gs+1.2,SZ);scene.add(post);solid(SX,SZ,.16,.16,false);
 const d=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshLambertMaterial({map:dia,side:THREE.DoubleSide}));d.rotation.set(0,-Math.PI/2,Math.PI/4);d.position.set(SX-.05,gs+2.05,SZ);scene.add(d);
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(.62,.24),new THREE.MeshLambertMaterial({map:plate,side:THREE.DoubleSide}));pl.rotation.y=-Math.PI/2;pl.position.set(SX-.05,gs+1.42,SZ);scene.add(pl);
 const lom=tx(256,64,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#111':'#d8b020';x.fillRect(i*32,0,32,64)}});lom.wrapS=THREE.RepeatWrapping;lom.repeat.set(5,1);
 const gb=groundY(BX,ROADZ),sh=new THREE.Shape();sh.moveTo(-.35,0);sh.quadraticCurveTo(0,.24,.35,0);sh.lineTo(-.35,0);
 const bg=new THREE.ExtrudeGeometry(sh,{depth:5.2,bevelEnabled:false,curveSegments:10});bg.translate(0,0,-2.6);
 {const uv=bg.attributes.uv,ps=bg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getZ(i)+2.6)/5.2*5,ps.getX(i)+.5)}
 const bump=new THREE.Mesh(bg,new THREE.MeshLambertMaterial({map:lom}));lom.repeat.set(1,1);bump.position.set(BX,gb+.035,ROADZ);scene.add(bump);
 PLATS.push({x0:BX-.3,x1:BX+.3,z0:ROADZ-2.6,z1:ROADZ+2.6,y:gb+.12})}
}
