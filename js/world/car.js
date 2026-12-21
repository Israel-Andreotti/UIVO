/* car on the road */
const CAR=new THREE.Group();
const carLamp=new THREE.SpotLight(0xfff2d8,3,48,.48,.45,1.2);
{
const paint=new THREE.MeshPhongMaterial({color:0x4a1414,specular:0x3a2a2a,shininess:38}),glassM=new THREE.MeshLambertMaterial({color:0x06080c}),
      tire=new THREE.MeshLambertMaterial({color:0x0b0b0b}),dash=new THREE.MeshLambertMaterial({color:0x111111});
const mk=(w,h,d,mat,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);CAR.add(m);return m};
/* carroceria: perfil lateral de sedã extrudado, com caixas de roda recortadas */
const ext=(shape,depth,mat,bev)=>{const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:3,curveSegments:14});g.translate(0,0,-depth/2);const m=new THREE.Mesh(g,mat);CAR.add(m);return m};
{const S=new THREE.Shape();S.moveTo(-2.12,.36);S.lineTo(-1.82,.36);S.absarc(-1.35,.36,.47,Math.PI,0,true);S.lineTo(.88,.36);S.absarc(1.35,.36,.47,Math.PI,0,true);
 S.lineTo(2.1,.36);S.quadraticCurveTo(2.22,.4,2.2,.62);S.quadraticCurveTo(2.19,.84,2.02,.9);S.lineTo(.98,1.0);S.lineTo(-1.6,1.02);S.lineTo(-2.0,.98);S.quadraticCurveTo(-2.2,.92,-2.2,.7);S.quadraticCurveTo(-2.2,.42,-2.12,.36);
/* casca oca: laterais finas com o perfil inteiro, capô e porta-malas fechados, assoalho; a cabine fica vazia por dentro */
 for(const z of[-.82,.82]){const m=ext(S,.05,paint,.035);m.position.z=z}
 const Fr=new THREE.Shape();Fr.moveTo(.88,.98);Fr.lineTo(.88,.36);Fr.absarc(1.35,.36,.47,Math.PI,0,true);Fr.lineTo(2.1,.36);Fr.quadraticCurveTo(2.22,.4,2.2,.62);Fr.lineTo(2.17,.74);Fr.lineTo(.98,.74);Fr.lineTo(.98,.98);
 ext(Fr,1.62,paint,.04);
 /* cofre do motor: fundo escuro, bloco, tampa de válvulas, radiador e a bateria */
 {const dk=new THREE.MeshLambertMaterial({color:0x161616}),eng=new THREE.MeshPhongMaterial({color:0x3a3c3e,specular:0x222222,shininess:20}),rust=new THREE.MeshLambertMaterial({color:0x4a3a2a});
  mk(1.12,.02,1.5,dk,1.58,.745,0);
  mk(.55,.1,.62,eng,1.38,.8,-.05);mk(.5,.03,.5,new THREE.MeshPhongMaterial({color:0x7a1a12,shininess:30}),1.38,.865,-.05);
  mk(.06,.06,1.3,rust,2.06,.77,0);
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,8),dk);tube.rotation.z=Math.PI/2;tube.position.set(1.75,.79,.15);CAR.add(tube);
  const res=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.1,10),new THREE.MeshLambertMaterial({color:0x8a8a6a,transparent:true,opacity:.8}));res.position.set(1.1,.8,.55);CAR.add(res);
  /* bateria velha: estufada, com terminais corroídos e ácido vazado */
  const bd=new THREE.Group();bd.position.set(1.65,.745,.5);bd.scale.y=.6;CAR.add(bd);
  const cb=new THREE.Mesh(new THREE.BoxGeometry(.32,.2,.2),new THREE.MeshLambertMaterial({color:0x1d1d1a}));cb.position.y=.1;cb.scale.set(1,1,1.08);bd.add(cb);
  for(const z of[-.06,.06]){const t=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshLambertMaterial({color:0xb8c8a0}));t.position.set(z>0?.1:-.1,.21,z);bd.add(t)}
  const acid=new THREE.Mesh(new THREE.CircleGeometry(.14,12),new THREE.MeshLambertMaterial({color:0x6a7a3a,transparent:true,opacity:.7}));acid.rotation.x=-Math.PI/2;acid.position.set(.05,.006,.05);bd.add(acid);
  /* bateria nova (aparece quando instalada) */
  const bn=new THREE.Group();bn.position.set(1.65,.745,.5);bn.scale.y=.6;bn.visible=false;CAR.add(bn);
  const nb=new THREE.Mesh(new THREE.BoxGeometry(.32,.2,.2),new THREE.MeshPhongMaterial({color:0x1a2a4a,shininess:40}));nb.position.y=.1;bn.add(nb);
  for(const[z,c]of[[-.06,0x222222],[.06,0xaa2018]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.04,8),new THREE.MeshLambertMaterial({color:c}));t.position.set(z>0?.1:-.1,.22,z);bn.add(t)}
  CAR.userData.batDead=bd;CAR.userData.batNew=bn}
 /* capô articulado na base do para-brisa */
 {const H=new THREE.Shape();H.moveTo(0,0);H.lineTo(1.04,-.1);H.quadraticCurveTo(1.21,-.16,1.22,-.26);H.lineTo(1.17,-.26);H.quadraticCurveTo(1.15,-.17,1.03,-.14);H.lineTo(0,-.045);H.lineTo(0,0);
  const g=new THREE.ExtrudeGeometry(H,{depth:1.56,bevelEnabled:true,bevelThickness:.02,bevelSize:.015,bevelSegments:2,curveSegments:10});g.translate(0,0,-.78);
  const hood=new THREE.Group();hood.position.set(.98,1.0,0);CAR.add(hood);const hm=new THREE.Mesh(g,paint);hood.add(hm);
  const und=new THREE.Mesh(new THREE.BoxGeometry(1.0,.006,1.44),new THREE.MeshLambertMaterial({color:0x2a2622}));und.rotation.z=-.095;und.position.set(.52,-.065,0);hood.add(und);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.62,6),new THREE.MeshLambertMaterial({color:0x8a8a8a}));rod.geometry.translate(0,.31,0);rod.position.set(1.95,.8,-.62);rod.visible=false;CAR.add(rod);
  CAR.userData.hood=hood;CAR.userData.rod=rod}
 /* tampinha do tanque: lado direito traseiro */
 {const fp=new THREE.Group();fp.position.set(-1.38,.84,.858);CAR.add(fp);fp.userData.noShadowTree=1;
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.012,16),paint);lid.rotation.x=Math.PI/2;lid.geometry.translate(.075,0,0);fp.add(lid);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.075,.088,18),new THREE.MeshLambertMaterial({color:0x151515}));ring.position.set(-1.305,.84,.853);CAR.add(ring);
  const neck=new THREE.Mesh(new THREE.CircleGeometry(.05,14),new THREE.MeshLambertMaterial({color:0x2a2a2a}));neck.position.set(-1.305,.84,.852);CAR.add(neck);
  fp.position.x=-1.38;CAR.userData.flap=fp;
  /* aro metálico claro e um brilho âmbar quando você chega perto carregando gasolina */
  ring.material.color.setHex(0x9a9a98);
  const mk=document.createElement('canvas');mk.width=mk.height=64;{const x=mk.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,200,90,1)');g.addColorStop(.35,'rgba(255,170,60,.5)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
  const fm=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(mk),transparent:true,depthWrite:false,depthTest:false,opacity:0}));fm.scale.set(.45,.45,1);fm.position.set(-1.305,.84,.9);fm.renderOrder=5;CAR.add(fm);CAR.userData.fuelMark=fm}
 const Rr=new THREE.Shape();Rr.moveTo(-2.12,.36);Rr.lineTo(-1.82,.36);Rr.absarc(-1.35,.36,.47,Math.PI,0,true);Rr.lineTo(-.88,.5);Rr.lineTo(-1.88,.5);Rr.lineTo(-1.88,1.01);Rr.lineTo(-2.0,.98);
 Rr.quadraticCurveTo(-2.2,.92,-2.2,.7);Rr.quadraticCurveTo(-2.2,.42,-2.12,.36);ext(Rr,1.62,paint,.07);
 mk(1.76,.14,1.62,new THREE.MeshLambertMaterial({color:0x151313,map:TEX.cloth}),0,.43,0);
 /* cabine de vidro com colunas: para-brisa inclinado, teto e vigia traseira */
 const G=new THREE.Shape();G.moveTo(.96,1.0);G.lineTo(.52,1.68);G.quadraticCurveTo(.45,1.73,.35,1.73);G.lineTo(-1.2,1.73);G.quadraticCurveTo(-1.32,1.73,-1.38,1.66);G.lineTo(-1.92,1.02);G.lineTo(.96,1.0);
 ext(G,1.5,glassM,.04);
 const R=new THREE.Shape();R.moveTo(.5,1.7);R.quadraticCurveTo(.45,1.76,.35,1.765);R.lineTo(-1.2,1.765);R.quadraticCurveTo(-1.33,1.765,-1.4,1.69);R.lineTo(-1.36,1.66);R.lineTo(.46,1.66);R.lineTo(.5,1.7);
 ext(R,1.5,paint,.05);
 const pil=(x0,y0,x1,y1,w)=>{for(const z of[-.79,.79]){const L=Math.hypot(x1-x0,y1-y0),b=mk(w,L,.08,paint,(x0+x1)/2,(y0+y1)/2,z);b.rotation.z=Math.atan2(x0-x1,y1-y0)}};
 pil(.95,1.0,.48,1.72,.09);pil(-.62,1.02,-.62,1.72,.12);pil(-1.9,1.03,-1.36,1.7,.2);
 for(const z of[-.8,.8])mk(2.75,.035,.03,new THREE.MeshLambertMaterial({color:0x5a5e62}),-.47,1.03,z*1.01)}
