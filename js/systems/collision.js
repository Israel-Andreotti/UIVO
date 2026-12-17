/* collision */
let CY=-99;
function collide(pos,rad,prev){
  for(const t of near(pos.x,pos.z)){if(t.top!==undefined&&CY>=t.top-.1)continue;if(t.bot!==undefined&&CY<t.bot)continue;const dx=pos.x-t.x,dz=pos.z-t.z,d=Math.hypot(dx,dz),min=rad+t.r;
    if(d<min&&d>1e-4){pos.x=t.x+dx/d*min;pos.z=t.z+dz/d*min}}
  for(let it=0;it<2;it++)for(const w of SOLIDS){if(w.top!==undefined&&CY>=w.top-.08)continue;if(w.bot!==undefined&&CY<w.bot)continue;const hx=w.hx+rad,hz=w.hz+rad,lx=pos.x-w.x,lz=pos.z-w.z;
    if(Math.abs(lx)<hx&&Math.abs(lz)<hz){
      let useX=(hx-Math.abs(lx))<(hz-Math.abs(lz)),sx=lx,sz=lz;
      if(prev){const px=prev.x-w.x,pz=prev.z-w.z,oX=Math.abs(px)>=hx-.01,oZ=Math.abs(pz)>=hz-.01;
        if(oX&&!oZ)useX=true;else if(oZ&&!oX)useX=false;sx=px||lx;sz=pz||lz}
      if(useX)pos.x=w.x+Math.sign(sx||1)*hx;else pos.z=w.z+Math.sign(sz||1)*hz}}
  const R=Math.hypot(pos.x,pos.z);if(R>MAPR){pos.x*=MAPR/R;pos.z*=MAPR/R;return true}
  return false;
}
function moveCol(o,dx,dz,rad,nose){
  const L=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(L/.12));
  for(let i=0;i<n;i++){const prev={x:o.x,z:o.z};o.x+=dx/n;o.z+=dz/n;collide(o,rad,prev);
    if(nose){const fx=o.x+nose.x,fz=o.z+nose.z,pr={x:fx,z:fz};collide(pr,.26,{x:prev.x+nose.x,z:prev.z+nose.z});o.x+=pr.x-fx;o.z+=pr.z-fz;collide(o,rad,prev)}}
  return o;
}
function segBox(ax,az,bx,bz,w){
  let t0=0,t1=1;const d=[bx-ax,bz-az],p=[ax-w.x,az-w.z],h=[w.hx,w.hz];
  for(let i=0;i<2;i++){
    if(Math.abs(d[i])<1e-9){if(Math.abs(p[i])>h[i])return false}
    else{let a=(-h[i]-p[i])/d[i],b=(h[i]-p[i])/d[i];if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return false}
  }
  return true;
}
function los(ax,az,bx,bz){
  for(const w of OCC)if(segBox(ax,az,bx,bz,w))return false;
  const dx=bx-ax,dz=bz-az,d=Math.hypot(dx,dz),n=Math.ceil(d/1.2);
  for(let i=1;i<n;i++){const x=ax+dx*i/n,z=az+dz*i/n;
    for(const t of near(x,z))if(Math.hypot(t.x-x,t.z-z)<t.r+.12)return false}
  return true;
}
function navTarget(tx,tz){
  const wi=inB(Wo.x,Wo.z),ti=inB(tx,tz);
  if(wi===ti)return{x:tx,z:tz};
  const B=BUILDS[wi>=0?wi:ti],D=B.door;
  if(Math.abs(Wo.x-D.x)<.6&&Math.abs(Wo.z-B.fz)<1.1)return wi>=0?{x:D.x,z:B.fz+B.out*2.2}:{x:D.x,z:B.fz-B.out*2.2};
  return wi>=0?{x:D.x,z:D.zIn,dr:B.dr}:{x:D.x,z:D.zOut,dr:B.dr};
}
