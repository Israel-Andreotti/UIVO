const prop=(x,z,hw,hd,sol)=>{CLEAR.push({x,z,hw,hd});if(sol)solid(x,z,hw*2,hd*2,false)};
const cyl=(r,h,mat,x,y,z,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg||10),mat);m.position.set(x,y,z);scene.add(m);return m};
const logM=new THREE.MeshLambertMaterial({color:0x3a2a1c,map:TEX.bark}),cutM=new THREE.MeshLambertMaterial({color:0x8a6a44}),
  rustM=new THREE.MeshLambertMaterial({color:0x4a3022}),graveM=new THREE.MeshLambertMaterial({color:0x5a5852,map:TEX.stone});
{
 /* lenha empilhada e cepo, ao lado da sua cabana */
 const wx=CAB.rx+1.4,wz=CAB.z+.8,g0=groundY(wx,wz);
 for(let r=0;r<3;r++)for(let i=0;i<9-r;i++){const z=wz-1.2+i*.27+r*.13,y=g0+.13+r*.23,l=cyl(.12,1,logM,wx+rand(-.06,.06),y,z,7);l.rotation.z=Math.PI/2;
   const e=cyl(.115,.01,cutM,wx+.5,y,z,7);e.rotation.z=Math.PI/2}
 box(.08,1.1,.08,MAT.dwood,wx,g0+.4,wz-1.45);box(.08,1.1,.08,MAT.dwood,wx,g0+.4,wz+1.25);prop(wx,wz,.6,1.4,true);
 const sx=CAB.rx+1.5,sz=CAB.z-2.8,gs=groundY(sx,sz);cyl(.32,.5,logM,sx,gs+.22,sz,9);cyl(.31,.01,cutM,sx,gs+.475,sz,9);
 /* só a marca do machado no cepo: o machado de verdade está trancado no anexo do caçador */
 {const cut=box(.2,.02,.03,new THREE.MeshLambertMaterial({color:0x2a1c10}),sx+.05,gs+.482,sz);cut.rotation.y=.4}
 for(let i=0;i<4;i++){const l=cyl(.1,.4,logM,sx+rand(-.8,.8),gs+.08,sz+rand(-.8,.8),7);l.rotation.set(Math.PI/2,0,rand(0,3))}
 prop(sx,sz,.45,.45,true);
 /* poço de pedra */
 const px=-11,pz=-3.5,gp=groundY(px,pz);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2,st=box(.45,.75,.28,MAT.stone,px+Math.cos(a)*.85,gp+.37,pz+Math.sin(a)*.85);st.rotation.y=-a}
 const wtr=new THREE.Mesh(new THREE.CircleGeometry(.75,14),new THREE.MeshLambertMaterial({color:0x05080a}));wtr.rotation.x=-Math.PI/2;wtr.position.set(px,gp+.1,pz);scene.add(wtr);
 for(const s of[-1,1])box(.12,1.9,.12,MAT.dwood,px+s*.95,gp+.95,pz);
 const rr=cyl(.05,2,MAT.dwood,px,gp+1.55,pz,6);rr.rotation.z=Math.PI/2;
 for(const s of[-1,1]){const r=box(2.5,.08,.9,MAT.roof,px,gp+2.05,pz+s*.36);r.rotation.x=s*.55}
 cyl(.15,.25,rustM,px+.25,gp+.9,pz,8);box(.01,.75,.01,MAT.metal,px+.25,gp+1.2,pz);
 prop(px,pz,1.05,1.05,true);
 /* caixa de correio na beira da estrada */
 const mx=CAB.door.x+2.2,mz=ROADZ+3.4,gm=groundY(mx,mz);box(.1,1.1,.1,MAT.dwood,mx,gm+.55,mz);const mb=box(.26,.24,.48,rustM,mx,gm+1.2,mz);
 box(.03,.18,.04,new THREE.MeshLambertMaterial({color:0x7a1a10}),mx+.15,gm+1.32,mz-.1);prop(mx,mz,.2,.3,false);solid(mx,mz,.3,.5,false);
 /* cemitério ao lado da capela, com cerca de ferro */
 const doorR=DOORS.some(d=>Math.abs(d.x-CHAPEL.rx)<.4&&Math.abs(d.z-CHAPEL.z)<CHAPEL.d/2+.2);
 /* cemitério maior: 4 x 4 covas, cerca de 7 x 10 m */
 /* cemitério do lado da porta lateral e da sacristia, com um corredor livre entre ele e a igreja;
    maior, com uma alameda no meio e covas bem espaçadas entre si e da cerca */
 const sideW=Math.max(...[CHAPEL,...(CHAPEL.wings||[])].map(r=>doorR?(r.x+r.w/2):-(r.x-r.w/2))),GW=4,GD=6;
 const gx=doorR?sideW+2.2+GW:-sideW-2.2-GW,gz=CHAPEL.z+CHAPEL.out*4.2,gg=groundY(gx,gz);
 for(const ox of[-2.8,-1.4,1.4,2.8])for(let j=0;j<5;j++){if(Math.random()<.15)continue;const x=gx+ox+rand(-.1,.1),z=gz-4.4+j*2.2+rand(-.15,.15),y=groundY(x,z);
   if(Math.random()<.5){const st=box(.55,.8,.14,graveM,x,y+.35,z);st.rotation.set(rand(-.08,.08),rand(-.15,.15),rand(-.1,.1));const tp=cyl(.275,.14,graveM,x,y+.75,z,10);tp.rotation.x=Math.PI/2;tp.rotation.z=st.rotation.z}
   else{const c=new THREE.Group();c.position.set(x,y,z);c.rotation.set(rand(-.1,.1),rand(-.2,.2),rand(-.15,.15));scene.add(c);
     const v=new THREE.Mesh(new THREE.BoxGeometry(.09,1,.07),MAT.dwood);v.position.y=.45;c.add(v);const h=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.07),MAT.dwood);h.position.y=.7;c.add(h)}
   const mound=new THREE.Mesh(new THREE.SphereGeometry(.5,8,5),new THREE.MeshLambertMaterial({color:0x2a2218,map:TEX.ground}));mound.scale.set(.75,.18,1.5);mound.position.set(x,y,z+.95*(gz>ROADZ?1:-1)*-1);scene.add(mound);solid(x,z,.55,.2,false)}
 const fx0=gx-GW,fx1=gx+GW,fz0=gz-GD,fz1=gz+GD;
 const G0=.38,G1=.62;
 const rail=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az);for(const yy of[.25,.85]){const r=box(L,.035,.035,MAT.metal,(ax+bx)/2,groundY((ax+bx)/2,(az+bz)/2)+yy,(az+bz)/2);r.rotation.y=-Math.atan2(bz-az,bx-ax)}};
 const fence=(ax,az,bx,bz,gap)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.22);for(let i=0;i<=n;i++){const t=i/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(gap&&t>G0-.02&&t<G1+.02)continue;
   box(.03,.95,.03,MAT.metal,x,groundY(x,z)+.47,z);if(i%2===0)box(.06,.08,.06,MAT.metal,x,groundY(x,z)+.97,z)}
   if(!gap){rail(ax,az,bx,bz);return}
   const P_=t=>[ax+(bx-ax)*t,az+(bz-az)*t];rail(ax,az,...P_(G0));rail(...P_(G1),bx,bz);
   /* portão: dois pilares com bola no topo, arco de ferro com cruz e duas folhas abertas para dentro */
   const ux=(bx-ax)/L,uz=(bz-az)/L,inx=gx-(ax+bx)/2,inz=gz-(az+bz)/2,il=Math.hypot(inx,inz),nx=inx/il,nz=inz/il,gw=(G1-G0)*L;
   for(const t of[G0,G1]){const[x,z]=P_(t),y=groundY(x,z);box(.12,1.35,.12,MAT.metal,x,y+.67,z);const bl=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),MAT.metal);bl.position.set(x,y+1.42,z);scene.add(bl)}
   const[mx,mz]=P_(.5),my=groundY(mx,mz);const arc=new THREE.Mesh(new THREE.TorusGeometry(gw/2,.025,6,16,Math.PI),MAT.metal);arc.position.set(mx,my+1.35,mz);arc.rotation.y=-Math.atan2(uz,ux);scene.add(arc);
   box(.03,.34,.03,MAT.metal,mx,my+1.35+gw/2+.12,mz);const cb=box(.2,.03,.03,MAT.metal,mx,my+1.35+gw/2+.18,mz);cb.rotation.y=-Math.atan2(uz,ux);
   for(const sd of[0,1]){const[hx,hz]=P_(sd?G1:G0),lw=gw/2-.04,a=sd?1:-1,pv=new THREE.Group();pv.position.set(hx,groundY(hx,hz),hz);scene.add(pv);
     /* folha aberta ~100° para dentro do cemitério */
     const dx=ux*(sd?-1:1),dz=uz*(sd?-1:1),ang=1.75,ox=dx*Math.cos(ang)+nx*Math.sin(ang),oz=dz*Math.cos(ang)+nz*Math.sin(ang);
     pv.rotation.y=-Math.atan2(oz,ox);
     for(let k=1;k<=4;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(.025,1.0,.025),MAT.metal);b.position.set(lw*k/4.2,.55,0);pv.add(b)}
     for(const yy of[.12,.6,1.02]){const r=new THREE.Mesh(new THREE.BoxGeometry(lw,.03,.03),MAT.metal);r.position.set(lw/2,yy,0);pv.add(r)}
     const dg=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(lw,.48),.025,.025),MAT.metal);dg.position.set(lw/2,.36,0);dg.rotation.z=Math.atan2(.48,lw);pv.add(dg)}
   const ox=mx-nx*1.6,oz=mz-nz*1.6,t=routeTo(ox,oz,ox+rand(-1.5,1.5),ROADZ+(oz>ROADZ?2.75:-2.75),null);trail([{x:mx+nx*1.2,z:mz+nz*1.2},{x:mx,z:mz},...(t||[])],1.0)};
 const gateSide=CHAPEL.out>0?1:0;
 fence(fx0,fz0,fx1,fz0,gateSide===0);fence(fx0,fz1,fx1,fz1,gateSide===1);fence(fx1,fz0,fx1,fz1);fence(fx0,fz0,fx0,fz1);
 /* alameda de terra no meio do cemitério e corredor entre a igreja e a cerca */
 {const zin=gateSide?fz0+1:fz1-1,zg=gateSide?fz1-.2:fz0+.2;trail([{x:gx,z:zin},{x:gx,z:(zin+zg)/2},{x:gx,z:zg}],1.15);
  const cxr=doorR?sideW+1.1:-sideW-1.1,sd=DOORS.find(d=>Math.abs(d.x-(doorR?CHAPEL.rx:CHAPEL.lx))<.4&&Math.abs(d.z-CHAPEL.z)<CHAPEL.d/2+.2);
  if(sd){const pts=[{x:sd.x+(doorR?.9:-.9),z:sd.z},{x:cxr,z:sd.z+(gateSide?.8:-.8)}];for(let k=1;k<=6;k++)pts.push({x:cxr+rand(-.15,.15),z:sd.z+(gateSide?1:-1)*(.8+k*((Math.abs((gateSide?fz1:fz0)-sd.z)+2)/6))});trail(pts,1.0)}}
 const fz2=gateSide?fz1:fz0,W_=fx1-fx0;
 /* a cerca dá pra pular: cada trecho é sólido só até ~0,9 m de altura */
 const fs=(x,z,w,d)=>{solid(x,z,w,d,false);SOLIDS[SOLIDS.length-1].top=groundY(x,z)+.7};
 for(const [x,z,w,d] of[[gx,fz0,W_,.1],[gx,fz1,W_,.1],[fx0,gz,.1,fz1-fz0],[fx1,gz,.1,fz1-fz0]]){if(Math.abs(z-fz2)<.01&&w>1){fs(fx0+W_*G0/2,z,W_*G0,.1);fs(fx1-W_*(1-G1)/2,z,W_*(1-G1),.1)}else fs(x,z,w,d)}
 CLEAR.push({x:gx,z:gz,hw:GW+.3,hd:GD+.3});
 /* espantalho e carroça perto do celeiro */
 const cx=BARN.lx-3.2,cz=BARN.z+1.5,gc=groundY(cx,cz);box(.1,2.4,.1,MAT.dwood,cx,gc+1.1,cz);box(1.6,.08,.08,MAT.dwood,cx,gc+1.8,cz);
 const coat=box(.6,.85,.3,MAT.cloth,cx,gc+1.55,cz);coat.rotation.y=.2;box(1.5,.22,.2,MAT.cloth,cx,gc+1.82,cz).rotation.z=.08;
 const hd2=new THREE.Mesh(new THREE.SphereGeometry(.2,9,7),MAT.hay);hd2.scale.y=1.15;hd2.position.set(cx,gc+2.2,cz);scene.add(hd2);
 const hat=cyl(.32,.03,MAT.dwood,cx,gc+2.36,cz,12);hat.rotation.z=.15;cyl(.17,.22,MAT.dwood,cx,gc+2.47,cz,10).rotation.z=.15;
 for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.ConeGeometry(.06,.25,5),MAT.hay);f.position.set(cx+s*.82,gc+1.75,cz);f.rotation.z=s*Math.PI/2;scene.add(f)}
 prop(cx,cz,.3,.3,true);
 const kx=BARN.lx-2.6,kz=BARN.z-2.4,gk=groundY(kx,kz);const bed=box(1.3,.5,2.2,MAT.wood,kx,gk+.75,kz);bed.rotation.x=.12;
 for(const s of[-1,1]){const w=cyl(.55,.08,MAT.dwood,kx+s*.72,gk+.55,kz-.3,14);w.rotation.z=Math.PI/2;cyl(.1,.1,MAT.metal,kx+s*.72,gk+.55,kz-.3,8).rotation.z=Math.PI/2}
 const sh2=box(.08,.08,1.8,MAT.dwood,kx-.25,gk+.25,kz+1.9);sh2.rotation.x=-.3;box(.08,.08,1.8,MAT.dwood,kx+.25,gk+.25,kz+1.9).rotation.x=-.3;
 for(let i=0;i<3;i++)box(.5,.35,.4,MAT.hay,kx+rand(-.3,.3),gk+1.15,kz+rand(-.6,.6));
 prop(kx,kz+.4,.85,1.6,true);
 /* barris */
 const barrel=(x,z,tip)=>{const y=groundY(x,z),b=cyl(.3,.85,rustM,x,y+(tip?.3:.43),z,12);if(tip){b.rotation.z=Math.PI/2;b.rotation.y=rand(0,3)}
   for(const yy of[-.3,0,.3]){const h=cyl(.31,.05,MAT.metal,0,0,0,12);h.position.set(0,yy,0);scene.remove(h);b.add(h)}prop(x,z,.32,.32,true)};
 barrel(SHED.lx-.65,SHED.bz-.45);barrel(SHED.lx-.7,SHED.bz-1.15);barrel(SHED.lx-1.6,SHED.bz-.7,true);
 barrel(BARN.rx+.7,BARN.z+2.6);barrel(BARN.rx+.7,BARN.z+3.3);barrel(HUNT.rx+.7,HUNT.z+.5);
