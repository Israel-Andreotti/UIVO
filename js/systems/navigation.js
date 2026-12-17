/* navigation grid + A* for the werewolf */
const NG={c:.5,o:-(MAPR+1),n:0,g:null};
function cellOf(x,z){const i=Math.floor((x-NG.o)/NG.c),j=Math.floor((z-NG.o)/NG.c);return(i<0||j<0||i>=NG.n||j>=NG.n)?-1:i*NG.n+j}
function cellPos(k){const i=Math.floor(k/NG.n),j=k%NG.n;return{x:NG.o+(i+.5)*NG.c,z:NG.o+(j+.5)*NG.c}}
function buildNav(){
  const c=NG.c,n=NG.n=Math.ceil((MAPR+1)*2/c),g=NG.g=new Uint8Array(n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=NG.o+(i+.5)*c,z=NG.o+(j+.5)*c;let b=Math.hypot(x,z)>MAPR-.6;
    if(!b)for(const w of SOLIDS)if(w.bot===undefined&&Math.abs(x-w.x)<w.hx+.42&&Math.abs(z-w.z)<w.hz+.42){b=true;break}
    if(!b)for(const t of near(x,z))if(Math.hypot(t.x-x,t.z-z)<t.r+.45){b=true;break}
    g[i*n+j]=b?1:0}
  for(const G of NAVGAPS){const ax=G.ax==='x',h=G.len/2-.3;for(let a=-h;a<=h+1e-6;a+=c/2)for(let b=-1.1;b<=1.1;b+=c/2){const k=cellOf(G.x+(ax?a:b),G.z+(ax?b:a));if(k>=0)g[k]=0}}
}
const AS={};
function nearestFree(k){if(k<0)return -1;if(!NG.g[k])return k;const n=NG.n,i0=Math.floor(k/n),j0=k%n;
  for(let r=1;r<8;r++)for(let di=-r;di<=r;di++)for(let dj=-r;dj<=r;dj++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;const i=i0+di,j=j0+dj;if(i<0||j<0||i>=n||j>=n)continue;const q=i*n+j;if(!NG.g[q])return q}
  return -1}
function lineFree(a,b){const d=Math.hypot(b.x-a.x,b.z-a.z),m=Math.ceil(d/.2);for(let i=1;i<m;i++){const k=cellOf(a.x+(b.x-a.x)*i/m,a.z+(b.z-a.z)*i/m);if(k<0||NG.g[k])return false}return true}
function findPath(sx,sz,tx,tz){
  const n=NG.n,N=n*n,g=NG.g;let s=nearestFree(cellOf(sx,sz)),t=nearestFree(cellOf(tx,tz));if(s<0||t<0)return null;
  if(!AS.gs){AS.gs=new Float32Array(N);AS.came=new Int32Array(N);AS.stamp=new Int32Array(N);AS.closed=new Int32Array(N);AS.run=0}
  const run=++AS.run,gs=AS.gs,came=AS.came,st=AS.stamp,cl=AS.closed,ti=Math.floor(t/n),tj=t%n;
  const h=k=>{const di=Math.abs(Math.floor(k/n)-ti),dj=Math.abs(k%n-tj);return Math.max(di,dj)+.414*Math.min(di,dj)};
  const heap=[];const push=(f,k)=>{heap.push([f,k]);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top};
  st[s]=run;gs[s]=0;came[s]=-1;push(h(s),s);let it=0,found=false;
  while(heap.length&&it++<25000){const[,k]=pop();if(cl[k]===run)continue;cl[k]=run;if(k===t){found=true;break}
    const i=Math.floor(k/n),j=k%n;
    for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const a=i+di,b=j+dj;if(a<0||b<0||a>=n||b>=n)continue;const q=a*n+b;if(g[q]||cl[q]===run)continue;
      if(di&&dj&&(g[i*n+b]||g[a*n+j]))continue;const ng=gs[k]+(di&&dj?1.414:1);
      if(st[q]!==run||ng<gs[q]){st[q]=run;gs[q]=ng;came[q]=k;push(ng+h(q),q)}}}
  if(!found)return null;
  const pts=[];for(let k=t;k!==-1;k=came[k])pts.push(cellPos(k));pts.reverse();
  const out=[];let a={x:sx,z:sz};let i=0;
  while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!lineFree(a,pts[j]))j--;out.push(pts[j]);a=pts[j];i=j}
  if(!out.length)out.push({x:tx,z:tz});
  const last=out[out.length-1];if(Math.hypot(last.x-tx,last.z-tz)<.8&&lineFree(last,{x:tx,z:tz}))out[out.length-1]={x:tx,z:tz};
  return out;
}
buildNav();
for(const B of BUILDS)B.wins=WINS.filter(w=>[B,...(B.wings||[])].some(r=>Math.abs(w.x-r.x)<=r.w/2+.3&&Math.abs(w.z-r.z)<=r.d/2+.3));
const sealed=B=>!!(B&&B.dr&&B.extDoors.every(d=>!d.open)&&B.wins.every(w=>!w.open));
