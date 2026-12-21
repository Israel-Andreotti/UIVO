/* AJUSTE DAS SOMBRAS: o bias é medido na profundidade não linear do mapa, então o desvio em metros cresce com a distância:
   desvio = |bias| x d² / near. Near muito pequeno com bias alto descola a sombra do objeto (a 10 m chegava a meio metro).
   Por isso: near o maior possível, bias pequeno e normalBias (em metros) perto do tamanho de um texel.
   O far não é ajustado aqui: em SpotLight o three usa light.distance no lugar dele. */
/* flashlight */
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const flash=new THREE.SpotLight(0xf2ecdc,2.6,34,0.48,0.9,1.1);/* borda bem suave: sem disco branco duro */
flash.castShadow=true;flash.shadow.mapSize.set(1024,1024);flash.shadow.camera.near=.2;flash.shadow.bias=-.0002;flash.shadow.normalBias=.02;
flash.position.set(0.06,-0.05,0.05);camera.add(flash);
const fT=new THREE.Object3D();fT.position.set(0,-0.1,-5);camera.add(fT);flash.target=fT;
const glow={intensity:0};
/* luz de preenchimento da noite: fica um pouco atrás e acima da cabeça, para não acender um círculo nas coisas coladas no rosto */
const nightL=new THREE.PointLight(0x9aaad0,.6,12,1.2);nightL.position.set(0,1.4,2.6);camera.add(nightL);
const LAMPS=[];
const SHPOOL=[0,1].map(()=>{const l=new THREE.SpotLight(0xffffff,0,8,1.35,.9,1.6);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.near=.1;l.shadow.bias=-.0003;l.shadow.normalBias=.03;scene.add(l);scene.add(l.target);return l});
const muzzle=new THREE.PointLight(0xffc070,0,25);muzzle.position.set(0.2,-0.2,-0.6);camera.add(muzzle);
