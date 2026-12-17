/* procedural textures (grayscale detail, tinted by each material's color) */
const TEX=(()=>{
  const R=Math.random,an=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const mk=(draw,rep,S=256)=>{const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');draw(x,S);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=an;if(rep)t.repeat.set(rep[0],rep[1]);return t};
  const g=l=>`rgb(${l|0},${l|0},${l|0})`;
  const base=(x,S,l)=>{x.fillStyle=g(l);x.fillRect(0,0,S,S)};
  const speck=(x,S,n,a,b,sz=1)=>{for(let i=0;i<n;i++){x.fillStyle=g(a+R()*(b-a));x.fillRect(R()*S,R()*S,sz,sz)}};
  const blobs=(x,S,n,a,b,r0,r1,al)=>{for(let i=0;i<n;i++){const px=R()*S,py=R()*S,r=r0+R()*(r1-r0);
    for(const ox of[-S,0,S])for(const oy of[-S,0,S]){const gr=x.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,r);const l=a+R()*(b-a);
      gr.addColorStop(0,`rgba(${l|0},${l|0},${l|0},${al})`);gr.addColorStop(1,`rgba(${l|0},${l|0},${l|0},0)`);x.fillStyle=gr;x.fillRect(px+ox-r,py+oy-r,r*2,r*2)}}};
  const strokes=(x,S,n,a,b,len,ang,jit,w=1)=>{x.lineCap='round';for(let i=0;i<n;i++){const px=R()*S,py=R()*S,an2=ang+(R()-.5)*jit,L=len*(.5+R());
    x.strokeStyle=g(a+R()*(b-a));x.lineWidth=w*(.5+R());x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an2)*L,py+Math.sin(an2)*L);x.stroke()}};
  return{
    /* tábuas: tom diferente por tábua, veio ondulado, nós com anéis, pregos, frestas escuras com borda clara e manchas de umidade */
    planks:mk((x,S)=>{const n=5,ph=S/n;
      for(let p=0;p<n;p++){const y0=p*ph,l=185+R()*55;x.fillStyle=g(l);x.fillRect(0,y0,S,ph);
        const cut=R()*S;
        for(let k=0;k<70;k++){const y=y0+3+R()*(ph-6),a=.05+R()*.18,amp=1+R()*3,fr=1+R()*3;x.strokeStyle=`rgba(60,60,60,${a})`;x.lineWidth=.3+R()*1.3;
          x.beginPath();for(let t=0;t<=S;t+=8){const yy=y+Math.sin(t/S*Math.PI*2*fr+k)*amp;t?x.lineTo(t,yy):x.moveTo(t,yy)}x.stroke()}
        for(let k=0;k<(R()<.7?1+(R()*2|0):0);k++){const kx=R()*S,ky=y0+ph*(.3+R()*.4);for(let r=10;r>0;r-=2){x.strokeStyle=`rgba(50,50,50,${.12+.05*(10-r)/2})`;x.lineWidth=1;x.beginPath();x.ellipse(kx,ky,r*1.8,r*.55,0,0,7);x.stroke()}
          x.fillStyle='rgba(30,30,30,.7)';x.beginPath();x.ellipse(kx,ky,4,1.6,0,0,7);x.fill()}
        for(let k=0;k<3;k++){const sx=R()*S,sw=40+R()*90,gr=x.createLinearGradient(0,y0,0,y0+ph);gr.addColorStop(0,`rgba(70,70,70,${R()*.18})`);gr.addColorStop(1,'rgba(70,70,70,0)');x.fillStyle=gr;x.fillRect(sx,y0,sw,ph)}
        x.fillStyle='rgba(10,10,10,.95)';x.fillRect(0,y0,S,3);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,y0+3,S,1.5);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,y0+ph-3,S,3);
        x.fillStyle='rgba(10,10,10,.9)';x.fillRect(cut,y0,3,ph);x.fillStyle='rgba(255,255,255,.15)';x.fillRect(cut+3,y0,1.5,ph);
        for(const nx of[cut-8,cut+11])for(const ny of[y0+ph*.3,y0+ph*.7]){x.fillStyle='rgba(20,20,20,.85)';x.beginPath();x.arc(nx,ny,2.2,0,7);x.fill();x.fillStyle='rgba(120,90,60,.35)';x.beginPath();x.arc(nx,ny+2.5,3,0,7);x.fill()}}
      speck(x,S,6000,110,255)},null,512),
    /* casca: sulcos verticais fundos e placas, com musgo e líquen */
    bark:mk((x,S)=>{base(x,S,170);
      for(let k=0;k<26;k++){let px=R()*S;const w=3+R()*6;x.strokeStyle=g(40+R()*30);x.lineWidth=w;x.beginPath();x.moveTo(px,0);for(let y=0;y<=S;y+=16){px+=(R()-.5)*10;x.lineTo(px,y)}x.stroke();
        x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1.2;x.beginPath();x.moveTo(px+w/2+1,0);x.lineTo(px+w/2+1,S);x.stroke()}
      strokes(x,S,1400,90,200,30,Math.PI/2,.18,2);for(let k=0;k<60;k++){x.strokeStyle=`rgba(30,30,30,.5)`;x.lineWidth=1.5;const px=R()*S,py=R()*S;x.beginPath();x.moveTo(px,py);x.lineTo(px+8+R()*14,py+(R()-.5)*3);x.stroke()}
      blobs(x,S,14,200,250,8,26,.35);speck(x,S,5000,80,240,1.5)},[2,5],512),
    needles:mk((x,S)=>{base(x,S,165);strokes(x,S,7000,70,255,10,0,7,1.1);blobs(x,S,20,70,120,30,70,.35);strokes(x,S,1500,200,255,6,0,7,.8)},[3,2],512),
    /* chão: terra com folhas secas, gravetos, tufos de grama e pedrinhas */
    ground:mk((x,S)=>{base(x,S,185);blobs(x,S,40,110,255,25,80,.45);
      for(let k=0;k<1400;k++){const px=R()*S,py=R()*S,l=110+R()*140;x.save();x.translate(px,py);x.rotate(R()*7);x.fillStyle=`rgba(${l|0},${l|0},${l|0},.75)`;x.beginPath();x.ellipse(0,0,2+R()*4,1+R()*1.6,0,0,7);x.fill();
        x.strokeStyle='rgba(40,40,40,.35)';x.lineWidth=.5;x.beginPath();x.moveTo(-4,0);x.lineTo(4,0);x.stroke();x.restore()}
      strokes(x,S,260,60,120,16,0,7,1.3);
      for(let k=0;k<160;k++){const px=R()*S,py=R()*S;for(let b=0;b<7;b++){x.strokeStyle=g(170+R()*85);x.lineWidth=.9;x.beginPath();x.moveTo(px,py);x.lineTo(px+(R()-.5)*8,py-5-R()*9);x.stroke()}}
      for(let k=0;k<500;k++){const px=R()*S,py=R()*S,r=.8+R()*2;x.fillStyle=g(150+R()*100);x.beginPath();x.arc(px,py,r,0,7);x.fill();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(px+.6,py+.8,r,0,7);x.fill()}
      speck(x,S,9000,80,255,1.3)},[90,90],512),
    asphalt:mk((x,S)=>{base(x,S,200);speck(x,S,30000,110,255,1.6);blobs(x,S,14,140,190,20,60,.4);
      for(let i=0;i<4;i++){x.fillStyle=g(150+R()*30);const px=R()*S,py=R()*S;x.fillRect(px,py,30+R()*70,20+R()*40)}
      x.strokeStyle='rgba(35,35,35,.7)';for(let i=0;i<9;i++){let px=R()*S,py=R()*S;x.lineWidth=1+R()*1.5;x.beginPath();x.moveTo(px,py);for(let k=0;k<10;k++){px+=(R()-.5)*40;py+=(R()-.5)*40;x.lineTo(px,py)}x.stroke()}},[40,1.5],512),
    /* pedra: blocos irregulares com rejunte escuro e volume nas bordas */
    stone:mk((x,S)=>{base(x,S,95);let y=0;
      while(y<S){const h=34+R()*40;let xx=-R()*40;while(xx<S){const w=46+R()*70,l=150+R()*90,r=8;
          for(const oy of[0,S])for(const ox of[0,S]){const X0=xx+3-ox*0,Y0=y+3+0;x.fillStyle=g(l);x.beginPath();x.moveTo(X0+r,Y0);x.lineTo(X0+w-6-r,Y0+R()*3);x.quadraticCurveTo(X0+w-6,Y0,X0+w-6,Y0+r);x.lineTo(X0+w-6+R()*3,Y0+h-6-r);
            x.quadraticCurveTo(X0+w-6,Y0+h-6,X0+w-6-r,Y0+h-6);x.lineTo(X0+r,Y0+h-6);x.quadraticCurveTo(X0,Y0+h-6,X0,Y0+h-6-r);x.lineTo(X0,Y0+r);x.quadraticCurveTo(X0,Y0,X0+r,Y0);x.fill();
            const gr=x.createLinearGradient(X0,Y0,X0+w,Y0+h);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=gr;x.fill();break}
          xx+=w}y+=h}
      blobs(x,S,26,90,220,15,50,.3);speck(x,S,3500,90,190,1.2)},null,512),
    plaster:mk((x,S)=>{base(x,S,222);blobs(x,S,30,140,215,25,90,.35);speck(x,S,8000,160,255);
      for(let i=0;i<10;i++){const px=R()*S;const gr=x.createLinearGradient(0,0,0,S);gr.addColorStop(0,'rgba(80,80,80,.4)');gr.addColorStop(1,'rgba(80,80,80,0)');x.fillStyle=gr;x.fillRect(px,0,3+R()*10,S*(.3+R()*.6))}
      x.strokeStyle='rgba(60,60,60,.55)';for(let i=0;i<6;i++){let px=R()*S,py=R()*S;x.lineWidth=.8;x.beginPath();x.moveTo(px,py);for(let k=0;k<7;k++){px+=(R()-.5)*30;py+=R()*20;x.lineTo(px,py)}x.stroke()}
      for(let i=0;i<4;i++){const px=R()*S,py=R()*S,w=20+R()*40,h=14+R()*30;x.fillStyle='rgba(110,100,90,.6)';x.fillRect(px,py,w,h);x.strokeStyle='rgba(40,40,40,.5)';x.strokeRect(px,py,w,h)}},null,512),
    hay:mk((x,S)=>{base(x,S,170);strokes(x,S,6000,90,255,22,0,Math.PI*2,1.3);strokes(x,S,1500,40,90,14,0,7,1)},null,512),
    fur:mk((x,S)=>{base(x,S,170);strokes(x,S,3200,70,255,9,Math.PI/2,.9,1.3)},[2,2]),
    cloth:mk((x,S)=>{base(x,S,200);for(let i=0;i<S;i+=4){x.fillStyle=`rgba(255,255,255,${.06+R()*.06})`;x.fillRect(i,0,2,S);x.fillStyle=`rgba(0,0,0,${.1+R()*.08})`;x.fillRect(0,i,S,2)}
      blobs(x,S,10,120,190,20,60,.25);speck(x,S,3000,140,255)},null,512),
  };
})();
function uvBox(gm,w,h,d,t){const uv=gm.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*D[f][0]/t,uv.getY(k)*D[f][1]/t)}uv.needsUpdate=true;return gm}
