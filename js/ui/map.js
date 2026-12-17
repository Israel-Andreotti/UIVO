/* minimapa circular: gira com o jogador (para cima = para onde você olha), raio de ~32 m */
const MINI=$('mini'),mctx=MINI.getContext('2d');let miniT=0;
function drawMini(){const x=mctx,S=300,R=32,k=S/2/R;x.save();x.clearRect(0,0,S,S);x.beginPath();x.arc(S/2,S/2,S/2,0,7);x.clip();
  x.fillStyle='#0d1710';x.fillRect(0,0,S,S);x.translate(S/2,S/2);x.rotate(P.yaw);x.scale(k,k);x.translate(-P.x,-P.z);
  x.fillStyle='#2b2b2e';x.fillRect(P.x-R-5,ROADZ-2.7,2*R+10,5.4);
  x.strokeStyle='#26485a';x.lineWidth=2.4;x.lineCap='round';x.beginPath();CREEK.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
  x.fillStyle='#4a3c2c';for(const p of PATHPTS)if(Math.abs(p.x-P.x)<R+2&&Math.abs(p.z-P.z)<R+2)x.fillRect(p.x-.55,p.z-.55,1.1,1.1);
  x.fillStyle='#3e4a22';x.fillRect(CORN.x0,CORN.z0,CORN.x1-CORN.x0,CORN.z1-CORN.z0);
  for(const b of BUILDS){x.fillStyle=b===CAB?'#8a5a2a':'#6a5644';x.fillRect(b.lx,Math.min(b.fz,b.bz),b.w,b.d);for(const w of(b.wings||[]))x.fillRect(w.x-w.w/2,w.z-w.d/2,w.w,w.d)}
  x.fillStyle='#6a5644';x.fillRect(TOWER.x-3.3,TOWER.z-3.3,6.6,6.6);
  x.fillStyle='#b02a22';x.fillRect(CARX-2.2,ROADZ-1,4.4,2);
  x.restore();
  x.fillStyle='#f2efe6';x.beginPath();x.moveTo(S/2,S/2-13);x.lineTo(S/2+8,S/2+9);x.lineTo(S/2,S/2+4);x.lineTo(S/2-8,S/2+9);x.closePath();x.fill();
  x.strokeStyle='rgba(230,220,200,.25)';x.lineWidth=2;x.beginPath();x.arc(S/2,S/2,S/2-2,0,7);x.stroke();
  /* N na borda indicando o norte */
  const na=P.yaw-Math.PI/2;x.fillStyle='#e8c860';x.font='bold 22px Inter,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('N',S/2+Math.cos(na)*(S/2-18),S/2+Math.sin(na)*(S/2-18))}
function drawMap(){
  const c=$('map'),r=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2),S=Math.round(r.width*dpr);
  if(c.width!==S){c.width=c.height=S}
  const x=c.getContext('2d'),k=S/(MAPR*2.25),X=v=>S/2+v*k,Z=v=>S/2+v*k;
  x.fillStyle='#0a0f0c';x.fillRect(0,0,S,S);
  x.fillStyle='#132018';x.beginPath();x.arc(S/2,S/2,MAPR*k,0,7);x.fill();
  x.fillStyle='#0c1610';for(const t of trees)if(Math.hypot(t.x,t.z)<MAPR){x.beginPath();x.arc(X(t.x),Z(t.z),Math.max(1.2,1.6*k*.6),0,7);x.fill()}
  x.save();x.beginPath();x.arc(S/2,S/2,MAPR*k,0,7);x.clip();x.fillStyle='#3a2f22';x.fillRect(0,Z(ROADZ-2),S,4*k);x.restore();
  x.strokeStyle='#2a4a5e';x.lineWidth=2.6*k;x.lineCap='round';x.beginPath();CREEK.forEach(([cx0,cz0],i)=>i?x.lineTo(X(cx0),Z(cz0)):x.moveTo(X(cx0),Z(cz0)));x.stroke();
  x.fillStyle='#5a5a3a';x.fillRect(X(CORN.x0),Z(CORN.z0),(CORN.x1-CORN.x0)*k,(CORN.z1-CORN.z0)*k);
  x.fillStyle='#4a3c2c';for(const p of PATHPTS)x.fillRect(X(p.x)-.6*k,Z(p.z)-.6*k,1.2*k,1.2*k);
  x.strokeStyle='#4a5a50';x.lineWidth=2*dpr;x.beginPath();x.arc(S/2,S/2,MAPR*k,0,7);x.stroke();
  x.fillStyle='#6a2020';x.fillRect(X(CARX-2.1),Z(ROADZ-.9),4.2*k,1.8*k);
  x.font=`600 ${Math.round(12*dpr)}px Inter,sans-serif`;x.textAlign='center';
  for(const b of BUILDS){x.fillStyle=b===CAB?'#8a5a2a':'#5a4a3a';x.fillRect(X(b.lx),Z(Math.min(b.fz,b.bz)),b.w*k,b.d*k);for(const w of(b.wings||[]))x.fillRect(X(w.x-w.w/2),Z(w.z-w.d/2),w.w*k,w.d*k);
    x.fillStyle='#1a120c';x.fillRect(X(b.door.x-.7),Z(b.fz)-1.5*dpr,1.4*k,3*dpr);
    x.fillStyle='#d8cfc0';x.fillText(b.name,X(b.x),b.out<0?Z(b.bz)+15*dpr:Z(b.bz)-7*dpr)}
  x.fillStyle='#5a4a3a';x.fillRect(X(TOWER.x-3.3),Z(TOWER.z-3.3),6.6*k,6.6*k);x.fillStyle='#d8cfc0';x.fillText('Caixa d\'água',X(TOWER.x),Z(TOWER.z)+14*dpr);
  x.fillStyle='#b8b0a0';x.fillText('Carro',X(CARX),Z(ROADZ)+16*dpr);
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),a=Math.atan2(fz,fx),px=X(P.x),pz=Z(P.z),L=11*dpr;
  x.fillStyle='#fff';x.beginPath();x.moveTo(px+Math.cos(a)*L,pz+Math.sin(a)*L);x.lineTo(px+Math.cos(a+2.5)*L*.7,pz+Math.sin(a+2.5)*L*.7);x.lineTo(px+Math.cos(a-2.5)*L*.7,pz+Math.sin(a-2.5)*L*.7);x.fill();
  x.fillStyle='#8a8478';x.textAlign='left';x.fillText(isTouch?'Toque em MAPA para fechar':'M para fechar',10*dpr,S-12*dpr);
}
