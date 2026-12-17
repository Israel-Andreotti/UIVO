/* milharal seco do lado do celeiro: agachado lá dentro você fica escondido */
const CORN={x0:BARN.lx-14,x1:BARN.lx-6.5,z0:BARN.z-6,z1:BARN.z+7};
const inCorn=(x,z)=>x>CORN.x0&&x<CORN.x1&&z>CORN.z0&&z<CORN.z1;
{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');
 x.strokeStyle='#8a7a3a';x.lineWidth=4;x.beginPath();x.moveTo(32,256);x.lineTo(33,20);x.stroke();
 for(let i=0;i<9;i++){const y=230-i*24,sd=i%2?1:-1;x.strokeStyle=`rgb(${120+rand(-15,15)|0},${108+rand(-15,15)|0},${58+rand(-10,10)|0})`;x.lineWidth=5;x.beginPath();x.moveTo(32,y);x.quadraticCurveTo(32+sd*22,y-26,32+sd*30,y+rand(0,30));x.stroke()}
 x.fillStyle='#9a8240';x.beginPath();x.ellipse(40,150,4,15,.35,0,7);x.fill();
 const t=new THREE.CanvasTexture(c);t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;const m=new THREE.MeshLambertMaterial({map:t,color:0x8a7a5a,alphaTest:.5,side:THREE.DoubleSide});
 const pg=new THREE.PlaneGeometry(.9,2.4),geo=new THREE.BufferGeometry().copy(pg);
 const g2=pg.clone();g2.rotateY(Math.PI/2);const merged=new THREE.BufferGeometry();
 const a=pg.attributes,b=g2.attributes,P2=new Float32Array(a.position.count*3*2),U2=new Float32Array(a.uv.count*2*2),N2=new Float32Array(a.normal.count*3*2);
 P2.set(a.position.array);P2.set(b.position.array,a.position.array.length);U2.set(a.uv.array);U2.set(b.uv.array,a.uv.array.length);N2.set(a.normal.array);N2.set(b.normal.array,a.normal.array.length);
 const I=pg.index.array,I2=[...I,...Array.from(I).map(i=>i+a.position.count)];merged.setAttribute('position',new THREE.BufferAttribute(P2,3));merged.setAttribute('uv',new THREE.BufferAttribute(U2,2));merged.setAttribute('normal',new THREE.BufferAttribute(N2,3));merged.setIndex(I2);merged.translate(0,1.2,0);
 const spots=[];for(let xx=CORN.x0+.3;xx<CORN.x1;xx+=.75)for(let zz=CORN.z0+.2;zz<CORN.z1;zz+=.38){if(Math.random()<.12)continue;spots.push([xx+rand(-.12,.12),zz+rand(-.1,.1)])}
 const im=new THREE.InstancedMesh(merged,m,spots.length),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
 spots.forEach(([x0,z0],i)=>{E.set(rand(-.12,.12),rand(0,3.14),rand(-.12,.12));Q.setFromEuler(E);const sc=rand(.8,1.1);M4.compose(new THREE.Vector3(x0,groundY(x0,z0)-.05,z0),Q,new THREE.Vector3(sc,sc*rand(.9,1.05),sc));im.setMatrixAt(i,M4)});
 im.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5,side:THREE.DoubleSide});
 scene.add(im);CLEAR.push({x:(CORN.x0+CORN.x1)/2,z:(CORN.z0+CORN.z1)/2,hw:(CORN.x1-CORN.x0)/2+.5,hd:(CORN.z1-CORN.z0)/2+.5})}
