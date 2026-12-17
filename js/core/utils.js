const $=id=>document.getElementById(id);
const isTouch=false,noMouse=matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches;
const rand=(a,b)=>a+Math.random()*(b-a);
const ROADZ=-14,CARX=-6,MAPR=56,FUELNEED=100;
/* riacho ao norte: linha do leito; o terreno afunda em volta dele */
const CREEK=[[-48,27],[-36,30.5],[-24,32],[-12,28.5],[-2,30.6],[10,30.6],[22,34],[34,31],[48,33]];
function creekNear(x,z){return z<23||z>40?{d:99}:creekAt(x,z)}/* só na faixa do leito (terreno, passos molhados) */
function creekAt(x,z){let best={d:1e9};/* ponto mais próximo do riacho, de qualquer lugar do mapa */
  for(let i=0;i<CREEK.length-1;i++){const[ax,az]=CREEK[i],[bx,bz]=CREEK[i+1],vx=bx-ax,vz=bz-az,L2=vx*vx+vz*vz;let t=((x-ax)*vx+(z-az)*vz)/L2;t=Math.max(0,Math.min(1,t));
    const px=ax+vx*t,pz=az+vz*t,d=Math.hypot(x-px,z-pz);if(d<best.d)best={d,x:px,z:pz,tx:vx/Math.sqrt(L2),tz:vz/Math.sqrt(L2)}}return best}
const CRW=3.2,CREEKR=MAPR-3.6;/* largura do leito e até que distância do centro do mapa o riacho tem água */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
