let _mBARN=mark();
/* 2. celeiro abandonado */
const HAYB=[];
const BARN=building({x:-38,z:-30,w:11,d:8,h:4.2,win:[['l',.5],['r',.5],['b',.2]],doors:[['b',.5,1.4]],mat:MAT.barn,doorW:2.8,roof:'gable',rise:2.6,name:'Celeiro abandonado'});
{
const b=BARN.base;
for(const p of[[-42.3,-32.8],[-42.3,-31.9],[-41.1,-32.8]]){const nk=p[1]<-32.5&&p[0]<-42?2:1;for(let k=0;k<nk;k++)box(1.2,.75,.85,MAT.hay,p[0],b+.38+k*.75,p[1]);
  const so={x:p[0],z:p[1],hx:.6,hz:.425,top:0,nk};SOLIDS.push(so);HAYB.push(so)}
for(const p of[[-41.2,-27.6],[-34.2,-27.6]]){const g=new THREE.Group();
  for(let k=0;k<6;k++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,7,5),MAT.hay);m.scale.set(rand(.7,1),rand(.45,.65),rand(.6,.85));m.position.set(rand(-.4,.4),.25,rand(-.3,.3));g.add(m)}
  g.position.set(p[0],b,p[1]);scene.add(g);HAY.push({x:p[0],z:p[1]})}
box(.25,1.4,.1,MAT.metal,-34,b+.7,-26.2);box(.1,.1,1.2,MAT.metal,-34,b+.15,-26.6).rotation.x=.3;
const l=new THREE.PointLight(0xff9a40,.45,8,1.8);l.position.set(-38,b+3.2,-28);scene.add(l);LAMPS.push(l);
/* lâmpada pendurada da cumeeira por um fio comprido */
l.position.y=b+4.45;const lamp=box(.15,.22,.15,new THREE.MeshBasicMaterial({color:0xffb060}),-38,b+4.55,-28);const rdg=b+4.2+2.6;box(.02,rdg-(b+4.7),.02,MAT.metal,-38,(rdg+b+4.7)/2,-28);
const shd=new THREE.Mesh(new THREE.ConeGeometry(.24,.18,12,1,true),new THREE.MeshLambertMaterial({color:0x2a2a2a,side:THREE.DoubleSide}));shd.position.set(-38,b+4.68,-28);scene.add(shd);
}
relocate(_mBARN,BARN,-18,-27,true);
/* fardos de feno: dá pra subir neles (o topo vira piso e a colisão some quando você está em cima) */
for(const so of HAYB){so.top=BARN.base+.75*so.nk;PLATS.push({x0:so.x-.6,x1:so.x+.6,z0:so.z-.425,z1:so.z+.425,y:so.top})}