const plast=new THREE.MeshLambertMaterial({color:0x1c1c1e,map:TEX.cloth}),seatM=new THREE.MeshLambertMaterial({color:0x2a2420,map:TEX.cloth});
const dsh=mk(.45,.2,1.6,plast,.6,1.0,0);dsh.rotation.z=-.12;
mk(.2,.1,.42,plast,.46,1.12,-.4);
const face=new THREE.MeshBasicMaterial({color:0x14241a}),ring=new THREE.MeshBasicMaterial({color:0x3a6a48}),ndl=new THREE.MeshBasicMaterial({color:0xff7a24});
const gauge=(z,ang)=>{const r=new THREE.Mesh(new THREE.RingGeometry(.05,.058,20),ring),f=new THREE.Mesh(new THREE.CircleGeometry(.05,20),face);
  for(const m of[r,f]){m.position.set(.355,1.1,z);m.rotation.y=-Math.PI/2;CAR.add(m)}
  const n=new THREE.Mesh(new THREE.BoxGeometry(.005,.042,.006),ndl);n.geometry.translate(0,.021,0);n.position.set(.352,1.1,z);n.rotation.set(ang,0,0);CAR.add(n);return n};
gauge(-.49,.9);CAR.userData.fuelNeedle=gauge(-.31,1.9);
const fl=mk(.01,.018,.03,new THREE.MeshBasicMaterial({color:0xff5010}),.352,1.07,-.31);CAR.userData.fuelLight=fl;
const sw=new THREE.Mesh(new THREE.TorusGeometry(.19,.024,8,20),plast);sw.position.set(.3,1.02,-.4);sw.rotation.set(0,Math.PI/2,0);sw.rotateX(-.45);CAR.add(sw);
for(const a of[0,2.1,4.2]){const sp=mk(.02,.17,.03,plast,.3,1.02,-.4);sp.rotation.x=a;sp.geometry.translate(0,.085,0)}
const col=mk(.32,.06,.06,plast,.45,1.0,-.4);col.rotation.z=-.4;
for(const z of[-.4,.4]){mk(.55,.12,.5,seatM,-.35,.74,z);const bk=mk(.1,.7,.5,seatM,-.66,1.08,z);bk.rotation.z=.16;mk(.08,.18,.26,seatM,-.74,1.5,z)}
mk(.9,.22,.2,plast,-.1,.78,0);mk(.03,.14,.03,plast,.05,.94,0);
mk(.03,.07,.22,plast,.66,1.6,0);mk(.006,.05,.2,new THREE.MeshBasicMaterial({color:0x1a2230}),.645,1.6,0);
const fr=new THREE.Group();fr.position.set(.62,1.56,0);CAR.add(fr);const frm=new THREE.Mesh(new THREE.BoxGeometry(.01,.08,.05),new THREE.MeshLambertMaterial({color:0x2f6a2a}));frm.position.y=-.09;fr.add(frm);CAR.userData.fresh=fr;
for(const z of[-.84,.84])mk(1.9,.3,.04,plast,-.3,.98,z);
const wsM=new THREE.MeshBasicMaterial({color:0x6a88a8,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide});
const ws=new THREE.Mesh(new THREE.PlaneGeometry(.72,1.6),wsM);ws.position.set(.74,1.37,0);ws.rotation.set(0,Math.PI/2,0);ws.rotateX(-.55);CAR.add(ws);
/* --- detailed interior --- */
{
const roofF=new THREE.MeshLambertMaterial({color:0x3e3a34,map:TEX.cloth}),dk=new THREE.MeshLambertMaterial({color:0x121212}),
      chrome=new THREE.MeshLambertMaterial({color:0x6a6e72}),glow=c=>new THREE.MeshBasicMaterial({color:c});
const ctex=(draw)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');draw(x);const t=new THREE.CanvasTexture(c);return new THREE.MeshBasicMaterial({map:t,transparent:true})};
const dial=(max,step,label)=>ctex(x=>{x.translate(64,64);x.strokeStyle='#7fd49a';x.fillStyle='#9fe6b4';x.lineWidth=3;
  for(let i=0;i<=10;i++){const a=Math.PI*.75+i/10*Math.PI*1.5;x.beginPath();x.moveTo(Math.cos(a)*50,Math.sin(a)*50);x.lineTo(Math.cos(a)*(i%2?44:40),Math.sin(a)*(i%2?44:40));x.stroke()}
  x.font='bold 13px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=10;i+=2){const a=Math.PI*.75+i/10*Math.PI*1.5;x.fillText(String(i/10*max|0),Math.cos(a)*30,Math.sin(a)*30)}
  x.font='10px sans-serif';x.fillStyle='#5fa47a';x.fillText(label,0,28)});
for(const[z,m]of[[-.49,dial(160,20,'km/h')],[-.31,dial(8,1,'E    F')]]){const c=new THREE.Mesh(new THREE.CircleGeometry(.05,24),m);c.position.set(.354,1.1,z);c.rotation.y=-Math.PI/2;CAR.add(c)}
const mk2=(w,h,d,mat,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);CAR.add(m);return m};
/* center stack, radio, vents, glovebox */
mk2(.14,.32,.34,dk,.5,.9,0);
const radio=ctex(x=>{x.fillStyle='#120a02';x.fillRect(0,0,128,128);x.fillStyle='#ffb040';x.font='bold 34px monospace';x.textAlign='center';x.fillText('88.7',64,58);x.font='16px monospace';x.fillText('FM   --:--',64,92)});
const rd=new THREE.Mesh(new THREE.PlaneGeometry(.16,.07),radio);rd.position.set(.428,.98,0);rd.rotation.y=-Math.PI/2;CAR.add(rd);
for(const z of[-.06,.06])mk2(.01,.02,.02,chrome,.428,.92,z);
for(const z of[-.62,-.08,.08,.62]){mk2(.02,.06,.12,dk,.41,1.06,z);for(let i=0;i<3;i++)mk2(.021,.006,.11,chrome,.41,1.04+i*.02,z)}
mk2(.012,.13,.38,new THREE.MeshLambertMaterial({color:0x242424}),.395,.88,.42);mk2(.014,.02,.06,chrome,.39,.93,.42);
/* steering: horn pad */
const hp=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.04,14),dk);hp.position.set(.29,1.02,-.4);hp.rotation.z=Math.PI/2;hp.rotation.y=.0;hp.rotateX(0);CAR.add(hp);
/* pedals, gear knob, handbrake */
for(const[z,w]of[[-.5,.06],[-.38,.1],[-.27,.08]])mk2(.03,.12,w,dk,.42,.55,z);
const kn=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),dk);kn.position.set(.05,1.02,0);CAR.add(kn);
const hb=mk2(.28,.03,.04,dk,-.28,.9,.12);hb.rotation.z=.25;
/* seats: cushions, bolsters, seatbelt */
for(const z of[-.4,.4]){for(const s of[-1,1])mk2(.5,.08,.06,MAT.cloth,-.35,.84,z+s*.22);
  for(let i=0;i<3;i++){const sl=mk2(.02,.6,.44,MAT.cloth,-.6+i*.0,1.08,z);sl.rotation.z=.16;sl.position.x=-.605;sl.position.y=.9+i*.2;sl.scale.y=.02}}
