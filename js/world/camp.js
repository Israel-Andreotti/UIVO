/* acampamento abandonado do outro lado do riacho */
const CAMP={x:14*WS/2,z:92*WS/2};
{const{x:cx,z:cz}=CAMP,g=groundY(cx,cz);const t2=routeTo(BRIDGE.x,BRIDGE.z+3.9,cx-1.6,cz-1.4,null);if(t2)trail(t2,1);
 const tentM=new THREE.MeshLambertMaterial({color:0x3a5a3a,map:TEX.cloth,side:THREE.DoubleSide}),tx=cx+2.2,tz=cz+1.2,tg=groundY(tx,tz);
 /* barraca em pé: dá para entrar pela frente e se esconder deitado lá dentro (funciona como o armário, com o QTE da respiração) */
 const TL=2.8,TW=2.1,TH=1.45,sl=Math.hypot(TW/2,TH);
 for(const s of[-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(sl,TL,4,4),tentM);const pp=pl.geometry.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,rand(-.04,.04));
   pl.rotation.set(-Math.PI/2,0,0);pl.rotateY(s*Math.atan2(TH,TW/2));pl.position.set(tx+s*TW/4,tg+TH/2,tz);scene.add(pl)}
 {const sh=new THREE.Shape();sh.moveTo(-TW/2,0);sh.lineTo(TW/2,0);sh.lineTo(0,TH);sh.lineTo(-TW/2,0);const back=new THREE.Mesh(new THREE.ShapeGeometry(sh),tentM);back.position.set(tx,tg,tz+TL/2);scene.add(back)}
 const flaps=[];for(const s of[-1,1]){const pv=new THREE.Group();pv.position.set(tx+s*TW/2,tg,tz-TL/2);scene.add(pv);
   const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(-s*TW/2,0);sh.lineTo(-s*TW/2,TH);sh.lineTo(0,0);const f=new THREE.Mesh(new THREE.ShapeGeometry(sh),tentM);pv.add(f);pv.rotation.y=s*.9;flaps.push(pv)}
 const tfl=new THREE.Mesh(new THREE.PlaneGeometry(TW*.95,TL*.95),new THREE.MeshLambertMaterial({color:0x2a2418,map:TEX.cloth}));tfl.rotation.x=-Math.PI/2;tfl.position.set(tx,tg+.03,tz);scene.add(tfl);
 box(.04,TH+.05,.04,MAT.dwood,tx,tg+TH/2,tz-TL/2-.02);box(.04,TH+.05,.04,MAT.dwood,tx,tg+TH/2,tz+TL/2+.02);
 solid(tx,tz,TW,TL,true);
 CLOSETS.push({x:tx,z:tz,base:tg,label:'barraca',dir:-1,yaw:0,leaves:flaps,openT:0,eye:.7,exit:TL/2+.8,tx:tx,tz:tz-TL/2+.2});
 for(let i=0;i<10;i++){const a=i/10*6.28;const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.16,0),MAT.stone);r.position.set(cx+Math.cos(a)*.55,g+.06,cz+Math.sin(a)*.55);scene.add(r)}
 const ash=new THREE.Mesh(new THREE.CircleGeometry(.45,12),new THREE.MeshLambertMaterial({color:0x1a1816}));ash.rotation.x=-Math.PI/2;ash.position.set(cx,g+.03,cz);scene.add(ash);
 const charM=new THREE.MeshLambertMaterial({color:0x151210,emissive:0x2a0800});for(let i=0;i<4;i++){const l=cyl(.06,.6,charM,cx,g+.1,cz,6);l.rotation.set(Math.PI/2-.2,i*.8,0)}
 for(const s of[-1,1]){const lx=cx+s*1.4,lz=cz-.3,rot=s*.3,lg=cyl(.2,1.6,logM,lx,g+.2,lz,8);lg.rotation.set(0,rot,Math.PI/2);
   /* colisão como a dos troncos caídos da mata: blocos baixos ao longo do tronco, dá para pular por cima */
   for(let k=0;k<4;k++){const t=(k+.5)/4-.5,px=lx+Math.cos(rot)*1.6*t,pz=lz-Math.sin(rot)*1.6*t;solid(px,pz,.42,.42,false);SOLIDS[SOLIDS.length-1].top=groundY(px,pz)+.4}}prop(cx,cz,1.6,.9,false);
 const bp=box(.36,.5,.22,new THREE.MeshLambertMaterial({color:0x6a3a1a,map:TEX.cloth}),cx-1.1,g+.24,cz+1.1);bp.rotation.set(.25,.6,0);
 const bag=cyl(.22,1.5,new THREE.MeshLambertMaterial({color:0x7a2a1a,map:TEX.cloth}),tx-.1,tg+.12,tz-2.2,10);bag.rotation.set(0,1.3,Math.PI/2);bag.scale.set(1,1,.6);
 CLEAR.push({x:cx+1,z:cz,hw:3,hd:3});}
