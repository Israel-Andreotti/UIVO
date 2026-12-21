const ROCKS=[];
function throwRock(){if(state!=='play'||!P.rocks||P.closet)return;P.rocks--;setObj();
  const fx=-Math.sin(P.yaw)*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch);
  const m=new THREE.Mesh(pebG,pebM);m.scale.setScalar(1.4);const x=P.x+fx*.5,y=P.y+P.h-.1,z=P.z+fz*.5;m.position.set(x,y,z);scene.add(m);
  ROCKS.push({m,x,y,z,vx:fx*14,vy:fy*14+3.5,vz:fz*14,t:0,done:false})}
function rockLand(x,z,wall){const pn={x,y:.5,z,ref:4,roll:1};thud(wall?190:140,.7,pn,.07);burst('highpass',wall?1900:950,.6,.12,pn);setTimeout(()=>burst('highpass',1300,.3,.08,pn),110);
  if(Wo.state!=='chase'&&Wo.state!=='flee'&&Wo.state!=='dead'&&Math.hypot(Wo.x-x,Wo.z-z)<32){Wo.state='investigate';Wo.target={x,z};Wo.search=0;Wo.circle=null;Wo.path=null;think('lure','Funcionou... ele foi atrás do barulho.',2.6)}}
/* janela aberta: a pedra passa pelo vão (1,1 m de largura, entre 1 m e 2 m de altura do piso) */
function throughWindow(x,y,z){for(const w of WINS){if(!w.open||w.wy===undefined)continue;const az=w.nz!==0,along=az?x-w.x:z-w.z,acr=az?z-w.z:x-w.x;
  if(Math.abs(along)<.5&&Math.abs(acr)<.4&&Math.abs(y-w.wy)<.44)return true}return false}
function updateRocks(dt){
  for(const r of ROCKS){if(r.done){r.t+=dt;continue}
    for(let i=0;i<4&&!r.done;i++){const h=dt/4;r.vy-=15*h;const nx=r.x+r.vx*h,nz=r.z+r.vz*h,ny=r.y+r.vy*h;let hit=false;
      if(!r.hit){for(const w of SOLIDS)if(Math.abs(nx-w.x)<w.hx&&Math.abs(nz-w.z)<w.hz&&ny<(w.top!==undefined?w.top:w.rt!==undefined?w.rt:groundAt(nx,nz)+3.3)&&!(w.bot!==undefined&&ny<w.bot)&&!throughWindow(nx,ny,nz)){hit=true;break}
        if(!hit)for(const t of near(nx,nz))if(Math.hypot(t.x-nx,t.z-nz)<t.r+.05){hit=true;break}}
      if(Math.hypot(nx,nz)>MAPR+8){r.done=true;break}
      /* bateu em parede/árvore: quica pra trás e cai até o chão em vez de ficar parada no ar */
      if(hit){r.hit=true;r.vx*=-.18;r.vz*=-.18;r.vy=Math.min(r.vy,0);rockLand(r.x,r.z,true);continue}
      r.x=nx;r.z=nz;r.y=ny;const fl=floorAt(r.x,r.z,r.y+.3);if(r.y<=fl){r.y=fl+.06;r.done=true;if(!r.hit)rockLand(r.x,r.z,false)}}
    r.m.position.set(r.x,r.y,r.z);r.m.rotation.x+=dt*12}
  for(let i=ROCKS.length-1;i>=0;i--)if(ROCKS[i].done&&ROCKS[i].t>8){scene.remove(ROCKS[i].m);ROCKS.splice(i,1)}}
function scratch(pn){for(let i=0;i<3;i++)setTimeout(()=>burst('bandpass',rand(2400,3800),.5,.16,pn,5),i*95)}
