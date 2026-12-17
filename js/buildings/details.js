/* volume nas construções: alicerce de pedra, esteios nos cantos, frechal, molduras de janela, degrau e chaminé */
const CHIMM=new THREE.MeshLambertMaterial({color:0x5a4238,map:TEX.stone});
/* decoração dos anexos: depósito do caçador, sacristia da capela e oficina do galpão */
function decorWing(B,i,kind){const w=B.wings[i],b=B.base,x0=w.x-w.w/2,x1=w.x+w.w/2,z0=w.z-w.d/2,z1=w.z+w.d/2;
  const M=(c,map)=>new THREE.MeshLambertMaterial({color:c,map:map||null}),bx=(W,H,D,m,x,y,z,ry)=>{const o=new THREE.Mesh(uvBox(new THREE.BoxGeometry(W,H,D),W,H,D,1.4),m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;scene.add(o);return o};
  const cy=(r,h,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),m);o.position.set(x,y,z);scene.add(o);return o};
  let OC,IC,OW;/* cantos do lado de fora, cantos perto do vão e o ponto da parede de fora */
  if(w.side==='b'){OC=[[x0+.5,z1-.45],[x1-.5,z1-.45]];IC=[[x0+.5,z0+.6],[x1-.5,z0+.6]];OW={x:w.x+w.w/4,z:z1-.13,ry:Math.PI,ax:'x'}}
  else if(w.side==='l'){OC=[[x0+.45,z0+.5],[x0+.45,z1-.5]];IC=[[x1-.6,z0+.5],[x1-.6,z1-.5]];OW={x:x0+.13,z:w.z+w.d/4,ry:Math.PI/2,ax:'z'}}
  else{OC=[[x1-.45,z0+.5],[x1-.45,z1-.5]];IC=[[x0+.6,z0+.5],[x0+.6,z1-.5]];OW={x:x1-.13,z:w.z+w.d/4,ry:-Math.PI/2,ax:'z'}}
  const wood=M(0x4a3222,TEX.planks),dark=M(0x2a1d14,TEX.planks),metal=M(0x4a4e52),cloth=M(0x3a3630,TEX.cloth);
  const shelf=(x,z,items)=>{for(const sx of[-1,1])bx(.05,1.8,.4,dark,x+sx*.45,b+.9,z);for(const y of[.35,.85,1.35,1.78])bx(.95,.04,.4,wood,x,b+y,z);
    for(const y of[.35,.85,1.35])for(let k=0;k<3;k++)if(Math.random()<.8){const t=items[(Math.random()*items.length)|0];t(x-.3+k*.3+rand(-.05,.05),b+y+.02,z+rand(-.08,.08))}solid(x,z,1,.45,false)};
  const jar=(x,y,z)=>{const j=cy(.06,.16,M(0x6a7a5a),x,y+.08,z);j.material.transparent=true;j.material.opacity=.75;cy(.065,.03,metal,x,y+.17,z)};
  const tin=(x,y,z)=>{cy(.07,.14,M([0x8a2a1a,0x2a4a6a,0x6a6a2a][(Math.random()*3)|0]),x,y+.07,z)};
  const book=(x,y,z)=>{for(let k=0;k<3;k++)bx(.05,.2+rand(0,.05),.15,M([0x5a1a14,0x1a2a4a,0x2a3a1a][k]),x-.06+k*.06,y+.11,z)};
  if(kind==='storage'){const[a,c]=OC;shelf(a[0],a[1],[jar,jar,tin]);
    for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(.28,8,6),M(0x7a6a4a,TEX.cloth));s.scale.set(1,.75,.8);s.position.set(c[0]+rand(-.25,.25),b+.22+(k>2?.35:0),c[1]+rand(-.25,.25));scene.add(s)}solid(c[0],c[1],.9,.9,false);
    for(const o of[-.55,.55]){const pe=bx(OW.ax==='x'?.7:.02,.9,OW.ax==='x'?.02:.7,M(0x4a3424,TEX.fur),OW.x+(OW.ax==='x'?o:0),b+1.5,OW.z+(OW.ax==='z'?o:0))}
    const tr=new THREE.Mesh(new THREE.TorusGeometry(.22,.025,6,16),metal);tr.rotation.x=Math.PI/2;tr.position.set(IC[0][0],b+.03,IC[0][1]);scene.add(tr);
    for(let k=0;k<5;k++){const l=cy(.08,.6,M(0x3a2a1c,TEX.bark),IC[1][0]+rand(-.15,.15),b+.08+(k>2?.16:0),IC[1][1]+(k%3-1)*.17);l.rotation.z=Math.PI/2}}
  if(kind==='sacristy'){const[a,c]=OC;bx(.9,.06,.55,wood,a[0],b+.78,a[1]);for(const sx of[-.38,.38])for(const sz of[-.22,.22])bx(.05,.75,.05,dark,a[0]+sx,b+.38,a[1]+sz);solid(a[0],a[1],.95,.6,false);
    for(let k=0;k<3;k++){cy(.025,.12+rand(0,.1),M(0xe8e0c8),a[0]-.25+k*.12,b+.9,a[1]);}book(a[0]+.25,b+.81,a[1]);
    bx(.7,1.7,.45,dark,c[0],b+.85,c[1]);const rb=cy(.22,1.2,M(0x4a1a2a,TEX.cloth),c[0],b+1.05,c[1]+(OW.ax==='x'?-.2:0));rb.scale.z=.5;solid(c[0],c[1],.75,.5,false);
    bx(OW.ax==='x'?.06:.02,.7,OW.ax==='x'?.02:.06,dark,OW.x,b+1.75,OW.z);bx(OW.ax==='x'?.4:.02,.06,OW.ax==='x'?.02:.4,dark,OW.x,b+1.88,OW.z);
    const ch=bx(.42,.05,.42,wood,IC[0][0],b+.45,IC[0][1]);for(const sx of[-.18,.18])for(const sz of[-.18,.18])bx(.04,.45,.04,dark,IC[0][0]+sx,b+.22,IC[0][1]+sz);bx(.42,.5,.04,wood,IC[0][0],b+.72,IC[0][1]-.19)}
  if(kind==='workshop'){const[a,c]=OC;bx(1.2,.08,.6,wood,a[0],b+.85,a[1]);for(const sx of[-.55,.55])for(const sz of[-.25,.25])bx(.06,.82,.06,dark,a[0]+sx,b+.41,a[1]+sz);solid(a[0],a[1],1.2,.6,false);
    bx(.16,.12,.1,metal,a[0]+.45,b+.95,a[1]);const saw=bx(.5,.12,.01,metal,a[0]-.2,b+.9,a[1]+.1);saw.rotation.x=-Math.PI/2;const hm=bx(.28,.03,.03,M(0x6a4a2a),a[0],b+.9,a[1]-.15);hm.rotation.y=.6;
    const pb=bx(OW.ax==='x'?1:.02,.7,OW.ax==='x'?.02:1,M(0x6a5a3a,TEX.planks),OW.x,b+1.6,OW.z);for(let k=0;k<4;k++)bx(OW.ax==='x'?.04:.03,.25,OW.ax==='x'?.03:.04,metal,OW.x+(OW.ax==='x'?-.35+k*.23:0),b+1.6,OW.z+(OW.ax==='z'?-.35+k*.23:0));
    const ti=new THREE.Mesh(new THREE.TorusGeometry(.3,.11,8,16),M(0x151515));ti.rotation.x=Math.PI/2;ti.position.set(c[0],b+.12,c[1]);scene.add(ti);solid(c[0],c[1],.8,.8,false);
    for(let k=0;k<3;k++)tin(IC[1][0]+rand(-.2,.2),b,IC[1][1]+rand(-.2,.2))}}