const belt=new THREE.Mesh(new THREE.BoxGeometry(.012,.85,.05),new THREE.MeshLambertMaterial({color:0x1a1a1a}));belt.position.set(-.58,1.2,-.42);belt.rotation.set(.75,0,.12);CAR.add(belt);
mk2(.04,.06,.04,chrome,-.62,1.58,-.68);
/* rear bench */
mk2(.5,.14,1.5,MAT.cloth,-1.12,.74,0);const rb=mk2(.1,.62,1.5,MAT.cloth,-1.36,1.08,0);rb.rotation.z=.14;
/* roof liner, visors, dome light */
mk2(2.0,.02,1.58,roofF,-.3,1.71,0);
for(const z of[-.4,.4]){const v=mk2(.24,.025,.5,roofF,.56,1.66,z);v.rotation.z=-.15}
mk2(.12,.02,.1,glow(0x3a3426),-.25,1.695,0);
/* door panels: armrest, handle, B pillar, side glass */
for(const z of[-.82,.82]){mk2(.5,.05,.08,MAT.cloth,-.25,1.03,z*.96);mk2(.09,.03,.02,chrome,.15,1.1,z*.98);mk2(.08,.66,.06,MAT.cloth,-.6,1.37,z)}
const sg=new THREE.MeshBasicMaterial({color:0x6a88a8,transparent:true,opacity:.06,depthWrite:false,side:THREE.DoubleSide});
for(const z of[-.835,.835]){const g=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.6),sg);g.position.set(-.3,1.38,z);CAR.add(g)}
/* exterior: mirrors, grille, bumpers, door seams */
for(const s of[-1,1]){const mr=mk2(.16,.11,.1,paint,.72,1.1,s*.97);mk2(.005,.08,.07,glow(0x1a2230),.645,1.1,s*.97);mk2(.06,.04,.12,paint,.78,1.06,s*.9)}
/* grade, para-choques cromados, frisos e maçanetas */
mk2(.04,.2,1.0,dk,2.19,.66,0);for(let i=0;i<5;i++)mk2(.02,.012,.98,chrome,2.21,.58+i*.04,0);
for(const x of[-2.2,2.21]){const b=mk2(.1,.12,1.7,chrome,x,.42,0);b.scale.y=1}
for(const x of[-2.2,2.21])for(const s of[-1,1]){const c=mk2(.2,.12,.08,chrome,x-Math.sign(x)*.08,.42,s*.82);c.rotation.y=s*Math.sign(x)*.35}
for(const s of[-1,1]){mk2(3.1,.03,.01,chrome,-.05,.8,s*.915);for(const x of[-.62,.9])mk2(.012,.58,.006,dk,x,.72,s*.912);
  for(const x of[.55,-.95])mk2(.16,.035,.03,chrome,x,.9,s*.925);mk2(3.0,.12,.04,dk,-.05,.42,s*.89)}
