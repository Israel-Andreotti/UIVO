/* buildings */
const SOLIDS=[],OCC=[],BUILDS=[],CLOSETS=[],HAY=[],DOORS=[],WINS=[],NAVGAPS=[];
const shutM=new THREE.MeshLambertMaterial({color:0x3a2616,map:TEX.planks});
function hinged(cx,cy,cz,nx,nz,span,hgt,leaves){
  const fr=new THREE.Group();fr.position.set(cx,cy,cz);fr.rotation.y=Math.atan2(nx,nz);scene.add(fr);
  const pv=[],lw=span/leaves;
  for(let i=0;i<leaves;i++){const left=i===0,p=new THREE.Group();p.position.set(left?-span/2:span/2,0,.13);fr.add(p);
    const m=new THREE.Mesh(new THREE.BoxGeometry(lw-.03,hgt,.06),shutM);m.position.x=left?lw/2:-lw/2;p.add(m);
    for(const yy of[-.3,.3]){const bar=new THREE.Mesh(new THREE.BoxGeometry(lw-.08,.07,.09),MAT.dwood);bar.position.set(left?lw/2:-lw/2,hgt*yy,0);p.add(bar)}
    pv.push({p,openA:left?-Math.PI/2*.92:Math.PI/2*.92})}
  return pv;
}
const doorM=new THREE.MeshLambertMaterial({color:0x4a3020,map:TEX.planks}),panelM=new THREE.MeshLambertMaterial({color:0x2a1a10,map:TEX.planks}),doorTrim=new THREE.MeshLambertMaterial({color:0x2c1d12,map:TEX.planks}),
  brass=new THREE.MeshLambertMaterial({color:0xb08a42,emissive:0x2a1c08}),ironM=new THREE.MeshLambertMaterial({color:0x2a2a2c});
const knobG=new THREE.SphereGeometry(.036,14,10),stemG=new THREE.CylinderGeometry(.012,.016,.05,8),roseG=new THREE.CylinderGeometry(.03,.03,.012,14),
  plateG=new THREE.BoxGeometry(.055,.17,.01),pullG=new THREE.CylinderGeometry(.014,.014,.34,8);
