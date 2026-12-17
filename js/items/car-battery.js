function makeCarBat(){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(.34,.24,.2),new THREE.MeshLambertMaterial({color:0x1a1c1e}));b.position.y=.12;g.add(b);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(.35,.03,.21),new THREE.MeshLambertMaterial({color:0x2a4a8a}));lid.position.y=.255;g.add(lid);
  for(const[x,c]of[[-.11,0xb02020],[.11,0x202020]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.04,8),new THREE.MeshLambertMaterial({color:c}));t.position.set(x,.29,0);g.add(t)}
  const h=new THREE.Mesh(new THREE.BoxGeometry(.2,.02,.02),new THREE.MeshLambertMaterial({color:0x111111}));h.position.y=.33;g.add(h);return g}
