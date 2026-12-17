/* JUNTAR O QUE É PARADO: cada malha custa uma ordem de desenho por quadro (e outra por sombra). Paredes, telhados, cercas,
   móveis etc. nunca se mexem, então as vizinhas com o mesmo tipo de material viram uma malha só. A cor de cada peça vai
   gravada nos vértices, por isso peças de cores diferentes também se juntam. A imagem é a mesma.
   ATENÇÃO: tudo que se mexe, some ou muda durante o jogo precisa estar em movingParts(); o resto do cenário é juntado e
   a malha original sai da cena. */
const MERGECELL=24;/* lado, em metros, de cada pedaço do terreno: o que está fora da tela ou na neblina continua sendo cortado por pedaço */
/* peças que se movem inteiras: o que está dentro delas só se junta entre si e continua preso a elas */
function movingParts(){
  const s=new Set([CAR,TREEX.g,WALLGUN]),add=o=>{if(o&&o.isObject3D)s.add(o)};
  for(const k in CAR.userData)add(CAR.userData[k]);/* capô, vareta, tampa do tanque, baterias, ponteiro, luz, aromatizante */
  for(const d of[...DOORS,...WINS])for(const v of d.pv)add(v.p);
  for(const c of CLOSETS)c.leaves.forEach(add);
  for(const c of CONTS)for(const q of c.parts)add(q.o);
  for(const b of BOXES)add(b.g);for(const p of pickups)add(p.g);
  add(LOCKER.pad);
  W.root.traverse(o=>{if(!o.isMesh)add(o)});/* cada articulação do lobisomem */
  return s}
const NOMERGE=['normalMap','alphaMap','aoMap','lightMap','envMap','specularMap','displacementMap','emissiveMap'];
/* impressão digital do material, menos a cor; null = não dá para juntar */
function matKey(m){
  if(!(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial)||m.transparent||m.wireframe||!m.fog||!m.visible||NOMERGE.some(k=>m[k]))return null;
  return[m.type,m.map?m.map.uuid:'',m.bumpMap?m.bumpMap.uuid:'',m.bumpScale,m.emissive?m.emissive.getHex():'',m.emissiveIntensity,m.specular?m.specular.getHex():'',m.shininess,
    m.side,m.shadowSide,m.flatShading,m.alphaTest,m.depthTest,m.depthWrite,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits].join()}
const mergedMats=new Map();
function mergedMat(m,key){let n=mergedMats.get(key);if(!n){n=m.clone();n.color.setRGB(1,1,1);n.vertexColors=true;mergedMats.set(key,n)}return n}
function mergeStatic(){
  scene.updateMatrixWorld(true);
  const moving=movingParts(),skip=new Set([camera,STARS]),groups=new Map(),inv=new Map();
  const _m=new THREE.Matrix4(),_n=new THREE.Matrix3(),_v=new THREE.Vector3();
  const walk=(o,root)=>{
    if(skip.has(o))return;if(moving.has(o))root=o;
    for(const c of o.children)walk(c,root);
    if(!o.isMesh||o.isInstancedMesh||o.children.length||o===root||!o.visible||o.renderOrder||o.userData.merged||Array.isArray(o.material))return;
    const g=o.geometry,a=g.attributes,mk=matKey(o.material);
    if(!mk||!a.position||!a.normal||a.position.isInterleavedBufferAttribute||(o.material.map&&!a.uv)||g.morphAttributes.position||g.drawRange.start||g.drawRange.count!==Infinity)return;
    let cell='';
    if(!root){if(!g.boundingSphere)g.computeBoundingSphere();
      if(g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()>MERGECELL/2)return;/* chão e asfalto já são peças únicas e enormes */
      _v.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);const b=inB(_v.x,_v.z);
      cell=b>=0?'b'+b:Math.floor(_v.x/MERGECELL)+'_'+Math.floor(_v.z/MERGECELL)}
    const key=[root?root.uuid:'',cell,mk,o.castShadow,o.receiveShadow].join('|');
    let e=groups.get(key);if(!e)groups.set(key,e={root,mk,list:[]});e.list.push(o)};
  walk(scene,null);
  for(const{root,mk,list}of groups.values()){
    if(list.length<2)continue;
    if(root&&!inv.has(root))inv.set(root,root.matrixWorld.clone().invert());
    let nv=0,ni=0;for(const o of list){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
    const uvs=!!list[0].material.map,P3=new Float32Array(nv*3),N3=new Float32Array(nv*3),C3=new Float32Array(nv*3),U2=uvs?new Float32Array(nv*2):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);
    let v=0,i=0;
    for(const o of list){const g=o.geometry,a=g.attributes,p=a.position,n=a.normal,col=o.material.color,vc=o.material.vertexColors&&a.color;
      if(root)_m.multiplyMatrices(inv.get(root),o.matrixWorld);else _m.copy(o.matrixWorld);_n.getNormalMatrix(_m);
      for(let k=0;k<p.count;k++){const t=(v+k)*3;
        _v.fromBufferAttribute(p,k).applyMatrix4(_m);P3[t]=_v.x;P3[t+1]=_v.y;P3[t+2]=_v.z;
        _v.fromBufferAttribute(n,k).applyMatrix3(_n).normalize();N3[t]=_v.x;N3[t+1]=_v.y;N3[t+2]=_v.z;
        C3[t]=col.r*(vc?vc.getX(k):1);C3[t+1]=col.g*(vc?vc.getY(k):1);C3[t+2]=col.b*(vc?vc.getZ(k):1);
        if(uvs){U2[(v+k)*2]=a.uv.getX(k);U2[(v+k)*2+1]=a.uv.getY(k)}}
      const cnt=g.index?g.index.count:p.count,flip=_m.determinant()<0;/* peça espelhada: inverte a ordem dos vértices para não virar do avesso */
      for(let k=0;k<cnt;k++){const s=flip?k-k%3+2-k%3:k;I[i+k]=v+(g.index?g.index.getX(s):s)}
      v+=p.count;i+=cnt}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P3,3));G.setAttribute('normal',new THREE.BufferAttribute(N3,3));G.setAttribute('color',new THREE.BufferAttribute(C3,3));
    if(uvs)G.setAttribute('uv',new THREE.BufferAttribute(U2,2));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
    const M=new THREE.Mesh(G,mergedMat(list[0].material,mk));M.castShadow=list[0].castShadow;M.receiveShadow=list[0].receiveShadow;M.userData.merged=list.length;M.matrixAutoUpdate=false;
    for(const o of list){let q=o.parent;q.remove(o);
      while(q&&q!==scene&&!root&&q.type==='Group'&&!q.children.length){const up=q.parent;up.remove(q);q=up}}
    (root||scene).add(M)}
}
