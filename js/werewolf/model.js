/* ---------- WEREWOLF ---------- */
function makeWolf(){
  const root=new THREE.Group();
  const fur=new THREE.MeshLambertMaterial({color:0x241c16,map:TEX.fur}),dark=new THREE.MeshLambertMaterial({color:0x100c09,map:TEX.fur}),
        claw=new THREE.MeshLambertMaterial({color:0xc8bfae}),mouth=new THREE.MeshBasicMaterial({color:0x3a0606}),nose=new THREE.MeshLambertMaterial({color:0x080808});
  const S=(r,sx,sy,sz,mat,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);par.add(m);return m};
  const C=(r1,r2,h,mat,par,x=0,y=0,z=0)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,9),mat);m.position.set(x,y,z);par.add(m);return m};
  const G=(par,x,y,z,rx=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.x=rx;par.add(g);return g};
  const body=G(root,0,1.45,0);
  const torso=G(body,0,0,0,.45);
  S(.3,1.15,.9,1.05,fur,0,0,0,torso);
  C(.38,.27,.95,fur,torso,0,.5,.05);
  S(.43,1.15,1,1,fur,0,1.0,.1,torso);
  S(.3,1.2,.8,1,dark,0,1.22,-.14,torso);
  for(let i=0;i<11;i++){const a=-1.4+i*.28,t=new THREE.Mesh(new THREE.ConeGeometry(.07,.38,5),dark);
    t.position.set(Math.sin(a)*.36,1.2+Math.cos(a*1.3)*.05,-.05+Math.cos(a)*.12);t.rotation.set(-1.9,0,-a*.6);torso.add(t)}
  const nk=C(.15,.2,.45,fur,torso,0,1.33,.34);nk.rotation.x=.85;
  const head=G(torso,0,1.47,.58);head.scale.setScalar(1.2);
  S(.22,1,.88,1.1,fur,0,0,0,head);S(.12,1.6,.5,1,dark,0,.13,.08,head);
  const sn=C(.075,.14,.44,fur,head,0,-.06,.3);sn.rotation.x=Math.PI/2;
  S(.05,1.2,.8,1,nose,0,-.03,.53,head);
  for(let i=0;i<4;i++)for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.ConeGeometry(.012,.05,4),claw);t.position.set(s*.05,-.13,.22+i*.07);t.rotation.x=Math.PI;head.add(t)}
  const jaw=G(head,0,-.12,.08);
  const jm=C(.05,.1,.38,fur,jaw,0,-.02,.2);jm.rotation.x=Math.PI/2;
  C(.04,.08,.3,mouth,jaw,0,.02,.2).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++)for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.ConeGeometry(.011,.045,4),claw);t.position.set(s*.045,.04,.1+i*.07);jaw.add(t)}
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(.075,.3,5),dark);e.position.set(s*.13,.22,-.06);e.rotation.set(-.35,0,-s*.25);head.add(e)}
  const eyeM=new THREE.MeshBasicMaterial({color:0xff2a00,fog:false});
  const eyes=[];for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),eyeM);e.scale.set(1.2,.7,1);e.position.set(s*.095,.05,.2);head.add(e);eyes.push(e)}
  const eyeL=new THREE.Object3D();eyeL.intensity=.7;eyeL.position.set(0,.05,.5);head.add(eyeL);/* só o ponto de onde sai a luz dos olhos: ver wolfEyeLight */
  const arms=[],legs=[];
  for(const s of[-1,1]){
    const sh=G(torso,s*.44,1.05,.15);
    S(.16,1,1.2,1,fur,0,-.05,0,sh);
    C(.1,.075,.78,fur,sh,0,-.39,0);
    const el=G(sh,0,-.78,0,-.55);
    C(.075,.06,.74,dark,el,0,-.37,0);
    S(.085,1.1,.7,1.3,dark,0,-.76,.03,el);
    for(let k=-1.5;k<=1.5;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.018,.16,4),claw);c.position.set(k*.035,-.84,.1);c.rotation.x=Math.PI*.8;el.add(c)}
    arms.push(sh);
    const hip=G(body,s*.23,-.05,0);
    const th=G(hip,0,0,0,-.6);S(.17,1,1.5,1.1,fur,0,-.2,0,th);C(.13,.09,.66,fur,th,0,-.33,0);
    const kn=G(th,0,-.66,0,1.3);C(.08,.055,.6,dark,kn,0,-.3,0);
    const an=G(kn,0,-.6,0,-.9);C(.055,.05,.38,dark,an,0,-.19,0);
    S(.07,1,.5,1.7,dark,0,-.4,.05,an);
    for(let k=-1;k<=1;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.017,.1,4),claw);c.position.set(k*.04,-.42,.16);c.rotation.x=Math.PI/2;an.add(c)}
    legs.push(hip);
  }
  const tl=G(body,0,0,-.28,-2.2);C(.07,.025,.75,dark,tl,0,.37,0);
  return{root,body,torso,head,jaw,arms,legs,tail:tl,eyes,eyeL};
}
const W=makeWolf();scene.add(W.root);
/* a luz dos olhos mora na cena, e não no lobo: se ela sumisse junto com ele, o número de luzes mudaria
   e o jogo travaria recompilando todos os shaders. Com o lobo escondido, só a intensidade vai a zero */
const EYELIGHT=new THREE.PointLight(0xff2000,0,5,2);scene.add(EYELIGHT);
function wolfEyeLight(){EYELIGHT.intensity=W.root.visible?W.eyeL.intensity:0;if(W.root.visible){W.eyeL.updateWorldMatrix(true,false);EYELIGHT.position.setFromMatrixPosition(W.eyeL.matrixWorld)}}
