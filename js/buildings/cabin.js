/* 1. casa da beira da estrada (perto de onde o carro quebra): sala, quarto e cozinha. Não é do personagem: é da Marta e do J. */
const CAB=building({x:0,z:8.75,w:14,d:11,k:1.25,h:3,doorX:2.1,win:[['l',.25],['l',.78],['r',.13],['r',.82],['b',.38]],doors:[['b',.8,1.2]],
  parts:[{ax:'x',at:0,from:-7,to:7,gaps:[[-3.5,1.2,true],[3.5,1.3,false]]},{ax:'z',at:0,from:0,to:5.5,gaps:[[2.75,1.1,false]]}],name:'Casa da beira da estrada'});
{
const b=CAB.base,fz=CAB.fz;
box(CAB.w,.1,CAB.d,MAT.dwood,CAB.x,b+2.95,CAB.z);
const r=new THREE.Mesh(new THREE.ConeGeometry(10.6*CAB.k,2.9,4),MAT.roof);r.rotation.y=Math.PI/4;r.position.set(CAB.x,b+4.45,CAB.z);r.scale.set(1,1,.79);scene.add(r);
const lamp=new THREE.PointLight(0xff8a30,.8,9,1.5);lamp.position.set(-3.5,b+1.8,fz-1.3);scene.add(lamp);LAMPS.push(lamp);
const inl=new THREE.PointLight(0xff7a20,.55,6,1.6);inl.position.set(cx(2.6),b+1.5,cz(9.4));scene.add(inl);LAMPS.push(inl);
const ll=new THREE.PointLight(0xff9040,.35,6,1.6);ll.position.set(cx(-1.5),b+2,cz(5.2));scene.add(ll);LAMPS.push(ll);
/* varanda coberta na frente, com guarda-corpo, e chaminé de pedra na lateral */
{const z0=fz-2.05,z1=fz-.1,px0=-4.6,px1=4.6,pd=z1-z0,pm=(z0+z1)/2;
 box(px1-px0,.5,pd,MAT.dwood,0,b-.25,pm);for(let i=0;i<9;i++)box(.02,.012,pd,MAT.roof,px0+.5+i*1.0,b+.005,pm);
 PLATS.push({x0:px0,x1:px1,z0:z0,z1:fz,y:b});
 for(const x of[px0+.12,-1.0,px1-.12]){box(.18,2.55,.18,MAT.dwood,x,b+1.27,z0+.12);solid(x,z0+.12,.2,.2,false)}
 const rf=box(px1-px0+.5,.12,pd+.6,MAT.roof,0,b+2.62,pm-.15);rf.rotation.x=-.16;CEILS.push({x0:px0-.3,x1:px1+.3,z0:z0-.4,z1:fz+.1,y:b+2.36});
 box(px1-px0+.5,.16,.14,MAT.dwood,0,b+2.42,z0+.02);
 const rail=(x0,x1)=>{const L=x1-x0,m=(x0+x1)/2;box(L,.08,.1,MAT.dwood,m,b+.92,z0+.12);box(L,.06,.08,MAT.dwood,m,b+.18,z0+.12);
   for(let x=x0+.14;x<x1-.05;x+=.24)box(.05,.74,.05,MAT.dwood,x,b+.55,z0+.12);solid(m,z0+.12,L,.14,false)};
 rail(px0+.2,-1.1);
 for(const x of[px0+.12,px1-.12]){const L=pd-.25,m=z0+.12+L/2;box(.1,.08,L,MAT.dwood,x,b+.92,m);for(let z=z0+.3;z<fz-.2;z+=.24)box(.05,.74,.05,MAT.dwood,x,b+.55,z);solid(x,m,.14,L,false)}
 const cx0=CAB.lx-.5,cz0=CAB.z-.3;box(1.1,5.6,1.3,CHIMM,cx0,b+1.8,cz0);box(.8,1.2,.9,CHIMM,cx0,b+5.1,cz0);box(1,.14,1.1,CHIMM,cx0,b+5.75,cz0);solid(cx0,cz0,1.1,1.3,true);
}
/* sala */
/* cozinha */
{const q=IP(CAB,6.45,12.15);box(.06,.18,.06,new THREE.MeshBasicMaterial({color:0xffe0a0}),q.x,b+.89,q.z)}
/* quarto */
closet(CAB,cx(-2.2));
WALLGUN.position.y+=b;gunLight.position.y+=b;
}
