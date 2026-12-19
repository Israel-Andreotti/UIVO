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
  /* itens vistos antes da hora: G gasolina, B bateria, C chave (presos na borda quando estão longe) */
  const marks=[];for(const p of P.spot||[]){if(p.taken)continue;const q=itemPos(p);marks.push({q,t:p.type})}
  x.restore();
  for(const m of marks){let dx=m.q.x-P.x,dz=m.q.z-P.z;const c=Math.cos(P.yaw),s=Math.sin(P.yaw);let rx=(dx*c-dz*s)*k,rz=(dx*s+dz*c)*k;
    const L=Math.hypot(rx,rz),lim=S/2-16,far=L>lim;if(far){rx*=lim/L;rz*=lim/L}
    const mx=S/2+rx,mz=S/2+rz;x.globalAlpha=far?.75:1;x.fillStyle=m.t==='can'?'#c8902a':m.t==='carbat'?'#4a8ac8':'#c8c040';x.beginPath();x.arc(mx,mz,11,0,7);x.fill();
    x.fillStyle='#120c08';x.font='700 14px Inter,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(m.t==='can'?'G':m.t==='carbat'?'B':'C',mx,mz+1);x.globalAlpha=1}
  x.fillStyle='#f2efe6';x.beginPath();x.moveTo(S/2,S/2-13);x.lineTo(S/2+8,S/2+9);x.lineTo(S/2,S/2+4);x.lineTo(S/2-8,S/2+9);x.closePath();x.fill();
  x.strokeStyle='rgba(230,220,200,.25)';x.lineWidth=2;x.beginPath();x.arc(S/2,S/2,S/2-2,0,7);x.stroke();
  /* N na borda indicando o norte */
  const na=P.yaw-Math.PI/2;x.fillStyle='#e8c860';x.font='bold 22px Inter,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('N',S/2+Math.cos(na)*(S/2-18),S/2+Math.sin(na)*(S/2-18))}
/* MAPA DE PAPEL: um pedaço de papel velho, desenhado à mão com tinta. O papel e o desenho do terreno
   são feitos uma vez e guardados; a cada quadro só entram a sua posição e os itens marcados. */
let paperC=null,paperS=0;
function mrng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function paperLayer(S){
  const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),R=mrng(1234),r=(a,b)=>a+(b-a)*R();
  const k=S/(MAPR*2.5),X=v=>S/2+v*k,Z=v=>S/2+v*k,u=S/600;
  /* recorte rasgado do papel */
  const M=S*.04,edge=[];const side=(x0,y0,x1,y1)=>{const n=40;for(let i=0;i<n;i++){const t=i/n;edge.push([x0+(x1-x0)*t+r(-1,1)*M*.35,y0+(y1-y0)*t+r(-1,1)*M*.35])}};
  side(M,M,S-M,M);side(S-M,M,S-M,S-M);side(S-M,S-M,M,S-M);side(M,S-M,M,M);
  const tear=()=>{x.beginPath();edge.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
  x.save();x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=30*u;x.shadowOffsetY=8*u;tear();x.fillStyle='#cdb98e';x.fill();x.restore();
  x.save();tear();x.clip();
  const g=x.createRadialGradient(S*.45,S*.42,S*.1,S/2,S/2,S*.75);g.addColorStop(0,'#e2d2aa');g.addColorStop(.7,'#cdb88c');g.addColorStop(1,'#8f7346');x.fillStyle=g;x.fillRect(0,0,S,S);
  /* manchas, sujeira e grão do papel */
  for(let i=0;i<14;i++){const sx=r(0,S),sy=r(0,S),sr=r(20,90)*u,sg=x.createRadialGradient(sx,sy,0,sx,sy,sr);sg.addColorStop(0,`rgba(110,75,35,${r(.05,.14)})`);sg.addColorStop(1,'rgba(110,75,35,0)');x.fillStyle=sg;x.fillRect(sx-sr,sy-sr,sr*2,sr*2)}
  for(let i=0;i<5;i++){const sx=r(.1,.9)*S,sy=r(.1,.9)*S,sr=r(14,30)*u;x.strokeStyle=`rgba(100,65,30,${r(.08,.16)})`;x.lineWidth=r(1.5,3)*u;x.beginPath();x.arc(sx,sy,sr,r(0,1),r(4,6.3));x.stroke()}/* marca de caneca */
  for(let i=0;i<5000;i++){x.fillStyle=R()<.5?'rgba(60,40,20,.07)':'rgba(255,250,235,.08)';x.fillRect(r(0,S),r(0,S),u*r(.6,1.6),u*r(.6,1.6))}
  /* dobras do papel */
  for(const[a,b,cc,d]of[[S/2,0,S/2,S],[0,S/2,S,S/2],[S/3,0,S/3,S]]){x.strokeStyle='rgba(90,60,30,.16)';x.lineWidth=2*u;x.beginPath();x.moveTo(a,b);x.lineTo(cc,d);x.stroke();
    x.strokeStyle='rgba(255,248,225,.18)';x.lineWidth=1.2*u;x.beginPath();x.moveTo(a+2*u,b+(a===cc?0:2*u));x.lineTo(cc+2*u,d+(a===cc?0:2*u));x.stroke()}
  /* tinta: traço tremido */
  const ink='rgba(48,32,20,',wob=(pts,w,col,close)=>{x.strokeStyle=col;x.lineWidth=w;x.lineJoin=x.lineCap='round';x.beginPath();pts.forEach(([a,b],i)=>{const q=[a+r(-.8,.8)*u,b+r(-.8,.8)*u];i?x.lineTo(...q):x.moveTo(...q)});if(close)x.closePath();x.stroke()};
  const line=(x0,y0,x1,y1,w,col)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/(8*u))),pts=[];for(let i=0;i<=n;i++)pts.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);wob(pts,w,col)};
  const rect=(x0,y0,w,h,lw,hatch)=>{line(x0,y0,x0+w,y0,lw,ink+'.85)');line(x0+w,y0,x0+w,y0+h,lw,ink+'.85)');line(x0+w,y0+h,x0,y0+h,lw,ink+'.85)');line(x0,y0+h,x0,y0,lw,ink+'.85)');
    if(hatch){x.save();x.beginPath();x.rect(x0,y0,w,h);x.clip();x.strokeStyle=ink+'.35)';x.lineWidth=1*u;for(let t=-h;t<w;t+=4*u){x.beginPath();x.moveTo(x0+t,y0+h);x.lineTo(x0+t+h,y0);x.stroke()}x.restore()}};
  /* morros na borda do vale: tracinhos de relevo */
  for(let a=0;a<6.28;a+=.045){const rr=MAPR*k*r(.97,1.03),l=r(6,13)*u;x.strokeStyle=ink+'.45)';x.lineWidth=1.3*u;x.beginPath();x.moveTo(S/2+Math.cos(a)*rr,S/2+Math.sin(a)*rr);x.lineTo(S/2+Math.cos(a)*(rr+l),S/2+Math.sin(a)*(rr+l));x.stroke()}
  /* árvores: tufos de tinta */
  for(const t of trees){if(Math.hypot(t.x,t.z)>MAPR-2||R()<.35)continue;const tx=X(t.x),tz=Z(t.z),s=r(2.2,3.6)*u;x.strokeStyle=ink+'.32)';x.lineWidth=1*u;x.beginPath();x.moveTo(tx-s,tz+s*.6);x.lineTo(tx,tz-s);x.lineTo(tx+s,tz+s*.6);x.stroke()}
  /* milharal: hachura */
  rect(X(CORN.x0),Z(CORN.z0),(CORN.x1-CORN.x0)*k,(CORN.z1-CORN.z0)*k,1.2*u,false);x.save();x.beginPath();x.rect(X(CORN.x0),Z(CORN.z0),(CORN.x1-CORN.x0)*k,(CORN.z1-CORN.z0)*k);x.clip();
  x.strokeStyle='rgba(90,80,30,.45)';x.lineWidth=1*u;for(let yy=Z(CORN.z0);yy<Z(CORN.z1);yy+=3.5*u){x.beginPath();x.moveTo(X(CORN.x0),yy);x.lineTo(X(CORN.x1),yy+r(-1,1)*u);x.stroke()}x.restore();
  /* riacho: duas linhas onduladas azuladas */
  for(const off of[-1.4,1.4]){const pts=[];for(let i=0;i<CREEK.length-1;i++){const[a,b]=CREEK[i],[c2,d]=CREEK[i+1];for(let t=0;t<1;t+=.1){const xx=a+(c2-a)*t,zz=b+(d-b)*t;if(Math.hypot(xx,zz)<MAPR-2)pts.push([X(xx),Z(zz+off)+Math.sin((xx)*.4)*1.2*u])}}wob(pts,1.6*u,'rgba(45,70,95,.75)')}
  /* estrada: duas linhas */
  const rx=Math.sqrt(Math.max(0,(MAPR-2)**2-ROADZ**2));for(const off of[-2.6,2.6])line(X(-rx),Z(ROADZ+off),X(rx),Z(ROADZ+off),1.8*u,ink+'.8)');
  /* trilhas: pontilhado */
  x.fillStyle=ink+'.45)';PATHPTS.forEach((p,i)=>{if(i%2===0){x.beginPath();x.arc(X(p.x),Z(p.z),1.1*u,0,7);x.fill()}});
  /* construções */
  x.font=`700 ${Math.round(17*u)}px Caveat, cursive`;x.textAlign='center';x.fillStyle=ink+'.92)';
  for(const b of BUILDS){rect(X(b.lx),Z(Math.min(b.fz,b.bz)),b.w*k,b.d*k,1.8*u,true);for(const w of(b.wings||[]))rect(X(w.x-w.w/2),Z(w.z-w.d/2),w.w*k,w.d*k,1.4*u,true);
    x.save();x.translate(X(b.x),b.out<0?Z(b.bz)+18*u:Z(b.bz)-9*u);x.rotate(r(-.06,.06));x.fillText(b.name,0,0);x.restore()}
  rect(X(TOWER.x-3),Z(TOWER.z-3),6*k,6*k,1.4*u,false);line(X(TOWER.x-3),Z(TOWER.z-3),X(TOWER.x+3),Z(TOWER.z+3),1.2*u,ink+'.7)');line(X(TOWER.x+3),Z(TOWER.z-3),X(TOWER.x-3),Z(TOWER.z+3),1.2*u,ink+'.7)');
  x.fillText('caixa d\'água',X(TOWER.x),Z(TOWER.z)+16*u);
  /* acampamento: barraquinha */
  {const cx0=X(CAMP.x+1.6),cz0=Z(CAMP.z+1.2),s=6*u;wob([[cx0-s,cz0+s*.6],[cx0,cz0-s],[cx0+s,cz0+s*.6]],1.6*u,ink+'.85)',true);x.fillText('acampamento',X(CAMP.x),Z(CAMP.z)+20*u)}
  /* carro: desenho pequeno com um X vermelho de tinta */
  rect(X(CARX-2.2),Z(ROADZ-1),4.4*k,2*k,1.6*u,false);
  x.strokeStyle='rgba(140,30,20,.85)';x.lineWidth=2.4*u;const cxp=X(CARX),czp=Z(ROADZ);x.beginPath();x.moveTo(cxp-7*u,czp-7*u);x.lineTo(cxp+7*u,czp+7*u);x.moveTo(cxp+7*u,czp-7*u);x.lineTo(cxp-7*u,czp+7*u);x.stroke();
  x.fillStyle='rgba(120,30,20,.9)';x.fillText('carro',cxp,czp+22*u);
  /* rosa dos ventos */
  {const ox=S*.83,oy=S*.17,s=26*u;x.strokeStyle=ink+'.8)';x.lineWidth=1.4*u;x.beginPath();x.arc(ox,oy,s*.55,0,7);x.stroke();
   for(let i=0;i<4;i++){const a=i*Math.PI/2-Math.PI/2;x.beginPath();x.moveTo(ox+Math.cos(a)*s,oy+Math.sin(a)*s);x.lineTo(ox+Math.cos(a+.25)*s*.3,oy+Math.sin(a+.25)*s*.3);x.lineTo(ox+Math.cos(a-.25)*s*.3,oy+Math.sin(a-.25)*s*.3);x.closePath();x.fillStyle=i===0?ink+'.9)':ink+'.35)';x.fill();x.stroke()}
   x.fillStyle=ink+'.9)';x.font=`700 ${Math.round(20*u)}px "IM Fell English", serif`;x.fillText('N',ox,oy-s-6*u)}
  /* borda queimada */
  const vg=x.createRadialGradient(S/2,S/2,S*.38,S/2,S/2,S*.62);vg.addColorStop(0,'rgba(60,35,10,0)');vg.addColorStop(1,'rgba(60,35,10,.45)');x.fillStyle=vg;x.fillRect(0,0,S,S);
  x.restore();
  x.strokeStyle='rgba(70,45,20,.6)';x.lineWidth=1.2*u;tear();x.stroke();
  return c}
