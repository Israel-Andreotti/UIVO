function makeGun(){
  const g=new THREE.Group();
  const metal=new THREE.MeshLambertMaterial({color:0x40444a}),wd=new THREE.MeshLambertMaterial({color:0x5a3219,map:TEX.planks});
  const bg=new THREE.CylinderGeometry(.024,.024,.75,8);
  for(const s of[-1,1]){const b=new THREE.Mesh(bg,metal);b.rotation.x=Math.PI/2;b.position.set(s*.025,0,-.45);g.add(b)}
  const body=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.22),metal);body.position.z=-.02;g.add(body);
  const fore=new THREE.Mesh(new THREE.BoxGeometry(.08,.06,.3),wd);fore.position.set(0,-.05,-.3);g.add(fore);
  const stock=new THREE.Mesh(new THREE.BoxGeometry(.07,.12,.45),wd);stock.position.set(0,-.07,.3);stock.rotation.x=-.18;g.add(stock);
  return g;
}
/* sua cabana foi ampliada: 10x8 -> 14x11. cx/cz levam coordenadas do desenho antigo para a planta nova */
const cx0=x=>Math.abs(x)>4.1?Math.sign(x)*(7-(5-Math.abs(x))):Math.abs(x)<.8?x:x*1.4;
const cz0=z=>z<4.15?z:z>10.35?14.25-(11.25-z):Math.abs(z-7.25)<.8?8.75+(z-7.25):3.25+(z-3.25)*1.375;
/* e depois da segunda ampliação (fator k da cabana) */
const cx=x=>typeof CAB==='undefined'?cx0(x):CAB.x+ipm(cx0(x)-CAB.x,CAB.w0/2,CAB.k),cz=z=>typeof CAB==='undefined'?cz0(z):CAB.z+ipm(cz0(z)-CAB.z,CAB.d0/2,CAB.k);
const GUNPOS={x:cx(4.6),z:cz(6.0)};
const WALLGUN=makeGun();WALLGUN.position.set(cx(4.83),1.65,cz(6.0));WALLGUN.rotation.z=.05;WALLGUN.visible=false;/* a espingarda saiu do jogo: o objetivo é consertar o carro e fugir */
const gunLight={intensity:0,position:new THREE.Vector3()};
const fpGun=makeGun();fpGun.position.set(.2,-.22,-.32);fpGun.rotation.y=.04;fpGun.visible=false;
