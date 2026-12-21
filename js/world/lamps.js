for(const l of LAMPS)l.userData.base=l.intensity;
const _wp=new THREE.Vector3();
function updateLamps(){
  /* o poste de sódio da estrada falha de vez em quando: pisca rápido e volta */
  {const L=STREETLAMP,u=L.userData;u.fT=(u.fT||rand(6,14))-1/60;if(u.fT<=0){u.fl=rand(.25,.7);u.fT=rand(8,20)}
   if(u.fl>0){u.fl-=1/60;L.intensity=u.base*(Math.random()<.45?.15:1)}else L.intensity=u.base}
  /* lâmpadas sem sombra vazam pelas paredes: as do mesmo lugar que o jogador têm prioridade nas sombras,
     e as que sobram só acendem se estiverem no mesmo prédio (ou ambos lá fora) */
  const cp=camera.position,ls=LAMPS.map(l=>{l.getWorldPosition(_wp);if(l.userData.bi===undefined)l.userData.bi=inB(_wp.x,_wp.z);
    const d=_wp.distanceTo(cp),same=l.userData.bi===P.bi;return{l,p:_wp.clone(),d,same,k:d+(same?0:8)}}).sort((a,b)=>a.k-b.k);
  let pi=0;ls.forEach(o=>{const pool=o.same?SHPOOL[pi]:null;if(pool&&o.d<22){pi++;pool.position.copy(o.p);pool.target.position.set(o.p.x,o.p.y-4,o.p.z);pool.color.copy(o.l.color);pool.distance=o.l.distance+1.5;pool.decay=o.l.decay;pool.intensity=o.l.userData.base*2.4;o.l.intensity=0}
    else o.l.intensity=o.same?o.l.userData.base:0});
  for(let i=pi;i<SHPOOL.length;i++){SHPOOL[i].intensity=0;SHPOOL[i].distance=.2}
  for(let i=0;i<SHPOOL.length;i++)if(!ls[i]||ls[i].d>=22)SHPOOL[i].intensity=0;
}
