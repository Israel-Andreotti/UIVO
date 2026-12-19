/* ETAPAS EXTRAS: bateria do carro, chave do cadeado, machado e a árvore caída na estrada */

function makeKey(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0xb89a50,emissive:0x221a08});const r=new THREE.Mesh(new THREE.TorusGeometry(.03,.009,6,12),m);r.rotation.x=Math.PI/2;r.position.y=.01;g.add(r);
  const s2=new THREE.Mesh(new THREE.BoxGeometry(.08,.012,.012),m);s2.position.set(.065,.01,0);g.add(s2);const t=new THREE.Mesh(new THREE.BoxGeometry(.015,.012,.025),m);t.position.set(.095,.01,.012);g.add(t);return g}
function makeAxe(){const g=new THREE.Group(),h=new THREE.Mesh(new THREE.BoxGeometry(.7,.035,.035),new THREE.MeshLambertMaterial({color:0x6a4a2a}));h.position.y=.03;g.add(h);
  const b=new THREE.Mesh(new THREE.BoxGeometry(.06,.03,.16),new THREE.MeshLambertMaterial({color:0x6a6e72}));b.position.set(.32,.03,.05);g.add(b);return g}
/* bateria do carro: sorteada entre alguns lugares, é pesada e vai na mão como o galão */
{const g=makeCarBat();scene.add(g);pickups.push({g,type:'carbat',x:0,z:0,fy:0})}
/* chave: entra no sorteio dos móveis */
{const c0=CONTS.find(c=>!c.item);const ig=makeKey();const p={g:ig,type:'key',x:0,z:0,fy:0,hy:0,cont:c0};pickups.push(p);if(c0){(c0.carry||c0.g).add(ig);c0.item=p}}
/* armário com cadeado no anexo do caçador: o machado está lá dentro */
const LOCKER=(()=>{const w=HUNT.wings&&HUNT.wings[0];let c=null;
  if(w){const B={...HUNT,x:w.x,z:w.z,w:w.w,d:w.d,lx:w.x-w.w/2,rx:w.x+w.w/2,fz:w.z-w.d/2,bz:w.z+w.d/2};for(const sd of['zmin','zmax','xmin','xmax']){c=contAt('locker',B,sd,.5,null,{label:'o armário com cadeado',_fb:1});if(c)break}}
  if(!c)c=contAt('locker',HUNT,'zmax',.3,null,{label:'o armário com cadeado'});
  c.locked=true;const pad=new THREE.Mesh(new THREE.BoxGeometry(.06,.07,.03),new THREE.MeshLambertMaterial({color:0x8a8a8a}));pad.position.set(-.04,.95,.27);c.g.add(pad);c.pad=pad;
  const ax=makeAxe();c.g.add(ax);ax.position.set(0,.95,0);ax.rotation.set(0,0,Math.PI/2.2);c.g.updateMatrixWorld(true);const wp=new THREE.Vector3();ax.getWorldPosition(wp);
  const p={g:ax,type:'axe',x:wp.x,z:wp.z,fy:c.base,hy:wp.y-c.base,cont:c,fixed:1};pickups.push(p);c.item=p;return c})();
/* árvore caída atravessada na estrada, a leste do carro (o caminho da fuga) */
const TREEX={x:24*WS,z:ROADZ,cleared:false};
{const g=new THREE.Group(),y=groundY((TREEX.x),ROADZ);g.position.set((TREEX.x),y,ROADZ);g.rotation.y=.25;scene.add(g);TREEX.g=g;
 const tr=new THREE.Mesh(new THREE.CylinderGeometry(.38,.5,11,10),logM);tr.rotation.x=Math.PI/2;tr.position.y=.45;g.add(tr);
 for(let i=0;i<9;i++){const br=new THREE.Mesh(new THREE.CylinderGeometry(.05,.1,rand(1.2,2.4),6),logM);br.position.set(rand(-.3,.3),.6+rand(0,.5),rand(-4.5,4.5));br.rotation.set(rand(-1,1),rand(0,3),rand(-1.2,1.2));g.add(br)}
 const nd=new THREE.MeshLambertMaterial({color:0x11221a,map:TEX.needles});for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(rand(1,1.6),rand(2,3),7),nd);c.position.set(rand(-.6,.6),.9,4.2+rand(-.6,1.6));c.rotation.set(Math.PI/2+rand(-.4,.4),0,rand(-.5,.5));g.add(c)}
 const stump=new THREE.Mesh(new THREE.CylinderGeometry(.5,.6,.7,10),logM);stump.position.set((TREEX.x+0.6),y+.35,ROADZ-6.4);scene.add(stump);
 TREEX.solids=[];for(let k=-5;k<=5;k+=.8){const x=(TREEX.x)+Math.sin(.25)*k,z=ROADZ+Math.cos(.25)*k;const o={x,z,hx:.45,hz:.45,top:y+.85};SOLIDS.push(o);TREEX.solids.push(o)}}
