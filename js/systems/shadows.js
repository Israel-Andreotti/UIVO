/* SOMBRAS SOB DEMANDA: o farol do carro e as lâmpadas ficam parados, então o mapa de sombra deles só é refeito
   quando a luz muda, quando algo do cenário se mexe ou enquanto o lobisomem passa pelo facho. A lanterna continua a cada quadro. */
const STILLSH=[carLamp,STREETLAMP,...SHPOOL].map(l=>{l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;return{l,key:'',wolf:false}});
let sceneK=0,flashOn=true;const _ws=new THREE.Sphere(new THREE.Vector3(),2.6);
/* impressão digital do que se mexe no cenário (portas, janelas, móveis, caixas, capô, árvore, itens): mudou o número, algo se mexeu */
function sceneKey(){
  let h=scene.children.length;const a=v=>{h=(h*31+Math.round(v*500))%1000000007};
  for(const d of DOORS)a(d.ang);for(const w of WINS)a(w.ang);for(const c of CONTS)a(c.t||0);for(const c of CLOSETS)a(c.openT+(c.rattle||0));
  for(const b of BOXES){a(b.g.position.x);a(b.g.position.z);a(b.g.rotation.y);a(b.tilt)}
  for(const p of pickups)a(p.g.visible?p.x+p.z*3+1:0);
  a(HOOD.t);a(TREEX.g.position.x);a(TREEX.g.rotation.y);a(WALLGUN.visible?1:0);
  return h}
/* força o refazer de todas (ex.: quando os móveis terminam de carregar) */
function shadowsReset(){for(const s of STILLSH)s.key=''}
/* marca quem precisa refazer a sombra neste quadro e devolve os fachos dessas luzes, para o corte por distância não tirar ninguém deles */
function shadowsUpdate(k){
  const changed=k!==sceneK,out=[];sceneK=k;
  const wolfNear=W.root.visible&&W.root.position.distanceTo(camera.position)<fogR()+6;_ws.center.copy(W.root.position);_ws.center.y+=1.2;
  for(const s of STILLSH){const l=s.l,on=l.intensity>0,p=l===carLamp?CAR.position:l.position,r=CAR.rotation;
    const key=[on,p.x,p.y,p.z,l.distance,l===carLamp?r.x+','+r.y+','+r.z:''].join();
    const wolf=on&&wolfNear&&s.key!==''&&l.shadow.getFrustum().intersectsSphere(_ws);
    const need=key!==s.key||(on&&changed)||wolf||s.wolf;s.key=key;s.wolf=wolf;
    if(need){l.updateWorldMatrix(true,false);l.target.updateWorldMatrix(true,false);l.shadow.updateMatrices(l);l.shadow.needsUpdate=true;out.push(l.shadow.getFrustum())}}
  /* lanterna apagada tem alcance .2: uma última atualização encolhe o facho e ela para de gastar */
  const f=flash.distance>.2;flash.shadow.autoUpdate=f;if(f!==flashOn)flash.shadow.needsUpdate=true;flashOn=f;
  return out}
