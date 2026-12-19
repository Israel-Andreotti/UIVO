/* névoa rasteira */
const MIST=[];{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(150,160,175,.55)');g.addColorStop(1,'rgba(150,160,175,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  const mm=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.09,fog:true});
  for(let i=0;i<Math.round(46*WS*WS*.5);i++){const sp=new THREE.Sprite(mm);const a=rand(0,6.28),r=rand(4,44)*WS,x0=Math.cos(a)*r,z0=Math.sin(a)*r;sp.scale.set(rand(7,12),rand(1.6,2.6),1);
    sp.position.set(x0,groundY(x0,z0)+.7,z0);sp.userData={vx:rand(-.25,.25),vz:rand(-.18,.18)};scene.add(sp);MIST.push(sp)}}
