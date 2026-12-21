/* VEGETAÇÃO EM BLOCOS: cada bloco de CHUNK metros vira uma malha instanciada com a própria esfera de contorno.
   Assim só se desenha (e só projeta sombra) o bloco que está à vista e dentro da neblina; numa malha única, a mata inteira seria desenhada sempre. */
const CHUNK=24;
/* items: lista de {x,z,m:Matrix4}; reach: quanto uma peça passa do ponto onde nasce; far: a partir de quantos metros nem desenha
   (só para planta baixa: o pinheiro alto aparece contra o céu mesmo longe, e some apenas fora da visão) */
function chunked(geo,mat,items,reach,far,noCast){
  const cells=new Map();for(const it of items){const k=Math.floor(it.x/CHUNK)+','+Math.floor(it.z/CHUNK);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(it)}
  const p=new THREE.Vector3(),box=new THREE.Box3();
  for(const list of cells.values()){
    /* mesmos vértices para todos os blocos; só a esfera muda */
    const g=new THREE.BufferGeometry();for(const n in geo.attributes)g.setAttribute(n,geo.attributes[n]);g.setIndex(geo.index);
    const im=new THREE.InstancedMesh(g,mat,list.length);box.makeEmpty();
    list.forEach((it,i)=>{im.setMatrixAt(i,it.m);box.expandByPoint(p.setFromMatrixPosition(it.m))});
    g.boundingSphere=box.getBoundingSphere(new THREE.Sphere());g.boundingSphere.radius+=reach;
    im.frustumCulled=true;im.userData.far=far||0;im.userData.noCast=!!noCast;scene.add(im)}
}
