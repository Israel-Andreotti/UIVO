/* pickups */
const pickups=[];
const glowMat=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(140,170,255,1)');gr.addColorStop(.3,'rgba(90,120,255,.45)');gr.addColorStop(1,'rgba(60,80,255,0)');
  x.fillStyle=gr;x.fillRect(0,0,64,64);return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true})})();
const bulletG=new THREE.CylinderGeometry(.06,.06,.32,10);
const bulletM=new THREE.MeshLambertMaterial({color:0xc8d4ff,emissive:0x3a4a90});
bulletSpots.forEach(s=>{const g=new THREE.Group();
  const b=new THREE.Mesh(bulletG,bulletM);g.add(b);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.06,.14,10),bulletM);tip.position.y=.23;g.add(tip);
  const sp=new THREE.Sprite(glowMat);sp.scale.set(1.6,1.6,1);sp.position.y=.05;g.add(sp);
  g.position.set(s.x,groundAt(s.x,s.z)+.6,s.z);scene.add(g);pickups.push({g,type:'bullet',x:s.x,z:s.z,fy:groundAt(s.x,s.z)})});
const canM=new THREE.MeshPhongMaterial({color:0x9a1a10,specular:0x553333,shininess:28}),canD=new THREE.MeshLambertMaterial({color:0x222222});
function makeCan(){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.BoxGeometry(.34,.42,.16),canM);b.position.y=.21;g.add(b);
  const h=new THREE.Mesh(new THREE.BoxGeometry(.2,.05,.05),canD);h.position.y=.46;g.add(h);
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.1,8),canD);sp.position.set(.12,.47,0);sp.rotation.z=-.5;g.add(sp);
  const lm=new THREE.MeshBasicMaterial({color:0x6a5c18});for(const z of[.081,-.081]){const l=new THREE.Mesh(new THREE.PlaneGeometry(.18,.11),lm);l.position.set(0,.22,z);if(z<0)l.rotation.y=Math.PI;g.add(l)}
  return g}
const canSpots=[{x:CAMP.x+2.2,z:CAMP.z-.4},{x:BARN.x+2.5,z:BARN.bz+BARN.out*1.6,loft:true},{x:SHED.x-.9,z:SHED.z-.3},{x:HUNT.x+2,z:HUNT.z+2},{x:RUIN.x+1.3,z:RUIN.z-1.2}];
/* gasolina fracionada: galões cheios, galões pela metade e garrafas espalhadas; cada um enche um pedaço do tanque (o tanque precisa de 100%) */
function makeBottle(){const g=new THREE.Group(),lm=new THREE.MeshPhongMaterial({color:0xc8a838,transparent:true,opacity:.72,shininess:70,specular:0x666666});
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.048,.048,.22,14),lm);b.rotation.z=Math.PI/2;b.position.y=.048;g.add(b);
  const nk=new THREE.Mesh(new THREE.CylinderGeometry(.018,.042,.06,12),lm);nk.rotation.z=-Math.PI/2;nk.position.set(.14,.048,0);g.add(nk);
  const cp=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.025,10),new THREE.MeshLambertMaterial({color:0xb0201a}));cp.rotation.z=Math.PI/2;cp.position.set(.18,.048,0);g.add(cp);
  const lb=new THREE.Mesh(new THREE.CylinderGeometry(.049,.049,.08,14,1,true),new THREE.MeshLambertMaterial({color:0xe8e0c8,side:THREE.DoubleSide}));lb.rotation.z=Math.PI/2;lb.position.set(-.02,.048,0);g.add(lb);return g}
const FUELSZ={full:{n:'Galão cheio',sc:.95,amt:[32,38]},half:{n:'Galão pela metade',sc:.72,amt:[18,24]},bottle:{n:'Garrafa de gasolina',sc:1,amt:[8,13]}};
const canName=p=>FUELSZ[p.size||'full'].n;
['full','full','half','half','half','bottle','bottle','bottle'].forEach((sz,i)=>{const s=canSpots[i%canSpots.length],g=sz==='bottle'?makeBottle():makeCan(),fy=groundAt(s.x,s.z);g.scale.setScalar(FUELSZ[sz].sc);g.position.set(s.x,fy,s.z);scene.add(g);
  pickups.push({g,type:'can',size:sz,amt:30,x:s.x,z:s.z,fy})});
