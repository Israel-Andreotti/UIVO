/* bushes (hiding spots) */
const bushes=[];
{
const bg=new THREE.IcosahedronGeometry(1,1),bm=new THREE.MeshLambertMaterial({color:0x1a3322,map:TEX.needles});
const total=Math.round(26*WS*WS*.7);
const add=(x,z)=>{
  if(nearBuild(x,z,2.5)||Math.abs(z-ROADZ)<4)return false;
  if(near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+1.4))return false;
  if(spots.some(s=>Math.hypot(s.x-x,s.z-z)<3))return false;
  if(bushes.some(b=>Math.hypot(b.x-x,b.z-z)<5))return false;
  const g=new THREE.Group();
  for(let k=0;k<5;k++){const m=new THREE.Mesh(bg,bm);const sc=rand(.55,.9);m.scale.set(sc*1.1,sc*.85,sc*1.1);m.position.set(rand(-.5,.5),.45+rand(0,.3),rand(-.5,.5));m.rotation.set(rand(0,3),rand(0,3),0);g.add(m)}
  g.position.set(x,groundY(x,z),z);scene.add(g);bushes.push({x,z});return true;
};
for(const p of[[7,-3],[-9,-6],[4,-22]]){for(let i=0;i<20&&!add(p[0]+rand(-2,2),p[1]+rand(-2,2));i++);}
for(const s of bulletSpots){for(let i=0;i<30;i++){const a=rand(0,6.28),r=rand(5,9);if(add(s.x+Math.cos(a)*r,s.z+Math.sin(a)*r))break}}
for(let i=0;i<4000&&bushes.length<total;i++){const a=rand(0,6.28),r=rand(8,43)*WS;add(Math.cos(a)*r,Math.sin(a)*r)}
bushes.push(...HAY);
for(const q of[{x:RUIN.x+1.5,z:RUIN.z+1.5},{x:RUIN.x-1.7,z:RUIN.z-1.4}]){const g=new THREE.Group();
  for(let k=0;k<5;k++){const m=new THREE.Mesh(bg,bm);const sc=rand(.5,.8);m.scale.set(sc*1.1,sc*.85,sc*1.1);m.position.set(rand(-.45,.45),.42+rand(0,.25),rand(-.45,.45));m.rotation.set(rand(0,3),rand(0,3),0);g.add(m)}
  g.position.set(q.x,groundAt(q.x,q.z),q.z);scene.add(g);bushes.push(q)}
}
