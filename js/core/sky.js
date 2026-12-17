/* céu estrelado: três camadas de pontos numa cúpula longe, uma delas cintilando; acompanha a câmera */
const STARS=new THREE.Group();scene.add(STARS);
{const mkTex=()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);
   g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)},tex=mkTex();
 for(const[n,sz,op]of[[1400,1.5*devicePixelRatio,.7],[380,2.3*devicePixelRatio,.9],[70,3.4*devicePixelRatio,1]]){const pos=new Float32Array(n*3),col=new Float32Array(n*3);
  for(let i=0;i<n;i++){let y;do{y=Math.random()}while(y<.06||Math.random()>.35+y);const a=Math.random()*6.283,r=Math.sqrt(1-y*y),R=240;
    pos.set([Math.cos(a)*r*R,y*R,Math.sin(a)*r*R],i*3);const t=Math.random(),w=.8+Math.random()*.2;col.set(t<.15?[w,w*.85,w*.7]:t<.35?[w*.8,w*.88,w]:[w,w,w],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const m=new THREE.PointsMaterial({size:sz,sizeAttenuation:false,map:tex,vertexColors:true,transparent:true,opacity:op,depthWrite:false,fog:false,blending:THREE.AdditiveBlending});
  const pts=new THREE.Points(g,m);pts.renderOrder=-1;pts.frustumCulled=false;STARS.add(pts)}
 /* faixa leitosa fraca atravessando o céu */
 {const n=1800,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*6.283,off=(Math.random()+Math.random()+Math.random()-1.5)*.18;
   const v=new THREE.Vector3(Math.cos(u),Math.sin(u)*.9+.15,off).normalize();if(v.y<.05)v.y=Math.abs(v.y)+.05;v.normalize().multiplyScalar(238);pos.set([v.x,v.y,v.z],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.9,sizeAttenuation:false,map:tex,color:0xb8c0e0,transparent:true,opacity:.28,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));pts.rotation.set(.5,.3,.2);pts.frustumCulled=false;STARS.add(pts)}}
