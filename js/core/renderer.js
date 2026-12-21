/* ---------- RENDER ---------- */
/* SOMBRA POR LUZ NO LAMBERT: no three r128 o MeshLambertMaterial calcula a luz por vértice e multiplica a soma de TODAS as luzes
   pela sombra de todas (getShadowMask). Um móvel na sombra de uma lâmpada ficava preto mesmo com a lanterna em cima dele.
   Aqui o Lambert passa a usar o cálculo do Phong (por pixel, cada luz com a sua própria sombra), sem o brilho especular.
   O three faz o mesmo a partir da r144: ao atualizar a biblioteca, este bloco pode sair. Precisa rodar antes do primeiro desenho. */
if(+THREE.REVISION<144){const L=THREE.ShaderLib,ph=L.phong,inc='#include <lights_phong_pars_fragment>',
  pars=THREE.ShaderChunk.lights_phong_pars_fragment.replace(/^.*reflectedLight\.directSpecular \+=.*$/m,'');
  L.lambert.uniforms=THREE.UniformsUtils.clone(ph.uniforms);L.lambert.uniforms.specular.value.setHex(0);
  L.lambert.vertexShader=ph.vertexShader;L.lambert.fragmentShader=ph.fragmentShader.replace(inc,()=>pars)}
const renderer=new THREE.WebGLRenderer({antialias:!isTouch,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,isTouch?1.25:1.5));
renderer.setSize(innerWidth,innerHeight);
document.body.prepend(renderer.domElement);
const scene=new THREE.Scene();
const SKY=0x04060b;
scene.background=new THREE.Color(SKY);
scene.fog=new THREE.FogExp2(SKY,0.052);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,0.05,300);
camera.rotation.order='YXZ';
scene.add(camera);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});

const HEMI=new THREE.HemisphereLight(0x2a3a5a,0x0a0806,0.42);scene.add(HEMI);
const moonL=new THREE.DirectionalLight(0x7080b0,0.22);moonL.position.set(-40,60,-30);scene.add(moonL);
const moon=new THREE.Mesh(new THREE.SphereGeometry(6,16,12),new THREE.MeshBasicMaterial({color:0xd8dcff,fog:false}));
moon.position.set(-110,90,-160);scene.add(moon);
const halo=new THREE.Mesh(new THREE.SphereGeometry(10,16,12),new THREE.MeshBasicMaterial({color:0x8090c0,transparent:true,opacity:.12,fog:false}));
halo.position.copy(moon.position);scene.add(halo);