function drawMap(){
  const c=$('map'),r=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2),S=Math.round(r.width*dpr);
  if(c.width!==S){c.width=c.height=S}
  if(!paperC||paperS!==S){const ready=!document.fonts||document.fonts.check('700 16px Caveat');paperC=paperLayer(S);paperS=ready?S:-1}
  const x=c.getContext('2d'),k=S/(MAPR*2.5),X=v=>S/2+v*k,Z=v=>S/2+v*k,u=S/600,ink='rgba(48,32,20,';
  x.clearRect(0,0,S,S);x.drawImage(paperC,0,0);
  /* itens vistos antes da hora: letra circulada à mão (G gasolina, B bateria, C chave) */
  x.font=`700 ${Math.round(17*u)}px Caveat, cursive`;x.textAlign='center';x.textBaseline='middle';
  for(const p of P.spot||[]){if(p.taken)continue;const q=itemPos(p),mx=X(q.x),mz=Z(q.z),col=p.type==='can'?'rgba(170,95,20,.95)':p.type==='carbat'?'rgba(40,80,140,.95)':'rgba(130,110,20,.95)';
    x.strokeStyle=col;x.lineWidth=2*u;x.beginPath();x.ellipse(mx,mz,10*u,9*u,.3,0,6.0);x.stroke();x.fillStyle=col;x.fillText(p.type==='can'?'G':p.type==='carbat'?'B':'C',mx,mz+1*u)}
  x.textBaseline='alphabetic';
  /* você: seta de tinta vermelha */
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),a=Math.atan2(fz,fx),px=X(P.x),pz=Z(P.z),L=13*u;
  x.fillStyle='rgba(150,25,15,.95)';x.beginPath();x.moveTo(px+Math.cos(a)*L,pz+Math.sin(a)*L);x.lineTo(px+Math.cos(a+2.5)*L*.7,pz+Math.sin(a+2.5)*L*.7);x.lineTo(px+Math.cos(a)*L*-.2,pz+Math.sin(a)*L*-.2);x.lineTo(px+Math.cos(a-2.5)*L*.7,pz+Math.sin(a-2.5)*L*.7);x.closePath();x.fill();
  x.font=`700 ${Math.round(15*u)}px Caveat, cursive`;x.fillText('você',px,pz+24*u);
  x.fillStyle=ink+'.7)';x.textAlign='right';x.font=`${Math.round(15*u)}px Caveat, cursive`;x.fillText(isTouch?'toque em MAPA para fechar':'M para fechar',S*.92,S*.93);
}