/* telheiro aberto encostado na lateral do celeiro: postes, telhado de uma água, lenha e caixotes embaixo */
{const B=BARN,b=B.base,x0=B.rx,x1=B.rx+3.2,z0=B.z-3.4,z1=B.z+1.6,yh=b+3.3,yl=b+2.3;
 for(const z of[z0+.1,(z0+z1)/2,z1-.1]){const gp=groundY(x1-.1,z)-.15;box(.18,yl-gp+.1,.18,MAT.dwood,x1-.1,gp+(yl-gp)/2,z);solid(x1-.1,z,.2,.2)}
 const L=Math.hypot(x1-x0+.4,yh-yl),rf=box(L,.12,z1-z0+.5,MAT.roof,(x0+x1)/2+.2,(yh+yl)/2+.05,(z0+z1)/2);rf.rotation.z=-Math.atan2(yh-yl,x1-x0+.4);
 box(.16,.16,z1-z0+.4,MAT.dwood,x1-.1,yl,(z0+z1)/2);
 for(let r=0;r<4;r++)for(let i=0;i<7-r;i++){const lz=z0+.4+i*.27+r*.13,gl=Math.min(groundY(x0+.1,lz),groundY(x0+.6,lz),groundY(x0+1.1,lz))-.03;const l=cyl(.12,1,logM,x0+.6,gl+.13+r*.22,lz,7);l.rotation.x=Math.PI/2;l.rotation.z=Math.PI/2}
 solid(x0+.6,z0+1.3,1.1,2.1,false);
 for(const[cx,cz,sz]of[[x0+1.8,z1-.8,.6],[x0+2.3,z1-.6,.5],[x0+1.9,z1-.75,.45]]){const gc=Math.min(groundY(cx-sz/2,cz-sz/2),groundY(cx+sz/2,cz+sz/2),groundY(cx-sz/2,cz+sz/2),groundY(cx+sz/2,cz-sz/2))-.03;box(sz,sz,sz,MAT.wood,cx,gc+sz/2+(sz<.5?.6:0),cz)}
 solid(x0+2,z1-.7,1.2,1,false);CLEAR.push({x:(x0+x1)/2,z:(z0+z1)/2,hw:2,hd:3})}
 /* troncos caídos e tocos na mata */
 let nl=0,ns=0;for(let i=0;i<400&&(nl<14||ns<26);i++){const a=rand(0,6.28),r=rand(9,43)*WS,x=Math.cos(a)*r,z=Math.sin(a)*r;
   /* longe da ponte (4,30.6) e do leito do riacho, para não bloquear a travessia */
   if(nearBuild(x,z,2.5)||Math.abs(z-ROADZ)<5||Math.hypot(x-CARX,z-ROADZ)<7||Math.hypot(x-4*WS,z-30.6*WS)<7||doorZone(x,z,1)||(z>21*WS&&z<42*WS+3&&creekNear(x,z).d<CRW+1.5))continue;const y=groundY(x,z);
   if(nl<9&&Math.random()<.4){const L=rand(2.5,4.5),rot=rand(0,3.14),l=cyl(rand(.18,.28),L,logM,x,y+.2,z,8);l.rotation.set(0,rot,Math.PI/2);
     for(const s of[-1,1]){const e=cyl(.2,.01,cutM,x+Math.cos(rot)*L/2*s,y+.2,z-Math.sin(rot)*L/2*s,8);e.rotation.set(0,rot,Math.PI/2)}
     const ns2=Math.ceil(L/.5);for(let k=0;k<ns2;k++){const t=(k+.5)/ns2-.5,px=x+Math.cos(rot)*L*t,pz=z-Math.sin(rot)*L*t;solid(px,pz,.42,.42,false);SOLIDS[SOLIDS.length-1].top=y+.4;CLEAR.push({x:px,z:pz,hw:.3,hd:.3})}nl++}
   else if(ns<16){const r0=rand(.22,.4),h=rand(.25,.6);cyl(r0,h,logM,x,y+h/2-.05,z,9);cyl(r0*.95,.01,cutM,x,y+h-.04,z,9);prop(x,z,r0,r0,true);ns++}}
}
