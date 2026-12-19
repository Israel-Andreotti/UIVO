const inB=(x,z)=>{for(let i=0;i<BUILDS.length;i++){const b=BUILDS[i];if(Math.abs(x-b.x)<b.w/2&&Math.abs(z-b.z)<b.d/2)return i;if(b.wings)for(const w of b.wings)if(Math.abs(x-w.x)<w.w/2&&Math.abs(z-w.z)<w.d/2)return i}return -1};
const PLATS=[],CLEAR=[],CEILS=[];
const PATHPTS=[];
const nearPath=(x,z,r)=>{for(const p of PATHPTS)if(Math.abs(p.x-x)<r&&Math.abs(p.z-z)<r&&Math.hypot(p.x-x,p.z-z)<r)return true;return false};
const nearBuild=(x,z,m)=>BUILDS.some(b=>[b,...(b.wings||[])].some(r=>Math.abs(x-r.x)<r.w/2+m&&Math.abs(z-r.z)<r.d/2+m))||CLEAR.some(c=>Math.abs(x-c.x)<c.hw+m&&Math.abs(z-c.z)<c.hd+m)||nearPath(x,z,1.1+m*.35);
/* área livre na frente de cada porta externa (escadinha + caminho): sem pedra, árvore, tronco ou toco */
const doorZone=(x,z,m)=>DOORS.some(d=>d.ext&&d.nx!==undefined&&Math.hypot(x-(d.x+d.nx*2.4),z-(d.z+d.nz*2.4))<2.6+(m||0));
const groundAt=(x,z)=>{const i=inB(x,z);return i>=0?BUILDS[i].base:groundY(x,z)};
function floorAt(x,z,feet){let g=groundAt(x,z);
  for(const p of PLATS){if(x<p.x0||x>p.x1||z<p.z0||z>p.z1)continue;let y=p.y;
    if(p.ramp){const c=p.ramp==='x'?x:z;y=lerp(p.ya,p.yb,clamp((c-p.a)/(p.b-p.a),0,1))}
    if(y<=feet+.55&&y>g)g=y}
  return g}
const inCab=(x,z)=>inB(x,z)>=0;
const mark=()=>({c:scene.children.length,s:SOLIDS.length,cl:CLOSETS.length,h:HAY.length,o:OCC.length,w:WINS.length,d:DOORS.length,g:NAVGAPS.length});
function relocate(m,B,nx,nz,flip){
  const ox=B.x,oz=B.z,dx=nx-ox,dz=nz-oz,nb=baseAt(nx,nz,B.w,B.d),dy=nb-B.base;
  const F=(x,z)=>flip?[2*ox-x,2*oz-z]:[x,z],qf=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI);
  const mv=o=>{const[x,z]=F(o.x,o.z);o.x=x+dx;o.z=z+dz};
  for(let i=m.c;i<scene.children.length;i++){const o=scene.children[i],[x,z]=F(o.position.x,o.position.z);
    o.position.set(x+dx,o.position.y+dy,z+dz);if(flip)o.quaternion.premultiply(qf)}
  const done=new Set(),sh=o=>{if(done.has(o))return;done.add(o);mv(o);if(o.rt!==undefined)o.rt+=dy};
  for(let i=m.s;i<SOLIDS.length;i++)sh(SOLIDS[i]);
  for(let i=m.o;i<OCC.length;i++)sh(OCC[i]);
  for(let i=m.w;i<WINS.length;i++){mv(WINS[i]);if(WINS[i].wy!==undefined)WINS[i].wy+=dy;sh(WINS[i].occ);if(flip){WINS[i].nx=-WINS[i].nx;WINS[i].nz=-WINS[i].nz}}
  for(let i=m.g;i<NAVGAPS.length;i++)mv(NAVGAPS[i]);
  for(let i=m.d;i<DOORS.length;i++){mv(DOORS[i]);if(flip){DOORS[i].nx=-DOORS[i].nx;DOORS[i].nz=-DOORS[i].nz}sh(DOORS[i].box);for(const o of DOORS[i].obox)sh(o)}
  for(let i=m.cl;i<CLOSETS.length;i++){const c=CLOSETS[i];mv(c);c.base+=dy;if(flip){c.dir=-c.dir;c.yaw=c.dir<0?0:Math.PI}}
  for(let i=m.h;i<HAY.length;i++)mv(HAY[i]);
  if(flip){const lx=B.lx;B.lx=2*ox-B.rx;B.rx=2*ox-lx;B.fz=2*oz-B.fz;B.bz=2*oz-B.bz;B.out=-B.out;
    B.door.x=2*ox-B.door.x;B.door.zIn=2*oz-B.door.zIn;B.door.zOut=2*oz-B.door.zOut}
  for(const w of(B.wings||[])){const[x,z]=F(w.x,w.z);w.x=x+dx;w.z=z+dz}
  B.x=nx;B.z=nz;B.fz+=dz;B.bz+=dz;B.lx+=dx;B.rx+=dx;B.base=nb;B.door.x+=dx;B.door.zIn+=dz;B.door.zOut+=dz;
}
