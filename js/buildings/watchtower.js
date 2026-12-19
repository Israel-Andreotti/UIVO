/* 7. torre de vigia */
const TOWER={x:-22*WS/2,z:-42*WS/2};
/* caixa d'água: quatro pernas abertas com contraventamento em X, cano central, tanque redondo com telhado cônico,
   passarela com guarda-corpo e uma escada de marinheiro vertical para subir */
{
const TX=TOWER.x,TZ=TOWER.z,g=groundY(TX,TZ),top=g+6,wd=MAT.wood,steel=new THREE.MeshPhongMaterial({color:0x5a5650,map:TEX.plaster,bumpMap:TEX.plaster,bumpScale:.02,shininess:14,specular:0x222222}),
  rust=new THREE.MeshPhongMaterial({color:0x6a4632,map:TEX.plaster,bumpMap:TEX.plaster,bumpScale:.03,shininess:8}),conc=new THREE.MeshLambertMaterial({color:0x6a6660,map:TEX.stone});
TOWER.top=top;
const beam=(ax,ay,az,bx,by,bz,r,m)=>{const L=Math.hypot(bx-ax,by-ay,bz-az),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,8),m);c.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(bx-ax,by-ay,bz-az).normalize());scene.add(c);return c};
const B0=2.3,B1=1.45,yb=g+.35,P=(t,a,b)=>[TX+a*(B0+(B1-B0)*t),yb+(top-yb)*t,TZ+b*(B0+(B1-B0)*t)];
for(const a of[-1,1])for(const b of[-1,1]){const p0=P(0,a,b),p1=P(1,a,b);beam(...p0,...p1,.09,steel);
  const f=box(.6,.5,.6,conc,p0[0],g+.1,p0[2]);SOLIDS.push({x:p0[0],z:p0[2],hx:.3,hz:.3,top:g+.36})}
