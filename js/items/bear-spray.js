/* spray de urso: jato curto em cone; se pegar o lobisomem de perto, ele foge e fica um tempo sem voltar */
const SPRAYP=[],sprayTex=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);
  g.addColorStop(0,'rgba(255,140,60,.9)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
function useSpray(){if(state!=='play'||!P.spray||P.closet)return;if(P.sprayCd>time)return;P.sprayCd=time+.9;P.spray--;
  burst('highpass',2600,.45,.8,0);burst('bandpass',900,.2,.6,0);
  const fx=-Math.sin(P.yaw)*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch),ox=P.x+fx*.4,oy=P.y+P.h-.15,oz=P.z+fz*.4;
  for(let i=0;i<34;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:sprayTex,transparent:true,depthWrite:false,opacity:.7}));sp.position.set(ox,oy,oz);sp.scale.setScalar(.15);
    const v=7+rand(-1.5,1.5);sp.userData={vx:fx*v+rand(-.9,.9),vy:fy*v+rand(-.5,.7),vz:fz*v+rand(-.9,.9),t:0,life:rand(.7,1.1)};scene.add(sp);SPRAYP.push(sp)}
  const dx=Wo.x-P.x,dz=Wo.z-P.z,dd=Math.hypot(dx,dz),ang=Math.acos(clamp((dx*-Math.sin(P.yaw)+dz*-Math.cos(P.yaw))/(dd||1),-1,1));
  if(Wo.state!=='dead'&&!NOWOLF&&dd<5&&ang<.6&&Math.abs((Wo.y||0)-P.y)<1.6&&los(P.x,P.z,Wo.x,Wo.z)){
    Wo.state='flee';Wo.flee=6;Wo.grace=8;Wo.climb=false;Wo.path=null;Wo.leaveT=20;Wo.bored=0;roar(.8,WP(4,1));whoosh();say('Ele fugiu!',1.6);think('spray2','Funcionou! Mas ele vai voltar...',3)}
  else if(dd<9)think('spray3','Errei o jato... ele precisa estar bem perto e na minha frente.',3);
  if(!P.spray)P.sel=P.gun?'gun':'rock';setObj()}
