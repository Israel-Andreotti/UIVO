const coatM=[new THREE.MeshLambertMaterial({color:0x2a2630,map:TEX.cloth}),new THREE.MeshLambertMaterial({color:0x3a2a1c,map:TEX.cloth}),new THREE.MeshLambertMaterial({color:0x1e2a22,map:TEX.cloth})];
function closet(B,x,label){
  const w=1.3,d=.8,z=B.bz-.1-d/2,b=B.base,H=2.3;
  const g=new THREE.Group();g.position.set(x,b,z);scene.add(g);
  const P=(par,sw,sh,sd,mat,px,py,pz)=>{const m=new THREE.Mesh(uvBox(new THREE.BoxGeometry(sw,sh,sd),sw,sh,sd,1.6),mat);m.position.set(px,py,pz);par.add(m);return m};
  P(g,.04,H,d,MAT.dwood,-w/2+.02,H/2,0);P(g,.04,H,d,MAT.dwood,w/2-.02,H/2,0);P(g,w,H,.04,MAT.dwood,0,H/2,d/2-.02);
  P(g,w,.04,d,MAT.dwood,0,H-.02,0);P(g,w,.07,d,MAT.dwood,0,.035,0);P(g,w,.12,.04,MAT.dwood,0,H-.06,-d/2+.02);
  P(g,w-.08,.025,.025,MAT.metal,0,1.98,.08);
  const hang=(px,m)=>{P(g,.05,.02,.36,MAT.metal,px,1.95,.08);P(g,.09,.95,.42,m,px,1.42,.08);P(g,.12,.16,.3,m,px,1.86,.08)};
  hang(-w/2+.16,coatM[0]);hang(-w/2+.3,coatM[1]);hang(w/2-.17,coatM[2]);
  P(g,.3,.25,.3,MAT.cloth,w/2-.25,.2,.15);
  const leaves=[],lw=w/2-.01,n=18,sg=new THREE.BoxGeometry(lw-.1,.048,.012),m4=new THREE.Matrix4(),q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-.6),one=new THREE.Vector3(1,1,1);
  for(const s of[-1,1]){const pv=new THREE.Group();pv.position.set(s*w/2,0,-d/2);g.add(pv);const cx=-s*lw/2;
    P(pv,.05,H-.12,.035,MAT.wood,-s*.025,(H-.12)/2,0);P(pv,.05,H-.12,.035,MAT.wood,-s*(lw-.025),(H-.12)/2,0);
    P(pv,lw,.07,.035,MAT.wood,cx,.08,0);P(pv,lw,.07,.035,MAT.wood,cx,H-.16,0);P(pv,lw,.06,.035,MAT.wood,cx,1.1,0);
    const sl=new THREE.InstancedMesh(sg,MAT.wood,n);for(let i=0;i<n;i++){const y=i<9?.2+i*.098:1.2+(i-9)*.098;m4.compose(new THREE.Vector3(cx,y,0),q,one);sl.setMatrixAt(i,m4)}pv.add(sl);
    P(pv,.02,.1,.03,MAT.metal,-s*(lw-.07),1.1,-.03);leaves.push(pv)}
  solid(x,z,w,d,true);CLOSETS.push({x,z,base:b,label:label||'armário',dir:-1,yaw:0,leaves,openT:0});
}