/* placa traseira e tampa do tanque */
mk2(.01,.13,.4,new THREE.MeshLambertMaterial({color:0xc8c4b8}),-2.215,.6,0);
}

/* rodas: pneu com banda arredondada, aro de aço e calota; caixa de roda escura por dentro */
const tg2=new THREE.TorusGeometry(.27,.1,10,22),rimG=new THREE.CylinderGeometry(.21,.21,.2,18),capG=new THREE.CylinderGeometry(.1,.12,.03,14),
  rimM=new THREE.MeshPhongMaterial({color:0x8a8e92,specular:0x999999,shininess:50}),wellM=new THREE.MeshLambertMaterial({color:0x050505,side:THREE.BackSide});
for(const x of[-1.35,1.35])for(const z of[-.82,.82]){const t=new THREE.Mesh(tg2,tire);t.position.set(x,.37,z);t.userData.noCast=1;CAR.add(t);
  const r=new THREE.Mesh(rimG,rimM);r.rotation.x=Math.PI/2;r.position.set(x,.37,z);CAR.add(r);const c=new THREE.Mesh(capG,rimM);c.rotation.x=Math.PI/2;c.position.set(x,.37,z+Math.sign(z)*.11);CAR.add(c);
  for(let i=0;i<5;i++){const a=i/5*6.28,n=mk(.03,.03,.02,tire,x+Math.cos(a)*.07,.37+Math.sin(a)*.07,z+Math.sign(z)*.13)}
  const well=new THREE.Mesh(new THREE.CylinderGeometry(.47,.47,.16,16,1,true,0,Math.PI),wellM);well.rotation.set(0,Math.PI/2,Math.PI/2);well.position.set(x,.36,z*.93);well.userData.noShadow=1;CAR.add(well)}
