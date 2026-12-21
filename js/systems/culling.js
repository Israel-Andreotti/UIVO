/* CORTE POR DISTÂNCIA: não desenha o que a neblina já esconde.
   Usa layers em vez de .visible porque .visible pertence à lógica do jogo (itens pegos, lobo, arma...).
   Só mexe em malhas: desligar uma luz mudaria o número de luzes e recompilaria todos os shaders. */
const CULL={list:[],x:1e9,y:0,z:0,wait:0,force:true},_cs=new THREE.Sphere();
/* raio em que a neblina (exp2) já cobre 99,6%: 45 m à noite, ~58 m ao amanhecer, quando ela abre */
const fogR=()=>2.34/scene.fog.density;
const cullable=c=>c.isMesh&&(!c.isInstancedMesh||c.userData.far)&&![].concat(c.material).some(m=>m.fog===false);
const drawn=(m,on)=>on?m.layers.enable(0):m.layers.disable(0);
/* refazer sempre que entrar cenário novo (ex.: os móveis, que carregam depois) */
function cullBuild(){
  for(const e of CULL.list)for(const m of e.meshes)drawn(m,true);
  CULL.list=[];CULL.force=true;scene.updateMatrixWorld(true);
  /* conjuntos que se movem inteiros: a distância é medida pelo grupo, com esta folga em metros */
  const roots=new Map([[CAR,5],[W.root,4],[TREEX.g,8],...CONTS.map(c=>[c.g,2]),...BOXES.map(b=>[b.g,2])]);
  const skip=new Set([camera,STARS,...MIST,...pickups.map(p=>p.g)]);
  const walk=(o,grp)=>{
    if(skip.has(o))return;
    if(roots.has(o)){grp={g:o,r:roots.get(o),meshes:[],on:true};CULL.list.push(grp)}
    if(cullable(o)){
      if(grp)grp.meshes.push(o);
      else{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const b=o.geometry.boundingSphere,c=b.center.clone().applyMatrix4(o.matrixWorld);
        CULL.list.push({x:c.x,y:c.y,z:c.z,r:b.radius*o.matrixWorld.getMaxScaleOnAxis()+2,far:o.userData.far,meshes:[o],on:true})}}
    for(const c of o.children)walk(c,grp)};
  walk(scene,null);
}
/* lightFrustums: luzes que vão refazer a sombra neste quadro; o que está no facho delas precisa estar ligado para projetar sombra */
function cullUpdate(lightFrustums){
  const c=camera.position,moved=Math.hypot(c.x-CULL.x,c.y-CULL.y,c.z-CULL.z)>1;
  if(!moved&&!CULL.force&&!lightFrustums.length&&++CULL.wait<10)return;
  CULL.x=c.x;CULL.y=c.y;CULL.z=c.z;CULL.wait=0;CULL.force=lightFrustums.length>0;
  const R=fogR(),inside=(x,y,z,r,far)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z,q=(far?Math.min(far,R):R)+r;if(dx*dx+dy*dy+dz*dz<q*q)return true;
    if(!lightFrustums.length)return false;_cs.center.set(x,y,z);_cs.radius=r;return lightFrustums.some(f=>f.intersectsSphere(_cs))};
  for(const e of CULL.list){const p=e.g?e.g.position:e,on=inside(p.x,p.y,p.z,e.r,e.far);if(on!==e.on){e.on=on;for(const m of e.meshes)drawn(m,on)}}
  /* itens trocam de móvel, caem no chão e são criados durante o jogo: conferidos um a um */
  for(const p of pickups){const on=inside(p.x,p.fy||0,p.z,2);p.g.traverse(m=>{if(m.isMesh)drawn(m,on)})}
}