function doorLeaves(cx,cy,cz,nx,nz,span,hgt,leaves){
  const fr=new THREE.Group();fr.position.set(cx,cy,cz);fr.rotation.y=Math.atan2(nx,nz);scene.add(fr);
  const add=(par,g,m,x,y,z,rx,rz)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;par.add(o);return o};
  const bx=(par,w,h,d,m,x,y,z)=>add(par,uvBox(new THREE.BoxGeometry(w,h,d),w,h,d,1.6),m,x,y,z);
  /* guarnição em volta do vão */
  const fy=-hgt/2;
  for(const sx of[-1,1])bx(fr,.09,hgt+.09,.28,doorTrim,sx*(span/2+.045),.045,0);
  bx(fr,span+.18,.11,.28,doorTrim,0,hgt/2+.055,0);
  const pv=[],lw=span/leaves;
  for(let i=0;i<leaves;i++){const left=i===0,sg=left?1:-1,p=new THREE.Group();p.position.set(left?-span/2:span/2,0,.13);fr.add(p);
    const c=sg*lw/2,w=lw-.03;
    if(leaves===1){
      /* porta almofadada: miolo rebaixado, montantes e travessas salientes */
      bx(p,w,hgt,.035,panelM,c,0,0);
      for(const sx of[-1,1])bx(p,.11,hgt,.06,doorM,c+sx*(w/2-.055),0,0);
      for(const[yy,hh]of[[hgt/2-.07,.14],[-.02,.16],[fy+.12,.24]])bx(p,w-.2,hh,.06,doorM,c,yy,0);
      bx(p,.07,hgt*.44,.06,doorM,c,(hgt/2-.14+(-.02+.08))/2,0);bx(p,.07,(-.02-.08)-(fy+.24),.06,doorM,c,(-.1+fy+.24)/2,0);
      /* maçaneta dos dois lados */
      const kx=c+sg*(w/2-.1),ky=fy+1.0;
      for(const f of[-1,1]){add(p,plateG,brass,kx,ky+.02,f*.035);add(p,stemG,brass,kx,ky,f*.06,Math.PI/2);add(p,knobG,brass,kx,ky,f*.095);add(p,roseG,ironM,kx,ky-.06,f*.031,Math.PI/2).scale.set(.4,1,.4)}
      for(const yy of[hgt/2-.25,0,fy+.25])bx(p,.04,.12,.075,ironM,sg*.02,yy,0);
    }else{
      /* porta de celeiro: tábuas com travessas e diagonal em Z, puxador de ferro */
      bx(p,w,hgt,.05,doorM,c,0,0);
      for(let k=1;k<5;k++)bx(p,.012,hgt-.02,.056,doorTrim,c-w/2+k*w/5,0,0);
      for(const yy of[hgt/2-.12,fy+.15,0])bx(p,w-.04,.14,.08,doorTrim,c,yy,0);
      const dl=Math.hypot(w-.1,hgt/2-.2),br=bx(p,dl,.12,.075,doorTrim,c,(hgt/2-.12+0)/2-.04,0);br.rotation.z=sg*Math.atan2(hgt/2-.25,w-.15);
      const br2=bx(p,dl,.12,.075,doorTrim,c,(fy+.15)/2+.04,0);br2.rotation.z=sg*Math.atan2(hgt/2-.25,w-.15);
      const kx=c+sg*(w/2-.13);for(const f of[-1,1]){add(p,pullG,ironM,kx,-.05,f*.085);for(const yy of[.11,-.21])add(p,new THREE.BoxGeometry(.02,.025,.06),ironM,kx,yy,f*.06)}
      for(const yy of[hgt/2-.12,fy+.15])bx(p,.3,.06,.085,ironM,sg*.15,yy,0);
    }
    pv.push({p,openA:left?-Math.PI/2*.97:Math.PI/2*.97})}
  return pv;
}
const MAT={
  wood:new THREE.MeshLambertMaterial({color:0x36241a,map:TEX.planks}),dwood:new THREE.MeshLambertMaterial({color:0x22170f,map:TEX.planks}),
  roof:new THREE.MeshLambertMaterial({color:0x1e1611,map:TEX.planks}),barn:new THREE.MeshLambertMaterial({color:0x4a2016,map:TEX.planks}),
  stone:new THREE.MeshLambertMaterial({color:0x48453f,map:TEX.stone}),white:new THREE.MeshLambertMaterial({color:0x6a6760,map:TEX.plaster}),
  hay:new THREE.MeshLambertMaterial({color:0x5e4e28,map:TEX.hay}),black:new THREE.MeshLambertMaterial({color:0x000000}),
  cloth:new THREE.MeshLambertMaterial({color:0x45403a,map:TEX.cloth}),metal:new THREE.MeshLambertMaterial({color:0x3a3d40}),
  bone:new THREE.MeshLambertMaterial({color:0x8a8070})};