/* faróis redondos com aro cromado e lanternas traseiras */
const hl=CAR.userData.hl=new THREE.MeshBasicMaterial({color:0xfff4d8}),tl=new THREE.MeshBasicMaterial({color:0x8a0a0a});
for(const z of[-.62,.62]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.04,18),hl);h.rotation.z=Math.PI/2;h.position.set(2.21,.74,z);/* embutido na frente */CAR.add(h);
  const ri=new THREE.Mesh(new THREE.TorusGeometry(.115,.018,6,18),new THREE.MeshPhongMaterial({color:0x9a9ea2,shininess:60}));ri.rotation.y=Math.PI/2;ri.position.set(2.218,.74,z);CAR.add(ri);
  mk(.03,.06,.16,new THREE.MeshBasicMaterial({color:0xb06010}),2.19,.56,z*1.04);
  mk(.03,.2,.34,tl,-2.205,.78,z);mk(.031,.05,.34,new THREE.MeshBasicMaterial({color:0xddd8cc}),-2.207,.67,z)}
carLamp.position.set(2.32,.75,0);CAR.add(carLamp);carLamp.castShadow=true;carLamp.shadow.mapSize.set(1024,1024);carLamp.shadow.camera.near=.5;carLamp.shadow.bias=-.0003;carLamp.shadow.normalBias=.03;
const tgt=new THREE.Object3D();tgt.position.set(25,-.5,0);CAR.add(tgt);carLamp.target=tgt;
}
CAR.position.set(CARX,groundY(CARX,ROADZ),ROADZ);scene.add(CAR);
solid(CARX,ROADZ,4.6,1.95,true);SOLIDS[SOLIDS.length-1].rt=groundY(CARX,ROADZ)+1.45;
/* poste de luz em cima do carro: com a bateria morta os faróis apagam, e a única luz da estrada é esse poste de sódio
   que o carro parou embaixo. A luz é um holofote fixo apontado para baixo; a sombra dele só é refeita quando algo muda */
