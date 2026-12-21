/* VEGETAÇÃO RASTEIRA: samambaia, capim e galhada seca. É só cenário: não esconde ninguém nem barra o caminho, e fica
   bem mais baixa e rala que a moita, para não ser confundida com esconderijo. Vem depois dos itens, para não nascer em cima deles. */
{
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)};
/* samambaia: cada folha é uma nervura com folíolos que diminuem até a ponta (base embaixo) */
const fernT=tex(64,128,x=>{x.strokeStyle='#5d7446';x.lineWidth=2.5;x.beginPath();x.moveTo(32,128);x.lineTo(32,4);x.stroke();
  for(let i=0;i<20;i++){const y=120-i*5.8,L=29*Math.sin(Math.PI*Math.min(1,.2+(1-i/20)*.75))*(i<2?.6:1);for(const s of[-1,1]){x.fillStyle=`rgb(${82+rand(-12,12)|0},${108+rand(-14,14)|0},${64+rand(-8,8)|0})`;
    x.beginPath();x.moveTo(32,y+2.4);x.quadraticCurveTo(32+s*L*.6,y+2,32+s*L,y-7);x.quadraticCurveTo(32+s*L*.5,y-5,32,y-2.4);x.fill()}}});
const grassT=tex(128,128,x=>{for(let i=0;i<34;i++){const b=64+rand(-30,30),t=b+rand(-34,34),h=rand(50,122),w=rand(2,3.6);x.fillStyle=`rgb(${100+rand(-18,22)|0},${104+rand(-16,16)|0},${64+rand(-12,10)|0})`;
    x.beginPath();x.moveTo(b-w,128);x.quadraticCurveTo(b,128-h*.6,t,128-h);x.quadraticCurveTo(b+w*1.2,128-h*.55,b+w,128);x.fill()}});
const twigT=tex(128,128,x=>{x.strokeStyle='#6b5a48';x.lineCap='round';const br=(a,b,ang,L,w)=>{const c=a+Math.cos(ang)*L,d=b+Math.sin(ang)*L;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();
    if(w>1.4)for(let i=0;i<2;i++)br(a+(c-a)*rand(.5,1),b+(d-b)*rand(.5,1),ang+rand(-.75,.75),L*rand(.6,.8),w*.72)};
  for(let i=0;i<6;i++)br(64+rand(-8,8),128,-Math.PI/2+rand(-.7,.7),rand(32,42),rand(3.4,4.6))});
/* n cartões em volta do centro, nascendo a "off" do meio e tombados "lean" rad para fora */
const cards=(n,w,h,off,lean)=>{const P_=[],U=[],N=[],I=[],v=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),X=new THREE.Vector3(1,0,0);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*(off?2:1)+(off?(i%2)*.2:0),b=i*4,ln=lean*(off&&i%2?.65:1);
    for(const[sx,sy]of[[-1,0],[1,0],[1,1],[-1,1]]){v.set(sx*w/2,sy*h,0).applyAxisAngle(X,ln);v.z+=off;v.applyAxisAngle(Y,a);P_.push(v.x,v.y,v.z);U.push((sx+1)/2,sy);
      v.set(0,0,1).applyAxisAngle(X,ln).applyAxisAngle(Y,a);N.push(v.x,v.y,v.z)}
    I.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g};
const mat=(map,color)=>new THREE.MeshLambertMaterial({map,color,alphaTest:.35,side:THREE.DoubleSide});
const q=new THREE.Quaternion(),e=new THREE.Euler(),F=[],G=[],D=[];
const free=(x,z,m)=>Math.hypot(x,z)<MAPR+6&&!nearBuild(x,z,m)&&Math.abs(z-ROADZ)>3.9&&Math.hypot(x-CARX,z-ROADZ)>4.5&&creekNear(x,z).d>CRW*.75
  &&!SOLIDS.some(o=>Math.abs(o.x-x)<o.hx+.35&&Math.abs(o.z-z)<o.hz+.35)&&!pickups.some(p=>Math.hypot(p.x-x,p.z-z)<1)&&!BOXES.some(b=>Math.hypot(b.g.position.x-x,b.g.position.z-z)<1)
  &&!bushes.some(b=>Math.hypot(b.x-x,b.z-z)<1)&&!CLOSETS.some(c=>Math.hypot(c.x-x,c.z-z)<2.4)&&!near(x,z).some(t=>Math.hypot(t.x-x,t.z-z)<t.r+.1);
const put=(L,x,z,s,sy)=>{e.set(rand(-.1,.1),rand(0,6.28),rand(-.1,.1));q.setFromEuler(e);L.push({x,z,m:new THREE.Matrix4().compose(new THREE.Vector3(x,groundY(x,z)-.03,z),q,new THREE.Vector3(s,s*sy,s))})};
/* nasce em touceiras: um centro e vários pés em volta */
const patch=(L,total,k,R,s0,s1,m)=>{for(let i=0;i<total*3&&L.length<total;i++){const a=rand(0,6.28),r=Math.sqrt(Math.random())*(MAPR+4),cx=Math.cos(a)*r,cz=Math.sin(a)*r;if(Math.random()>grove(cx,cz))continue;
  for(let j=0;j<k;j++){const b=rand(0,6.28),d=R*Math.sqrt(Math.random()),x=cx+Math.cos(b)*d,z=cz+Math.sin(b)*d;if(free(x,z,m))put(L,x,z,rand(s0,s1),rand(.85,1.15))}}};
patch(F,Math.round(1500*WS*WS),5,2.4,.7,1.25,.5);patch(G,Math.round(3000*WS*WS),7,2,.7,1.3,.1);patch(D,Math.round(150*WS*WS),2,1.6,.8,1.4,.9);
chunked(cards(7,.3,.68,.05,.95),mat(fernT,0x39482f),F,1.2,24,true);
chunked(cards(3,.6,.42,0,0),mat(grassT,0x454736),G,1,20,true);
chunked(cards(3,1,.95,0,0),mat(twigT,0x4c4640),D,1.6,24,true);
}
