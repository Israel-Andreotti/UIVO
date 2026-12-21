/* pinheiros novos: enchem a mata na altura dos olhos. Vêm depois das moitas e troncos, para não tomar o lugar dos esconderijos,
   e antes da grade de navegação, porque o tronquinho também barra o lobo */
plantTrees();
{
const tg=new THREE.CylinderGeometry(.5,1,1,5);tg.translate(0,.5,0);const cg=new THREE.ConeGeometry(1,1,7);cg.translate(0,.5,0);
const tm=new THREE.MeshLambertMaterial({color:0x2a2018,map:TEX.bark}),cm=new THREE.MeshLambertMaterial({color:0x183023,map:TEX.needles});
const T=[],C=[],q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),M=(x,y,z,w,h)=>({x,z,m:new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(w,h,w))});
const total=Math.round(170*WS*WS);let n=0;
for(let i=0;i<20000&&n<total;i++){const a=rand(0,6.28),r=Math.sqrt(Math.random())*(MAPR+4),x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(Math.random()>grove(x,z)||nearBuild(x,z,2.2)||Math.abs(z-ROADZ)<4.8||Math.hypot(x-CARX,z-ROADZ)<7||doorZone(x,z,.8)||creekNear(x,z).d<CRW+.3)continue;
  if(near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+1.5)||bushes.some(b=>Math.hypot(b.x-x,b.z-z)<2)||spots.some(s=>Math.hypot(s.x-x,s.z-z)<2.5))continue;
  if(SOLIDS.some(o=>Math.abs(o.x-x)<o.hx+1.3&&Math.abs(o.z-z)<o.hz+1.3)||CLOSETS.some(c=>Math.hypot(c.x-x,c.z-z)<4))continue;
  const h=rand(1.1,3.1),y=groundY(x,z)-.06,w=h*rand(.24,.32);q.setFromAxisAngle(up,rand(0,6.28));
  T.push(M(x,y,z,.03+h*.016,h*.8));for(let k=0;k<3;k++)C.push(M(x,y+h*(.12+k*.24),z,w*(1-k*.26),h*.42));
  const key2=key(Math.floor(x/CELL),Math.floor(z/CELL));if(!grid.has(key2))grid.set(key2,[]);grid.get(key2).push({x,z,r:.12,sap:1});n++}
chunked(tg,tm,T,3.5,38);chunked(cg,cm,C,3.5,42);
}
