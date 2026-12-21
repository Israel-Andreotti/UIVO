/* riacho: água corrente, pedras e taboas nas margens */
const waterTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='rgb(30,44,52)';x.fillRect(0,0,64,128);
  for(let i=0;i<70;i++){x.strokeStyle=`rgba(${120+rand(0,60)|0},${140+rand(0,60)|0},${150+rand(0,50)|0},${rand(.08,.25).toFixed(2)})`;x.lineWidth=rand(.5,1.5);const u=rand(0,64),v=rand(0,128);x.beginPath();x.moveTo(u,v);x.lineTo(u+rand(-3,3),v+rand(6,18));x.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
const waterM=new THREE.MeshPhongMaterial({map:waterTex,color:0x8ab0c0,specular:0x8899aa,shininess:60,transparent:true,opacity:.86,depthWrite:false,side:THREE.DoubleSide,vertexColors:true});
{const pts=[];for(let i=0;i<CREEK.length-1;i++){const[ax,az]=CREEK[i],[bx,bz]=CREEK[i+1],n=Math.ceil(Math.hypot(bx-ax,bz-az)/1.2);
   for(let j=0;j<n;j++){const t=j/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(Math.hypot(x,z)<CREEKR)pts.push({x,z})}}
 const n=pts.length,pos=new Float32Array(n*6),uv=new Float32Array(n*4),col=new Float32Array(n*8),idx=[];let len=0,tot=0;
 for(let i=1;i<n;i++)tot+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b.x-a.x,dz=b.z-a.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(i)len+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);
   /* nas duas pontas (últimos 5 m) a água afina, afunda e some aos poucos entre as pedras, em vez de acabar numa linha reta */
   const e=clamp(Math.min(len,tot-len)/5,0,1),f=clamp(e*2.2,0,1);
   /* nível da água: um pouco acima do leito, mas nunca acima das margens (sem água 'subindo' barranco nem vão por baixo) */
   const w=1.75*(.22+.78*e*(2-e)),y=-.12*(1-e)+Math.min(groundY(pts[i].x,pts[i].z)+.43,groundY(pts[i].x-dz*w,pts[i].z+dx*w)-.06,groundY(pts[i].x+dz*w,pts[i].z-dx*w)-.06);for(let s=0;s<2;s++){const sg=s?1:-1;pos.set([pts[i].x-dz*w*sg,y,pts[i].z+dx*w*sg],(i*2+s)*3);uv.set([s,len/4],(i*2+s)*2);col.set([1,1,1,f],(i*2+s)*4)}
   if(i<n-1){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
 const wm=new THREE.Mesh(g,waterM);wm.renderOrder=2;scene.add(wm);
 const rockG=new THREE.DodecahedronGeometry(.3,0),reedM=new THREE.MeshLambertMaterial({color:0x4a5a2a}),reedG=new THREE.ConeGeometry(.025,1.3,4);
 for(const p of pts){if(Math.random()<.55){const sd=Math.random()<.5?-1:1,c=creekNear(p.x,p.z),off=rand(1.5,2.4)*sd,x=p.x-c.tz*off,z=p.z+c.tx*off,r=new THREE.Mesh(rockG,MAT.stone);
     r.position.set(x,groundY(x,z)+.05,z);r.scale.set(rand(.6,1.6),rand(.4,.9),rand(.6,1.4));r.rotation.set(rand(0,3),rand(0,3),rand(0,3));scene.add(r)}
   if(Math.random()<.5){const sd=Math.random()<.5?-1:1,c=creekNear(p.x,p.z),off=rand(1.7,2.8)*sd,bx=p.x-c.tz*off,bz=p.z+c.tx*off;
     for(let k=0;k<7;k++){const x=bx+rand(-.4,.4),z=bz+rand(-.4,.4),r=new THREE.Mesh(reedG,reedM);r.position.set(x,groundY(x,z)+.6,z);r.rotation.set(rand(-.2,.2),0,rand(-.2,.2));r.scale.y=rand(.7,1.3);scene.add(r)}}}
 /* pedras amontoadas onde o riacho nasce e onde ele some */
 for(const[p,q]of[[pts[0],pts[3]],[pts[n-1],pts[n-4]]]){const l=Math.hypot(p.x-q.x,p.z-q.z),dx=(p.x-q.x)/l,dz=(p.z-q.z)/l;
   for(const[a,s,k]of[[.3,0,2.5],[-.3,1.25,2],[-.2,-1.3,2.2],[-1.5,1.5,1.5],[-1.7,-1.45,1.3],[-1.1,.45,1.1],[-2.3,-.5,.8],[-2.9,1.3,1],[.9,1.1,1.9],[.8,-1.2,1.8]]){
     const x=p.x+dx*(a-1)-dz*s+rand(-.15,.15),z=p.z+dz*(a-1)+dx*s+rand(-.15,.15),r=new THREE.Mesh(rockG,MAT.stone);r.position.set(x,groundY(x,z)+.06*k,z);
     r.scale.set(k*rand(.9,1.15),k*rand(.6,.85),k*rand(.9,1.15));r.rotation.set(rand(-.3,.3),rand(0,6),rand(-.3,.3));scene.add(r)}}
 for(const p of pts)CLEAR.push({x:p.x,z:p.z,hw:1.6,hd:1.6});
 /* névoa mais densa na baixada do riacho */
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(160,170,185,.6)');gr.addColorStop(1,'rgba(160,170,185,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 const mm=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.16});
 for(let i=0;i<pts.length;i+=4){const p=pts[i],sp=new THREE.Sprite(mm);sp.scale.set(rand(6,9),rand(1.2,1.8),1);sp.position.set(p.x,rawGround(p.x,p.z)-.1,p.z);scene.add(sp)}}
/* ponte de madeira onde a trilha dos fundos da cabana cruza o riacho */
const BRIDGE={x:4*WS,z:30.6*WS};
{const bx=BRIDGE.x,z0=BRIDGE.z-3.6,z1=BRIDGE.z+3.6,y=Math.max(rawGround(bx,z0),rawGround(bx,z1))+.12,w=1.7;BRIDGE.y=y;
 for(let z=z0+.12;z<z1;z+=.28){const pl=box(w,.07,.25,MAT.wood,bx+rand(-.03,.03),y-.035,z);pl.rotation.y=rand(-.03,.03)}
 for(const sx of[-1,1]){box(.14,.2,z1-z0,MAT.dwood,bx+sx*(w/2-.07),y-.16,BRIDGE.z);
   for(let z=z0+.1;z<=z1;z+=1.2){box(.11,1.0,.11,MAT.dwood,bx+sx*(w/2+.02),y+.38,z);box(.16,1.6,.16,MAT.dwood,bx+sx*(w/2+.02),y-1.0,z)}
   box(.08,.08,z1-z0,MAT.dwood,bx+sx*(w/2+.02),y+.85,BRIDGE.z);box(.06,.06,z1-z0,MAT.dwood,bx+sx*(w/2+.02),y+.45,BRIDGE.z);solid(bx+sx*(w/2+.04),BRIDGE.z,.12,z1-z0,false)}
 PLATS.push({x0:bx-w/2,x1:bx+w/2,z0,z1,y});CLEAR.push({x:bx,z:BRIDGE.z,hw:1.4,hd:4.2});
 const t1=routeTo(CAB.door.x+.5,CAB.bz+1,bx,z0-.3,CAB);if(t1)trail(t1,1.1);}