/* travessas e X em cada face */
const faces=[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]];
for(const t of[.5,1])for(const[[a0,b0],[a1,b1]]of faces)beam(...P(t,a0,b0),...P(t,a1,b1),.05,steel);
for(const[t0,t1]of[[0,.5],[.5,1]])for(const[[a0,b0],[a1,b1]]of faces){beam(...P(t0,a0,b0),...P(t1,a1,b1),.025,steel);beam(...P(t0,a1,b1),...P(t1,a0,b0),.025,steel)}
beam(TX,g,TZ,TX,top+.2,TZ,.13,rust);SOLIDS.push({x:TX,z:TZ,hx:.15,hz:.15,top:top-.3});
/* passarela quadrada de grade */
const E=3.3;box(2*E+.1,.1,2*E+.1,steel,TX,top-.05,TZ);
for(let k=-E+.1;k<=E-.09;k+=.2){box(.02,.02,2*E,steelD2(),TX+k,top+.005,TZ)}
/* mãos-francesas: das pernas até a borda da passarela, que agora é mais larga */
for(const a of[-1,1])for(const b of[-1,1]){const p=P((top-1.6-yb)/(top-yb),a,b);beam(...p,TX+a*(E-.05),top-.1,TZ+b*(E-.05),.04,steel);beam(...p,TX+a*(E-.05),top-.1,TZ,.03,steel);beam(...p,TX,top-.1,TZ+b*(E-.05),.03,steel)}
for(const a of[-1,1]){box(.08,.1,2*E,steel,TX+a*(E-.04),top-.13,TZ);box(2*E,.1,.08,steel,TX,top-.13,TZ+a*(E-.04))}
function steelD2(){return steelD2.m||(steelD2.m=new THREE.MeshLambertMaterial({color:0x2a2826}))}
/* tanque, fundo arredondado e telhado cônico com bolinha no topo */
const tank=new THREE.Mesh(new THREE.CylinderGeometry(1.65,1.65,2.6,28,1),rust);tank.position.set(TX,top+1.4,TZ);scene.add(tank);
for(let i=0;i<5;i++){const hp=new THREE.Mesh(new THREE.TorusGeometry(1.67,.03,5,28),steel);hp.rotation.x=Math.PI/2;hp.position.set(TX,top+.3+i*.55,TZ);scene.add(hp)}
const bot=new THREE.Mesh(new THREE.SphereGeometry(1.65,24,10,0,Math.PI*2,Math.PI/2,Math.PI/2),rust);bot.scale.y=.45;bot.position.set(TX,top+.1,TZ);scene.add(bot);
const roofM=new THREE.MeshPhongMaterial({color:0x4a4844,shininess:10,specular:0x222222,side:THREE.DoubleSide}),rf=new THREE.Mesh(new THREE.ConeGeometry(2.05,1.5,28),roofM);rf.position.set(TX,top+3.45,TZ);scene.add(rf);
const rim=new THREE.Mesh(new THREE.CylinderGeometry(2.06,2.06,.08,28,1,true),steel);rim.position.set(TX,top+2.72,TZ);scene.add(rim);
const ball=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),roofM);ball.position.set(TX,top+4.25,TZ);scene.add(ball);
/* tanque: colisão redonda, só para quem está na passarela (registrada junto das árvores) */
TOWER.tankC={x:TX,z:TZ,r:1.68,bot:top-.4};TOWER.E=E;
/* guarda-corpo com treliça em X; abertura do lado da escada (+x) */
const RH=1.0;
const rail=(x0,z0,x1,z1)=>{beam(x0,top+RH,z0,x1,top+RH,z1,.035,steel);beam(x0,top+.12,z0,x1,top+.12,z1,.03,steel);const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/.6));
  for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;beam(x,top,z,x,top+RH,z,.025,steel);
    if(i<n){const x2=x0+(x1-x0)*(i+1)/n,z2=z0+(z1-z0)*(i+1)/n;beam(x,top+.12,z,x2,top+RH,z2,.012,steel);beam(x2,top+.12,z2,x,top+RH,z,.012,steel)}}
  SOLIDS.push({x:(x0+x1)/2,z:(z0+z1)/2,hx:Math.abs(x1-x0)/2+.04,hz:Math.abs(z1-z0)/2+.04,bot:top-.4})};
rail(TX-E,TZ-E,TX+E,TZ-E);rail(TX-E,TZ+E,TX+E,TZ+E);rail(TX-E,TZ-E,TX-E,TZ+E);rail(TX+E,TZ-E,TX+E,TZ-.45);rail(TX+E,TZ+.45,TX+E,TZ+E);
PLATS.push({x0:TX-E,x1:TX+E,z0:TZ-E,z1:TZ+E,y:top});
/* escada de marinheiro vertical encostada na passarela, do chão até a abertura do guarda-corpo */
const lx=TX+E+.32,gl=Math.min(groundY(lx,TZ-.25),groundY(lx,TZ+.25),groundY(lx,TZ))-.08;TOWER.lad={x:lx,z:TZ,y0:gl,y1:top,nx:-1,nz:0};
for(const sz of[-.25,.25])beam(lx,gl,TZ+sz,lx,top+1.1,TZ+sz,.03,steel);
for(let y=gl+.38;y<top+1;y+=.3)beam(lx,y,TZ-.25,lx,y,TZ+.25,.018,steel);
for(const sz of[-.25,.25])beam(lx,top+1.1,TZ+sz,TX+E,top+1.1,TZ+sz,.03,steel);
for(let y=gl+2.2;y<top-.2;y+=.9){const hp=new THREE.Mesh(new THREE.TorusGeometry(.38,.018,4,16,Math.PI),steel);hp.position.set(lx+.02,y,TZ);hp.rotation.set(0,Math.PI/2,0);hp.rotation.order='YXZ';scene.add(hp)}
CLEAR.push({x:TX+.3,z:TZ,hw:4,hd:3.6});
}
