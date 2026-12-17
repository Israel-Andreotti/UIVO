/* serra ao longe: montanhas escuras recortadas contra o céu, fora da neblina */
{const mm=new THREE.MeshBasicMaterial({color:0x0d131c,fog:false}),mm2=new THREE.MeshBasicMaterial({color:0x0f1620,fog:false});
 for(let i=0;i<34;i++){const a=i/34*Math.PI*2+rand(-.06,.06),r=rand(160,210),hgt=rand(70,130),rad=rand(45,75);
   const g=new THREE.ConeGeometry(rad,hgt,7,3);const pp=g.attributes.position;for(let j=0;j<pp.count;j++){if(pp.getY(j)<hgt/2-.1){pp.setX(j,pp.getX(j)*rand(.8,1.2));pp.setZ(j,pp.getZ(j)*rand(.8,1.2));pp.setY(j,pp.getY(j)+rand(-4,4))}}
   const m=new THREE.Mesh(g,i%2?mm:mm2);m.position.set(Math.cos(a)*r,hgt/2-8,Math.sin(a)*r);m.rotation.y=rand(0,3);m.renderOrder=-1;scene.add(m)}}