const box=(w,h,d,mat,x,y,z)=>{const m=new THREE.Mesh(uvBox(new THREE.BoxGeometry(w,h,d),w,h,d,1.6),mat);m.position.set(x,y,z);scene.add(m);return m};
const solid=(x,z,w,d,occ)=>{const o={x,z,hx:w/2,hz:d/2};SOLIDS.push(o);if(occ)OCC.push(o)};
function baseAt(x,z,w,d){let m=-9;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)m=Math.max(m,groundY(x-w/2-.3+(w+.6)*i/10,z-d/2-.3+(d+.6)*j/10));return m+.08}
function building(o){
  if(o.k&&o.k!==1){const k=o.k,hw=o.w/2,hd=o.d/2;o.w0=o.w;o.d0=o.d;o.w*=k;o.d*=k;if(o.doorX)o.doorX=ipm(o.doorX,hw,k);
    for(const pt of o.parts||[]){const ax=pt.ax==='x',ha=ax?hw:hd,hb=ax?hd:hw;pt.from=ipm(pt.from,ha,k);pt.to=ipm(pt.to,ha,k);pt.at=ipm(pt.at,hb,k);pt.gaps=(pt.gaps||[]).map(([c,wd,dr])=>[ipm(c,ha,k),wd,dr])}
    for(const wg of o.wings||[]){wg.w*=1+(k-1)*.6;wg.d*=1+(k-1)*.6}}
  const wrect=wg=>{const fz=o.z-o.d/2,bz=o.z+o.d/2,lx=o.x-o.w/2,rx=o.x+o.w/2;
    if(wg.side==='b'){const xc=lx+wg.t*o.w;return{x0:xc-wg.w/2,x1:xc+wg.w/2,z0:bz,z1:bz+wg.d}}
    const zc=fz+wg.t*o.d;return wg.side==='l'?{x0:lx-wg.d,x1:lx,z0:zc-wg.w/2,z1:zc+wg.w/2}:{x0:rx,x1:rx+wg.d,z0:zc-wg.w/2,z1:zc+wg.w/2}};
  const WR=(o.wings||[]).map(wrect);
  const base=Math.max(baseAt(o.x,o.z,o.w,o.d),...WR.map(r=>baseAt((r.x0+r.x1)/2,(r.z0+r.z1)/2,r.x1-r.x0,r.z1-r.z0))),h=o.h||3,mat=o.mat||MAT.wood,dw=(o.doorW||1.4)/2,dx=o.x+(o.doorX||0);
  const fz=o.z-o.d/2,bz=o.z+o.d/2,lx=o.x-o.w/2,rx=o.x+o.w/2,d0=DOORS.length,w0=WINS.length;
  const wall=(x,z,w,d,hh)=>{box(w,hh+1.5,d,mat,x,base-1.5+(hh+1.5)/2,z);solid(x,z,w,d,hh>=1.9)};
  const mkDoor=(cx,cz,alongX,hw,nx,nz,ext)=>{const d={nx,nz,x:cx,z:cz,w:hw*2,box:alongX?{x:cx,z:cz,hx:hw,hz:.15}:{x:cx,z:cz,hx:.15,hz:hw},open:true,broken:false,hp:5,ang:1,ext,
      pv:doorLeaves(cx,base+1.08,cz,nx,nz,hw*2,2.15,hw*2>2?2:1)};
    /* folha aberta também é sólida: fica perpendicular à parede, do lado de fora da batente */
    const nl=d.pv.length,lw=hw*2/nl;d.obox=[];
    for(let i=0;i<nl;i++){const sg=i===0?-1:1,hx0=cx+nz*sg*hw+nx*(.13+lw/2),hz0=cz-nx*sg*hw+nz*(.13+lw/2);
      const o=Math.abs(nz)>.5?{x:hx0,z:hz0,hx:.05,hz:lw/2}:{x:hx0,z:hz0,hx:lw/2,hz:.05};d.obox.push(o);SOLIDS.push(o)}
    DOORS.push(d);NAVGAPS.push({x:cx,z:cz,ax:alongX?'x':'z',len:hw*2});return d};
  if(o.ruin){const g=o.x+o.w*.15;wall((lx+g-.8)/2,bz,g-.8-lx,.25,1.5);wall((g+.8+rx)/2,bz,rx-g-.8,.25,2.5);
    wall(lx,o.z,.25,o.d,1.2);wall(rx,o.z,.25,o.d,2.1);wall((lx+dx-dw)/2,fz,dx-dw-lx,.25,.9);wall((dx+dw+rx)/2,fz,rx-dx-dw,.25,1.7)}
  else{
    const wallSide=side=>{
      const ax=side==='b',wx=side==='l'?lx:side==='r'?rx:o.x,wz=ax?bz:o.z,L=ax?o.w:o.d,T=.2,start=(ax?wx:wz)-L/2,n=side==='l'?[-1,0]:side==='r'?[1,0]:[0,1];
      const ops=[...(o.win||[]).filter(v=>v[0]===side).map(v=>({c:v[1]*L,hw:.55,win:1})),...(o.doors||[]).filter(v=>v[0]===side).map(v=>({c:v[1]*L,hw:(v[2]||1.2)/2,win:0})),
        ...(o.wings||[]).filter(v=>v.side===side).map(v=>({c:v.t*L,hw:(v.arch||1.2)/2,arch:1}))].sort((a,b)=>a.c-b.c);
      const seg=(a,b)=>{if(b-a<.02)return;const m=start+(a+b)/2,len=b-a;SOLIDS.push(ax?{x:m,z:wz,hx:len/2,hz:T/2}:{x:wx,z:m,hx:T/2,hz:len/2})};
      const piece=(a,b,y0,y1,occ)=>{if(b-a<.02||y1-y0<.02)return;const m=start+(a+b)/2,len=b-a,px=ax?m:wx,pz=ax?wz:m,sx=ax?len:T,sz=ax?T:len;
        box(sx,y1-y0,sz,mat,px,(y0+y1)/2,pz);if(occ)OCC.push({x:px,z:pz,hx:sx/2,hz:sz/2})};
      let cur=0,cs=0;const y0=base-1.5,yt=base+h;
      for(const op of ops){const c=op.c,hw=op.hw,cx=ax?start+c:wx,cz=ax?wz:start+c;piece(cur,c-hw,y0,yt,true);
        if(op.win){piece(c-hw,c+hw,y0,base+1,false);piece(c-hw,c+hw,base+2,yt,false);
          WINS.push({x:cx,z:cz,wy:base+1.5,nx:n[0],nz:n[1],open:true,ang:1,pv:hinged(cx,base+1.5,cz,n[0],n[1],1.1,1,2),occ:ax?{x:cx,z:wz,hx:hw,hz:.15}:{x:wx,z:cz,hx:.15,hz:hw}})}
        else if(op.arch){piece(c-hw,c+hw,base+2.3,yt,false);seg(cs,c-hw);cs=c+hw;NAVGAPS.push({x:cx,z:cz,ax:ax?'x':'z',len:hw*2})}
        else{piece(c-hw,c+hw,base+2.2,yt,false);seg(cs,c-hw);cs=c+hw;mkDoor(cx,cz,ax,hw,n[0],n[1],true)}
        cur=c+hw}
      piece(cur,L,y0,yt,true);seg(cs,L);
    };
    wallSide('b');wallSide('l');wallSide('r');
    wall((lx+dx-dw)/2,fz,dx-dw-lx,.2,h);wall((dx+dw+rx)/2,fz,rx-dx-dw,.2,h);
    if(h>2.3)box(dw*2,h-2.2,.2,mat,dx,base+2.2+(h-2.2)/2,fz);
    mkDoor(dx,fz,true,dw,0,-1,true);const front=DOORS[DOORS.length-1];
    for(const pt of(o.parts||[])){const ax=pt.ax==='x',T=.16,gs=[...(pt.gaps||[])].sort((a,b)=>a[0]-b[0]);
      const P0=(ax?o.x:o.z)+pt.from,P1=(ax?o.x:o.z)+pt.to,at=(ax?o.z:o.x)+pt.at;let cur=P0;
      const pw=(a,b)=>{if(b-a<.02)return;const m=(a+b)/2,len=b-a,px=ax?m:at,pz=ax?at:m,sx=ax?len:T,sz=ax?T:len;box(sx,h,sz,MAT.wood,px,base+h/2,pz);solid(px,pz,sx,sz,true)};
      for(const[c,wd,dr]of gs){const cc=(ax?o.x:o.z)+c,hw=wd/2;pw(cur,cc-hw);const px=ax?cc:at,pz=ax?at:cc;
        box(ax?wd:T,h-2.2,ax?T:wd,MAT.wood,px,base+2.2+(h-2.2)/2,pz);
        if(dr)mkDoor(px,pz,ax,hw,ax?0:-1,ax?-1:0,false);else NAVGAPS.push({x:px,z:pz,ax:ax?'x':'z',len:wd});cur=cc+hw}
      pw(cur,P1)}
    /* alas: cômodos anexos (formato em L ou T), ligados ao corpo principal por um vão sem porta */
    (o.wings||[]).forEach((wg,wi)=>{const r=WR[wi],wh=wg.h||h-.3,T=.2,y0=base-1.5;
      const gw=(ax,fixed,from,to,n,ops)=>{const L=to-from;ops=[...ops].sort((a,b)=>a.c-b.c);let cur=0,cs=0;const yt=base+wh;
        const piece=(a,b,ya,yb,occ)=>{if(b-a<.02||yb-ya<.02)return;const m=from+(a+b)/2,len=b-a,px=ax?m:fixed,pz=ax?fixed:m,sx=ax?len:T,sz=ax?T:len;box(sx,yb-ya,sz,mat,px,(ya+yb)/2,pz);if(occ)OCC.push({x:px,z:pz,hx:sx/2,hz:sz/2})};
        const seg=(a,b)=>{if(b-a<.02)return;const m=from+(a+b)/2,len=b-a;SOLIDS.push(ax?{x:m,z:fixed,hx:len/2,hz:T/2}:{x:fixed,z:m,hx:T/2,hz:len/2})};
        for(const op of ops){const c=op.c*L,hw=op.hw,cx=ax?from+c:fixed,cz=ax?fixed:from+c;piece(cur,c-hw,y0,yt,true);
          if(op.win){piece(c-hw,c+hw,y0,base+1,false);piece(c-hw,c+hw,base+2,yt,false);
            WINS.push({x:cx,z:cz,wy:base+1.5,nx:n[0],nz:n[1],open:true,ang:1,pv:hinged(cx,base+1.5,cz,n[0],n[1],1.1,1,2),occ:ax?{x:cx,z:fixed,hx:hw,hz:.15}:{x:fixed,z:cz,hx:.15,hz:hw}})}
          else{piece(c-hw,c+hw,base+2.2,yt,false);seg(cs,c-hw);cs=c+hw;mkDoor(cx,cz,ax,hw,n[0],n[1],true)}cur=c+hw}
        piece(cur,L,y0,yt,true);seg(cs,L)};
      const O=(wg.ops||[]),ofs=k=>O.filter(v=>v[0]===k).map(v=>v[2]?{c:v[1],hw:v[2]/2}:{c:v[1],hw:.55,win:1});
      if(wg.side==='b'){gw(true,r.z1,r.x0,r.x1,[0,1],ofs('o'));gw(false,r.x0,r.z0,r.z1,[-1,0],ofs('e0'));gw(false,r.x1,r.z0,r.z1,[1,0],ofs('e1'))}
      else{const ox=wg.side==='l'?r.x0:r.x1;gw(false,ox,r.z0,r.z1,[wg.side==='l'?-1:1,0],ofs('o'));gw(true,r.z0,r.x0,r.x1,[0,-1],ofs('e0'));gw(true,r.z1,r.x0,r.x1,[0,1],ofs('e1'))}
      const cxw=(r.x0+r.x1)/2,czw=(r.z0+r.z1)/2,W=r.x1-r.x0,D=r.z1-r.z0;
      const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),MAT.dwood);fl.rotation.x=-Math.PI/2;fl.position.set(cxw,base+.01,czw);scene.add(fl);
      /* telhado de duas águas com a cumeeira apontando para fora do corpo principal */
      const rise=wg.rise||1.3,alongX=wg.side!=='b',span=alongX?D:W,len2=alongX?W:D,hw2=span/2+.3,sl=Math.hypot(hw2,rise)+.12,an=Math.atan2(rise,hw2);
      for(const sg of[-1,1]){const p=alongX?box(len2+.35,.14,sl,o.roofMat||MAT.roof,cxw+(wg.side==='l'?-.17:.17),base+wh+rise/2,czw+sg*hw2/2):box(sl,.14,len2+.35,o.roofMat||MAT.roof,cxw+sg*hw2/2,base+wh+rise/2,czw+.17);
        if(alongX)p.rotation.x=sg*an;else p.rotation.z=-sg*an}
      const sh=new THREE.Shape();sh.moveTo(-span/2,0);sh.lineTo(span/2,0);sh.lineTo(0,rise);sh.lineTo(-span/2,0);const tm=mat.clone();tm.side=THREE.DoubleSide;
      const ends=alongX?[r.x0,r.x1]:[r.z0,r.z1];for(const e of ends){const t=new THREE.Mesh(new THREE.ShapeGeometry(sh),tm);if(alongX){t.rotation.y=Math.PI/2;t.position.set(e,base+wh,czw)}else t.position.set(cxw,base+wh,e);scene.add(t)}
      if(alongX)box(len2+.35,.18,.18,MAT.dwood,cxw,base+wh+rise+.02,czw);else box(.18,.18,len2+.35,MAT.dwood,cxw,base+wh+rise+.02,czw);
      /* alicerce, esteios e frechal da ala */
      const fd=1.4,fy=base+.02-fd/2;
      const outerCorners=wg.side==='b'?[[r.x0,r.z1],[r.x1,r.z1]]:wg.side==='l'?[[r.x0,r.z0],[r.x0,r.z1]]:[[r.x1,r.z0],[r.x1,r.z1]];
      for(const[x,z]of outerCorners)box(.3,wh+.1,.3,MAT.dwood,x,base+wh/2,z);
      if(wg.side==='b'){box(W+.3,fd,.16,MAT.stone,cxw,fy,r.z1+.18);box(.16,fd,D,MAT.stone,r.x0-.18,fy,czw);box(.16,fd,D,MAT.stone,r.x1+.18,fy,czw);box(W+.3,.18,.28,MAT.dwood,cxw,base+wh-.08,r.z1)}
      else{const ox=wg.side==='l'?r.x0-.18:r.x1+.18;box(.16,fd,D+.3,MAT.stone,ox,fy,czw);box(W,fd,.16,MAT.stone,cxw,fy,r.z0-.18);box(W,fd,.16,MAT.stone,cxw,fy,r.z1+.18);box(.28,.18,D+.3,MAT.dwood,wg.side==='l'?r.x0:r.x1,base+wh-.08,czw)}
    });
    o._front=front}
  /* ruína não tem fundação nas bordas: o piso vira uma laje grossa de pedra até o chão, em vez de uma folha fina flutuando */
  if(o.ruin)box(o.w+.3,1.6,o.d+.3,MAT.stone,o.x,base-.79,o.z);
  else{const fl=new THREE.Mesh(new THREE.PlaneGeometry(o.w,o.d),MAT.dwood);fl.rotation.x=-Math.PI/2;fl.position.set(o.x,base+.01,o.z);scene.add(fl)}
  if(o.roof==='gable'){const rise=o.rise||2,hw=o.w/2+.35,len=Math.hypot(hw,rise)+.15,ang=Math.atan2(rise,hw);
    for(const s of[-1,1]){const p=box(len,.15,o.d+.6,o.roofMat||MAT.roof,o.x+s*hw/2,base+h+rise/2,o.z);p.rotation.z=-s*ang}
    const sh=new THREE.Shape();sh.moveTo(-o.w/2,0);sh.lineTo(o.w/2,0);sh.lineTo(0,rise);sh.lineTo(-o.w/2,0);
    const tm=mat.clone();tm.side=THREE.DoubleSide;
    for(const z of[fz,bz]){const t=new THREE.Mesh(new THREE.ShapeGeometry(sh),tm);t.position.set(o.x,base+h,z);scene.add(t)}}
  else if(o.roof==='flat'){const r=box(o.w+.7,.15,o.d+.9,o.roofMat||MAT.roof,o.x,base+h+.24,o.z);r.rotation.x=-.13;
    /* parede alta do lado mais alto do telhado: fecha o vão entre o topo da parede e o telhado */
    box(o.w+.2,.62,.2,mat,o.x,base+h+.29,o.z+o.d/2);
    /* telhado de uma água: tampa os triângulos laterais */
    const sh=new THREE.Shape();sh.moveTo(-o.d/2,0);sh.lineTo(o.d/2,0);sh.lineTo(-o.d/2,.13*o.d);sh.lineTo(-o.d/2,0);const tm=mat.clone();tm.side=THREE.DoubleSide;
    for(const x of[lx,rx]){const t=new THREE.Mesh(new THREE.ShapeGeometry(sh),tm);t.rotation.y=Math.PI/2;t.position.set(x,base+h-.02,o.z);scene.add(t)}}
  if(o.roof==='gable')box(.22,.22,o.d+.7,MAT.dwood,o.x,base+h+(o.rise||2)+.02,o.z);
  if(!o.ruin)detail(o,base,h,fz,bz,lx,rx,d0,w0);
  if(o.ruin)NAVGAPS.push({x:dx,z:fz,ax:'x',len:dw*2});
  const B={x:o.x,z:o.z,w:o.w,d:o.d,k:o.k||1,w0:o.w0||o.w,d0:o.d0||o.d,base,fz,bz,lx,rx,dw:o.ruin?0:dw,name:o.name,out:-1,door:{x:dx,zIn:fz+1.2,zOut:fz-1.2},dr:o.ruin?null:o._front,extDoors:DOORS.slice(d0).filter(d=>d.ext),wings:WR.map((r,i)=>({x:(r.x0+r.x1)/2,z:(r.z0+r.z1)/2,w:r.x1-r.x0,d:r.z1-r.z0,side:o.wings[i].side}))};
  BUILDS.push(B);return B;
}
