/* ---------- AMBIENTAÇÃO: trilhas de terra, objetos de cenário, névoa rasteira ---------- */
const dirtTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');
  for(let i=0;i<64;i++){const a=Math.pow(Math.sin(Math.PI*(i+.5)/64),.55);x.fillStyle=`rgba(${100+rand(-8,8)|0},${80+rand(-8,8)|0},${56+rand(-6,6)|0},${a.toFixed(3)})`;x.fillRect(i,0,1,256)}
  for(let k=0;k<420;k++){const u=rand(6,58),v=rand(0,256);x.fillStyle=Math.random()<.5?'rgba(40,30,22,.5)':'rgba(120,104,86,.45)';x.fillRect(u,v,rand(1,3),rand(1,3))}
  for(let k=0;k<6;k++){x.strokeStyle='rgba(38,28,20,.35)';x.lineWidth=2;const u=rand(16,48);x.beginPath();x.moveTo(u,0);x.lineTo(u+rand(-4,4),256);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;return t})();
const dirtM=new THREE.MeshLambertMaterial({map:dirtTex,side:THREE.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const TRAILPTS=[];
function trail(pts,wd){TRAILPTS.push(pts);const n=pts.length,pos=new Float32Array(n*2*3),uv=new Float32Array(n*2*2),idx=[];let len=0;
  for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b.x-a.x,dz=b.z-a.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
    if(i)len+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);const w=wd*(.85+.3*Math.sin(i*.7+pts[0].x))/2;
    for(let s=0;s<2;s++){const sg=s?1:-1,x=pts[i].x-dz*w*sg,z=pts[i].z+dx*w*sg;pos.set([x,groundY(x,z)+.035,z],(i*2+s)*3);uv.set([s,len/3],(i*2+s)*2)}
    if(i<n-1){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,dirtM);m.renderOrder=1;scene.add(m);for(const p of pts)PATHPTS.push(p)}
function routeTo(sx,sz,ex,ez,avoid){
  for(let tr=0;tr<14;tr++){const off=rand(-3,3)*(tr<10?1:.3),mx=(sx+ex)/2,mz=(sz+ez)/2,dx=ex-sx,dz=ez-sz,l=Math.hypot(dx,dz)||1,cx=mx-dz/l*off,cz=mz+dx/l*off;
    const pts=[];const N=Math.max(6,Math.ceil(l/.9));
    for(let i=0;i<=N;i++){const t=i/N,u=1-t;pts.push({x:u*u*sx+2*u*t*cx+t*t*ex,z:u*u*sz+2*u*t*cz+t*t*ez})}
    if(pts.slice(2).every(p=>!BUILDS.some(b=>b!==avoid&&Math.abs(p.x-b.x)<b.w/2+.8&&Math.abs(p.z-b.z)<b.d/2+.8)))return pts}
  return null}
{
 const side=z=>Math.sign(z-ROADZ)||1;
 for(const B of BUILDS){const sx=B.door.x,sz=B===CAB?B.fz-2.2:B.fz+B.out*.9,ez=ROADZ+side(sz)*2.75,ex=clamp(sx+rand(-2.5,2.5),-(MAPR-16),MAPR-16);
   const p=routeTo(sx,sz,ex,ez,B);if(p)trail(p,B===BARN?2.2:1.35)}
 const t=routeTo(TOWER.x+4.1,TOWER.z,TOWER.x+5,ROADZ+side(TOWER.z)*2.75,null);if(t)trail(t,1.1);
 /* trilha entre a sua cabana e o galpão */
 const c=routeTo(CAB.rx+.6,CAB.z-1,SHED.door.x,SHED.fz+SHED.out*.9,CAB);if(c)trail(c,1.1);
}
