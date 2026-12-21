/* navigation grid + A* for the werewolf */
const NG={c:.5,o:-(MAPR+1),n:0,g:null};
function cellOf(x,z){const i=Math.floor((x-NG.o)/NG.c),j=Math.floor((z-NG.o)/NG.c);return(i<0||j<0||i>=NG.n||j>=NG.n)?-1:i*NG.n+j}
function cellPos(k){const i=Math.floor(k/NG.n),j=k%NG.n;return{x:NG.o+(i+.5)*NG.c,z:NG.o+(j+.5)*NG.c}}
/* portas fechadas custam caro (30 m): ele contorna a casa em vez de arrombar portas só para cortar caminho, mas entra se for lá que quer ir */
const DOORCOST=60;let doorCells=[];
function markDoors(){if(!NG.d||NG.d.length!==NG.g.length){NG.d=new Uint8Array(NG.g.length);doorCells=[]}for(const k of doorCells)NG.d[k]=0;doorCells=[];
  for(const D of DOORS){if(D.open)continue;const b=D.box;for(let x=b.x-b.hx;x<=b.x+b.hx+1e-6;x+=.15)for(let z=b.z-b.hz;z<=b.z+b.hz+1e-6;z+=.15){const k=cellOf(x,z);if(k>=0&&!NG.d[k]){NG.d[k]=1;doorCells.push(k)}}}}
function buildNav(){
  /* a grade considera as folhas abertas e ignora as portas fechadas, seja qual for o estado delas agora */
  const dbox=new Set(DOORS.map(d=>d.box)),walls=SOLIDS.filter(o=>!dbox.has(o));for(const d of DOORS)for(const o of d.obox)if(!walls.includes(o))walls.push(o);
  const c=NG.c,n=NG.n=Math.ceil((MAPR+1)*2/c),g=NG.g=new Uint8Array(n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=NG.o+(i+.5)*c,z=NG.o+(j+.5)*c;let b=Math.hypot(x,z)>MAPR-.6;
    if(!b)for(const w of walls)if(w.bot===undefined&&Math.abs(x-w.x)<w.hx+.42&&Math.abs(z-w.z)<w.hz+.42){b=true;break}
    if(!b)for(const t of near(x,z))if(Math.hypot(t.x-x,t.z-z)<t.r+.45){b=true;break}
    g[i*n+j]=b?1:0}
  for(const G of NAVGAPS){const ax=G.ax==='x',h=G.len/2-.3;for(let a=-h;a<=h+1e-6;a+=c/2)for(let b=-1.1;b<=1.1;b+=c/2){const k=cellOf(G.x+(ax?a:b),G.z+(ax?b:a));if(k>=0)g[k]=0}}
}
const AS={};
function nearestFree(k){if(k<0)return -1;if(!NG.g[k])return k;const n=NG.n,i0=Math.floor(k/n),j0=k%n;
  for(let r=1;r<8;r++)for(let di=-r;di<=r;di++)for(let dj=-r;dj<=r;dj++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;const i=i0+di,j=j0+dj;if(i<0||j<0||i>=n||j>=n)continue;const q=i*n+j;if(!NG.g[q])return q}
  return -1}
function lineFree(a,b){const d=Math.hypot(b.x-a.x,b.z-a.z),m=Math.ceil(d/.2);for(let i=1;i<m;i++){const k=cellOf(a.x+(b.x-a.x)*i/m,a.z+(b.z-a.z)*i/m);if(k<0||NG.g[k]||NG.d[k])return false}return true}
function findPath(sx,sz,tx,tz){
  markDoors();const n=NG.n,N=n*n,g=NG.g;let s=nearestFree(cellOf(sx,sz)),t=nearestFree(cellOf(tx,tz));if(s<0||t<0)return null;
  /* destino dentro de uma casa: procura de lá para cá. Assim ele esgota o interior, paga a porta fechada uma vez e segue direto;
     no sentido normal varreria o mapa inteiro antes de aceitar o custo da porta e estouraria o limite de passos */
  const back=inB(tx,tz)>=0;if(back)[s,t]=[t,s];
  if(!AS.gs){AS.gs=new Float32Array(N);AS.came=new Int32Array(N);AS.stamp=new Int32Array(N);AS.closed=new Int32Array(N);AS.run=0}
  const run=++AS.run,gs=AS.gs,came=AS.came,st=AS.stamp,cl=AS.closed,ti=Math.floor(t/n),tj=t%n;
  /* heurística com peso 1.2: rota até 20% mais longa no pior caso, em troca de varrer bem menos células (sem engasgo em rotas longas) */
  const h=k=>{const di=Math.abs(Math.floor(k/n)-ti),dj=Math.abs(k%n-tj);return 1.2*(Math.max(di,dj)+.414*Math.min(di,dj))};
  const heap=[];const push=(f,k)=>{heap.push([f,k]);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top};
  st[s]=run;gs[s]=0;came[s]=-1;push(h(s),s);let it=0,found=false;
  while(heap.length&&it++<60000){const[,k]=pop();if(cl[k]===run)continue;cl[k]=run;if(k===t){found=true;break}
    const i=Math.floor(k/n),j=k%n;
    for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const a=i+di,b=j+dj;if(a<0||b<0||a>=n||b>=n)continue;const q=a*n+b;if(g[q]||cl[q]===run)continue;
      if(di&&dj&&(g[i*n+b]||g[a*n+j]))continue;const ng=gs[k]+(di&&dj?1.414:1)+(NG.d[q]&&!NG.d[k]?DOORCOST:0);
      if(st[q]!==run||ng<gs[q]){st[q]=run;gs[q]=ng;came[q]=k;push(ng+h(q),q)}}}
  if(!found)return null;
  const pts=[];for(let k=t;k!==-1;k=came[k])pts.push(cellPos(k));if(!back)pts.reverse();
  const out=[];let a={x:sx,z:sz};let i=0;
  while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!lineFree(a,pts[j]))j--;out.push(pts[j]);a=pts[j];i=j}
  if(!out.length)out.push({x:tx,z:tz});
  const last=out[out.length-1];if(Math.hypot(last.x-tx,last.z-tz)<.8&&lineFree(last,{x:tx,z:tz}))out[out.length-1]={x:tx,z:tz};
  return out;
}
buildNav();
for(const B of BUILDS)B.wins=WINS.filter(w=>[B,...(B.wings||[])].some(r=>Math.abs(w.x-r.x)<=r.w/2+.3&&Math.abs(w.z-r.z)<=r.d/2+.3));
const sealed=B=>!!(B&&B.dr&&B.extDoors.every(d=>!d.open)&&B.wins.every(w=>!w.open));
