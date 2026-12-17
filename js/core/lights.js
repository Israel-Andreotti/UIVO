/* flashlight */
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const flash=new THREE.SpotLight(0xf2f6ff,2.6,34,0.42,0.55,1.1);
flash.castShadow=true;flash.shadow.mapSize.set(1024,1024);flash.shadow.camera.near=.15;flash.shadow.camera.far=34;flash.shadow.bias=-.0008;flash.shadow.normalBias=.05;
flash.position.set(0.06,-0.05,0.05);camera.add(flash);
const fT=new THREE.Object3D();fT.position.set(0,-0.1,-5);camera.add(fT);flash.target=fT;
const glow={intensity:0};
const nightL=new THREE.PointLight(0x9aaad0,.75,8,1.3);nightL.position.set(0,.3,.2);camera.add(nightL);
const LAMPS=[];
const SHPOOL=[0,1].map(()=>{const l=new THREE.SpotLight(0xffffff,0,8,1.35,.9,1.6);l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.camera.near=.1;l.shadow.camera.far=10;l.shadow.bias=-.0008;l.shadow.normalBias=.03;scene.add(l);scene.add(l.target);return l});
const muzzle=new THREE.PointLight(0xffc070,0,25);muzzle.position.set(0.2,-0.2,-0.6);camera.add(muzzle);
