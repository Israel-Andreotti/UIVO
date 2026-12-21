/* caminhonete abandonada na valeta da estrada */
{const tx=39,tz=ROADZ-4.4,g=groundY(tx,tz),T=new THREE.Group();T.position.set(tx,g,tz);T.rotation.set(.05,.35,-.07);scene.add(T);
 const paint=new THREE.MeshLambertMaterial({color:0x4a5a5a,map:TEX.plaster}),rust2=new THREE.MeshLambertMaterial({color:0x5a3a24,map:TEX.plaster}),glass=new THREE.MeshLambertMaterial({color:0x0a0e12}),tire=new THREE.MeshLambertMaterial({color:0x141414});
 const P3=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);T.add(o);return o};
 P3(4.6,.5,1.8,paint,0,.75,0);P3(1.5,.8,1.7,paint,-.6,1.4,0);P3(1.2,.25,1.75,rust2,-2.1,1.08,0);P3(.05,.55,1.4,glass,-1.36,1.45,0);for(const s of[-1,1])P3(1.1,.45,.03,glass,-.55,1.48,s*.86);
 P3(2.2,.5,.08,rust2,1.2,1.25,.86);P3(2.2,.5,.08,paint,1.2,1.25,-.86);P3(.08,.5,1.7,rust2,2.3,1.25,0);
 for(const[x,z,fl]of[[-1.5,.85,0],[-1.5,-.85,1],[1.5,.85,0],[1.5,-.85,0]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.26,14),tire);w.rotation.x=Math.PI/2;w.position.set(x,fl?.24:.38,z);if(fl)w.scale.set(1,1,.7);T.add(w)}
 const hd=P3(1.2,.06,1.6,rust2,-2.1,1.35,0);hd.rotation.z=-.5;hd.position.y=1.55;
 solid(tx,tz,4.8,3.2,false);CLEAR.push({x:tx,z:tz,hw:3,hd:2.4})}
/* postes de luz mortos ao longo da estrada, com fios caídos */
{const wireM=new THREE.LineBasicMaterial({color:0x111111}),poles=[];
 for(let x=-(MAPR-14);x<=MAPR-14;x+=13){const z=ROADZ+3.7,xx=x+rand(-1,1);if(nearPath(xx,z,1.4)||Math.hypot(xx-CARX,z-ROADZ)<4||CLEAR.some(c=>Math.abs(xx-c.x)<c.hw+.3&&Math.abs(z-c.z)<c.hd+.3))continue;
   const g=groundY(xx,z),lean=Math.random()<.25?rand(.06,.14):rand(-.03,.03),pg=new THREE.Group();pg.position.set(xx,g,z);pg.rotation.z=lean;scene.add(pg);
   const pl=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,7.5,7),MAT.dwood);pl.position.y=3.75;pg.add(pl);const cr=new THREE.Mesh(new THREE.BoxGeometry(1.6,.12,.12),MAT.dwood);cr.position.y=7;pg.add(cr);
   for(const s of[-.65,0,.65]){const ins=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.14,6),MAT.white);ins.position.set(s,7.12,0);pg.add(ins)}
   pg.updateMatrixWorld(true);poles.push(pg);solid(xx,z,.3,.3,false);CLEAR.push({x:xx,z,hw:.5,hd:.5})}
 for(let i=0;i<poles.length-1;i++){const a=poles[i],b=poles[i+1];for(const s of[-.65,0,.65]){if(Math.random()<.15)continue;const pa=new THREE.Vector3(s,7.2,0).applyMatrix4(a.matrixWorld),pb=new THREE.Vector3(s,7.2,0).applyMatrix4(b.matrixWorld),pts=[];
   for(let k=0;k<=12;k++){const t=k/12,v=pa.clone().lerp(pb,t);v.y-=Math.sin(Math.PI*t)*1.1;pts.push(v)}scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wireM))}}}
