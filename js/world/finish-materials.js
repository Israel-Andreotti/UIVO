/* ---------- LOOP ---------- */
/* shadows: everything blocks the flashlight except what the player holds and glowing bits */
/* materiais com textura viram Phong: luz calculada por pixel (a lanterna fica redonda nas paredes grandes) e relevo vindo da própria textura */
{const BUMP=new Set([TEX.planks,TEX.bark,TEX.stone,TEX.plaster,TEX.ground,TEX.asphalt,TEX.hay,TEX.cloth]),cache=new Map();
 const conv=m=>{if(!m||!m.isMeshLambertMaterial||!m.map||!BUMP.has(m.map))return m;if(cache.has(m))return cache.get(m);
   const n=new THREE.MeshPhongMaterial({color:m.color,map:m.map,bumpMap:m.map,bumpScale:m.map===TEX.ground?.012:.028,shininess:m.map===TEX.asphalt?12:5,specular:0x141414,
     vertexColors:m.vertexColors,side:m.side,emissive:m.emissive,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest});cache.set(m,n);return n};
 scene.traverse(c=>{if(c.isMesh&&c.material)c.material=Array.isArray(c.material)?c.material.map(conv):conv(c.material)});
 for(const k in MAT)MAT[k]=conv(MAT[k]);}
{const skip=new Set();for(const o of[fpGun,fpCan,fpBottle])o.traverse(c=>skip.add(c));
 /* noShadowTree vale para tudo que está dentro do grupo */
 scene.traverse(o=>{if(o.userData.noShadowTree)o.traverse(c=>{c.userData.noShadow=1})});
 scene.traverse(c=>{if(!c.isMesh||skip.has(c))return;if(c.userData.noShadow){c.castShadow=false;c.receiveShadow=false;return}const m=c.material;if(m&&(m.isMeshBasicMaterial||m.isSpriteMaterial||m.transparent))return;c.receiveShadow=true;
   if(c.isInstancedMesh){c.castShadow=!c.userData.noCast;return}if(!c.geometry.boundingSphere)c.geometry.computeBoundingSphere();const sc=c.getWorldScale(new THREE.Vector3());c.castShadow=!c.userData.noCast&&c.geometry.boundingSphere.radius*Math.max(sc.x,sc.y,sc.z)>.3});
 W.root.traverse(c=>{if(c.isMesh)c.castShadow=true});}