function detail(o,base,h,fz,bz,lx,rx,d0,w0){
  const tr=MAT.dwood,F=.1;
  /* alicerce: faixa de pedra por fora das paredes, do chão até o piso */
  const fd=1.4,fy=base+.02-fd/2;
  box(o.w+.5,fd,.16,MAT.stone,o.x,fy,fz-F-.08);box(o.w+.5,fd,.16,MAT.stone,o.x,fy,bz+F+.08);
  box(.16,fd,o.d+.2,MAT.stone,lx-F-.08,fy,o.z);box(.16,fd,o.d+.2,MAT.stone,rx+F+.08,fy,o.z);
  /* esteios dos cantos e frechal no topo */
  for(const x of[lx,rx])for(const z of[fz,bz])box(.32,h+.12,.32,tr,x,base+h/2,z);
  box(o.w+.36,.2,.3,tr,o.x,base+h-.08,fz);box(o.w+.36,.2,.3,tr,o.x,base+h-.08,bz);
  box(.3,.2,o.d+.36,tr,lx,base+h-.08,o.z);box(.3,.2,o.d+.36,tr,rx,base+h-.08,o.z);
  /* rodapé de madeira entre o alicerce e a parede */
  if(o.mat!==MAT.white){box(o.w+.3,.14,.26,tr,o.x,base+.07,bz);box(.26,.14,o.d+.3,tr,lx,base+.07,o.z);box(.26,.14,o.d+.3,tr,rx,base+.07,o.z)}
  /* molduras e peitoris das janelas */
  for(const w of WINS.slice(w0)){const az=w.nz!==0,B=(a,hh,dep,y,out,along)=>{const ox=az?along:w.nx*out,oz=az?w.nz*out:along;box(az?a:dep,hh,az?dep:a,tr,w.x+ox,y,w.z+oz)};
    for(const s of[-1,1])B(.13,1.16,.3,base+1.5,0,s*.6);B(1.34,.12,.3,base+2.04,0,0);B(1.42,.07,.4,base+1.03,.06,0);
    B(1.2,.18,.06,base+2.16,.14,0)}
  /* degrau de pedra diante das portas externas */
  /* (feito depois que os prédios estão no lugar final: ver ESCADINHAS) */
  /* chaminé */
  if(o.chimney){/* chaminé encostada do lado de fora da parede lateral, mais larga embaixo (lareira) e afinando */
    const sd=Math.sign(o.chimney[0])||-1,x=(sd<0?lx:rx)+sd*.5,z=o.z+o.chimney[1],top=base+h+(o.rise||1.5)+.7,chM=CHIMM;
    box(1.0,2.2,1.5,chM,x,base-.4+1.1,z);const sl=box(.9,.5,1.3,chM,x-sd*.05,base+1.85,z);sl.rotation.x=0;box(.7,top-base-1.9,.8,chM,x,(top+base+1.9)/2,z);box(.86,.14,.96,chM,x,top,z);
    box(.5,.25,.5,MAT.dwood,x,top+.2,z).material=new THREE.MeshLambertMaterial({color:0x1a1715});solid(x,z,1.0,1.5,true)}
  /* capela: torre do sino com agulha, cruz e contrafortes */
  if(o.steeple){const rz=fz+1.1,tw=1.5,ty=base+h+o.rise-.7;box(tw,2.3,tw,o.mat,o.x,ty+1.15,rz);
    box(tw+.24,.16,tw+.24,tr,o.x,ty+2.3,rz);
    for(const[dx,dz,rw]of[[0,-1,0],[0,1,0],[-1,0,1],[1,0,1]]){box(rw?.06:.5,.95,rw?.5:.06,MAT.dwood,o.x+dx*(tw/2+.01),ty+1.5,rz+dz*(tw/2+.01))}
    const sp=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.8,4),MAT.roof);sp.rotation.y=Math.PI/4;sp.position.set(o.x,ty+3.8,rz);scene.add(sp);
    box(.08,.9,.08,MAT.metal,o.x,ty+5.6,rz);box(.46,.08,.08,MAT.metal,o.x,ty+5.75,rz);
    for(const x of[lx-.25,rx+.25])for(const t of[.12,.5,.88]){const z=fz+o.d*t;if(DOORS.slice(d0).some(d=>Math.abs(d.x-x)<.6&&Math.abs(d.z-z)<1.2))continue;const b1=box(.4,2.4,.55,MAT.stone,x,base+1.1,z);b1.rotation.z=(x<o.x?1:-1)*.08;solid(x,z,.4,.55,false)}}
}
