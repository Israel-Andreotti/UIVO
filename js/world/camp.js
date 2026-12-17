/* acampamento abandonado do outro lado do riacho */
const CAMP={x:7,z:39.5};
{const{x:cx,z:cz}=CAMP,g=groundY(cx,cz);const t2=routeTo(BRIDGE.x,BRIDGE.z+3.9,cx-1.6,cz-1.4,null);if(t2)trail(t2,1);
 const tentM=new THREE.MeshLambertMaterial({color:0x3a5a3a,map:TEX.cloth,side:THREE.DoubleSide}),tx=cx+2.2,tz=cz+1.2,tg=groundY(tx,tz);
 for(const s of[-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.5,4,3),tentM);const pp=pl.geometry.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,rand(-.06,.06));
   pl.position.set(tx+s*.52,tg+.62,tz);pl.rotation.set(0,Math.PI/2,0);pl.rotateX(-s*.78);scene.add(pl)}
 const rip=new THREE.Mesh(new THREE.PlaneGeometry(.9,.8),tentM);rip.position.set(tx+.9,tg+.15,tz+1.4);rip.rotation.set(-1.3,.4,0);scene.add(rip);
 box(.04,1.3,.04,MAT.dwood,tx,tg+.6,tz-1.2);const fp=box(.04,1.3,.04,MAT.dwood,tx+.3,tg+.12,tz+1.3);fp.rotation.x=1.45;prop(tx,tz,.8,1.3,true);
 for(let i=0;i<10;i++){const a=i/10*6.28;const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.16,0),MAT.stone);r.position.set(cx+Math.cos(a)*.55,g+.06,cz+Math.sin(a)*.55);scene.add(r)}
 const ash=new THREE.Mesh(new THREE.CircleGeometry(.45,12),new THREE.MeshLambertMaterial({color:0x1a1816}));ash.rotation.x=-Math.PI/2;ash.position.set(cx,g+.03,cz);scene.add(ash);
 const charM=new THREE.MeshLambertMaterial({color:0x151210,emissive:0x2a0800});for(let i=0;i<4;i++){const l=cyl(.06,.6,charM,cx,g+.1,cz,6);l.rotation.set(Math.PI/2-.2,i*.8,0)}
 for(const s of[-1,1]){const lg=cyl(.2,1.6,logM,cx+s*1.4,g+.2,cz-.3,8);lg.rotation.set(0,s*.3,Math.PI/2)}prop(cx,cz,1.6,.9,false);
 const bp=box(.36,.5,.22,new THREE.MeshLambertMaterial({color:0x6a3a1a,map:TEX.cloth}),cx-1.1,g+.24,cz+1.1);bp.rotation.set(.25,.6,0);
 const bag=cyl(.22,1.5,new THREE.MeshLambertMaterial({color:0x7a2a1a,map:TEX.cloth}),tx-.1,tg+.12,tz-2.2,10);bag.rotation.set(0,1.3,Math.PI/2);bag.scale.set(1,1,.6);
 CLEAR.push({x:cx+1,z:cz,hw:3,hd:3});}