const fpBat=makeCarBat();fpBat.scale.setScalar(1.1);fpBat.position.set(-.3,-.62,-.55);fpBat.rotation.set(.15,.4,0);fpBat.visible=false;camera.add(fpBat);
const fpCan=makeCan();fpCan.scale.setScalar(.8);fpCan.position.set(-.34,-.62,-.5);fpCan.rotation.set(.1,.5,.05);fpCan.visible=false;camera.add(fpCan);
const fpBottle=makeBottle();fpBottle.scale.setScalar(1.6);fpBottle.position.set(-.3,-.42,-.5);fpBottle.rotation.set(.2,1.3,.35);fpBottle.visible=false;camera.add(fpBottle);
/* pilha grande, igual ao ícone do inventário: corpo amarelo com raio preto, faixa preta embaixo e polo prateado */
const CELLTEX=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#d8b81a';x.fillRect(0,0,128,64);
  x.fillStyle='#2a2a2a';for(const o of[0,64]){x.beginPath();x.moveTo(o+36,8);x.lineTo(o+22,34);x.lineTo(o+31,34);x.lineTo(o+25,56);x.lineTo(o+42,26);x.lineTo(o+32,26);x.closePath();x.fill()}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;return t})();
function makeCell(){const g=new THREE.Group(),r=.042;
  const top=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.085,18),[new THREE.MeshLambertMaterial({map:CELLTEX,emissive:0x5a4400}),new THREE.MeshLambertMaterial({color:0xd8b81a,emissive:0x5a4400}),new THREE.MeshLambertMaterial({color:0xd8b81a})]);top.position.y=.0475+.0425;g.add(top);
  const bot=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.97,.045,18),new THREE.MeshLambertMaterial({color:0x2a2a2a}));bot.position.y=.025;g.add(bot);
  const nub=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.012,10),new THREE.MeshPhongMaterial({color:0xb8b8b8,specular:0x888888,shininess:60}));nub.position.y=.139;g.add(nub);
  return g}
battSpots.forEach(s=>{const g=makeCell();
  g.position.set(s.x,groundAt(s.x,s.z),s.z);scene.add(g);pickups.push({g,type:'batt',x:s.x,z:s.z,fy:groundAt(s.x,s.z)})});

/* rocks to throw */
const pebG=new THREE.DodecahedronGeometry(.09,0),pebM=new THREE.MeshLambertMaterial({color:0x8a8880,map:TEX.stone});
{const rs=[{x:CARX+2.5,z:ROADZ+3.6},{x:3.2,z:1.2}];
 for(let i=0;i<70&&rs.length<10;i++){const a=rand(0,6.28),r=rand(6,40),x=Math.cos(a)*r,z=Math.sin(a)*r;
   if(nearBuild(x,z,1.5)||Math.abs(z-ROADZ)<3.5||near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+.8)||rs.some(q=>Math.hypot(q.x-x,q.z-z)<7))continue;rs.push({x,z})}
 rs.forEach(q=>{const g=new THREE.Group();for(let k=0;k<3;k++){const m=new THREE.Mesh(pebG,pebM);m.position.set(rand(-.13,.13),.06,rand(-.13,.13));m.scale.setScalar(rand(.7,1.2));m.rotation.set(rand(0,3),rand(0,3),0);g.add(m)}
   const fy=groundAt(q.x,q.z);g.position.set(q.x,fy,q.z);scene.add(g);pickups.push({g,type:'rock',x:q.x,z:q.z,fy})})}
/* first-aid kits */
const medM=new THREE.MeshLambertMaterial({color:0xd8d4cc,map:TEX.cloth}),crossM=new THREE.MeshBasicMaterial({color:0xa01818});
function makeMed(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.24,.1,.17),medM);b.position.y=.05;g.add(b);
  for(const[w,d]of[[.12,.035],[.035,.12]]){const c=new THREE.Mesh(new THREE.BoxGeometry(w,.005,d),crossM);c.position.y=.103;g.add(c)}return g}
{const ms=[];
 for(let i=0;i<0;i++){const a=rand(0,6.28),r=rand(10,38),x=Math.cos(a)*r,z=Math.sin(a)*r;
   if(nearBuild(x,z,1.5)||Math.abs(z-ROADZ)<3.5||near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+.8)||ms.some(q=>Math.hypot(q.x-x,q.z-z)<12))continue;ms.push({x,z})}
 ms.forEach(q=>{const g=makeMed(),fy=groundAt(q.x,q.z);g.position.set(q.x,fy,q.z);g.rotation.y=rand(0,6);scene.add(g);pickups.push({g,type:'med',x:q.x,z:q.z,fy})})}