const STREETLAMP=new THREE.SpotLight(0xffb070,2,24,.82,.55,1.25);
{const sx=CARX+.9,sz=ROADZ+3.7,g=groundY(sx,sz),pole=new THREE.Group();pole.position.set(sx,g,sz);scene.add(pole);
 const metal=new THREE.MeshLambertMaterial({color:0x3a3c3e}),glow=new THREE.MeshBasicMaterial({color:0xffc98a});
 const m=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);pole.add(o);return o};
 m(new THREE.CylinderGeometry(.11,.15,7.6,8),MAT.dwood,0,3.8,0);m(new THREE.BoxGeometry(1.6,.12,.12),MAT.dwood,0,7.05,0);
 for(const s of[-.65,0,.65])m(new THREE.CylinderGeometry(.05,.05,.14,6),MAT.white,s,7.17,0);
 /* braço de metal saindo do poste por cima da estrada, com a luminária curvada na ponta */
 const arm=m(new THREE.CylinderGeometry(.045,.045,3.4,6),metal,0,6.35,-1.6);arm.rotation.x=Math.PI/2-.12;
 m(new THREE.CylinderGeometry(.035,.035,.9,6),metal,0,5.95,-.25).rotation.x=.9;
 const head=m(new THREE.BoxGeometry(.42,.16,.85),metal,0,6.52,-3.35);head.rotation.x=-.1;
 m(new THREE.BoxGeometry(.32,.03,.62),glow,0,6.43,-3.35).rotation.x=-.1;
 solid(sx,sz,.3,.3,false);CLEAR.push({x:sx,z:sz,hw:.6,hd:.6});
 pole.updateMatrixWorld(true);const lp=new THREE.Vector3(0,6.35,-3.35).applyMatrix4(pole.matrixWorld);
 STREETLAMP.position.copy(lp);STREETLAMP.target.position.set(lp.x+.4,lp.y-7,lp.z+.6);scene.add(STREETLAMP,STREETLAMP.target);
 STREETLAMP.castShadow=true;STREETLAMP.shadow.mapSize.set(1024,1024);STREETLAMP.shadow.camera.near=1;STREETLAMP.shadow.bias=-.0005;STREETLAMP.shadow.normalBias=.03;STREETLAMP.userData.base=STREETLAMP.intensity}
