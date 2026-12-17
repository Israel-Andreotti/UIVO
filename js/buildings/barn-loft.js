/* mezanino do celeiro */
{
const B=BARN,y=B.base+2.4,zb=B.bz,ze=B.bz+B.out*3,zr=ze+B.out*4,xr=B.lx+.75;
box(B.w-.3,.15,3,MAT.wood,B.x,y-.075,(zb+ze)/2);
for(const x of[B.x-2,B.x+2.5]){box(.2,2.4,.2,MAT.dwood,x,B.base+1.2,ze);solid(x,ze,.2,.2)}
{const x0=B.lx+1.3,x1=B.rx-.2;box(x1-x0,.08,.08,MAT.dwood,(x0+x1)/2,y+.9,ze);box(x1-x0,.06,.06,MAT.dwood,(x0+x1)/2,y+.45,ze);
 box(.12,1.0,.12,MAT.dwood,x0,y+.5,ze);for(let x=x0+.35;x<x1;x+=.35)box(.04,.86,.04,MAT.dwood,x,y+.45,ze);SOLIDS.push({x:(x0+x1)/2,z:ze,hx:(x1-x0)/2,hz:.05,bot:y-.3})}
/* escada encostada na beirada do mezanino, subindo para o lado da parede: longe da porta, com espaço para chegar; no topo é só virar e entrar no mezanino */
const N=12,rise=(y-B.base)/N,run=.4,zs=ze+B.out*.78,xt=B.lx+.6,xb=xt+run*N,L=Math.hypot(xb-xt,y-B.base),ang=Math.atan2(y-B.base,xb-xt);
for(let i=0;i<N;i++){const top=B.base+rise*(i+1),xc=xb-run*(i+.5);box(run+.04,.06,1.02,MAT.wood,xc,top-.03,zs);box(.03,rise-.02,.98,MAT.dwood,xc+run/2,top-rise/2,zs);
  PLATS.push({x0:xc-run/2-.01,x1:xc+run/2+.01,z0:zs-.52,z1:zs+.52,y:top})}
for(const sz of[-1,1]){const st=box(L+.1,.28,.07,MAT.dwood,(xt+xb)/2,(B.base+y)/2-.1,zs+sz*.52);st.rotation.z=-ang}
const hz=zs+B.out*.56,hr=box(L,.06,.06,MAT.dwood,(xt+xb)/2,(B.base+y)/2+.85,hz);hr.rotation.z=-ang;
for(let i=1;i<N;i+=2){const xc=xb-run*(i+.5),top=B.base+rise*(i+1);box(.05,.9,.05,MAT.dwood,xc,top+.45,hz)}
SOLIDS.push({x:(xt+xb)/2,z:hz,hx:(xb-xt)/2,hz:.04,bot:B.base+.3});
/* patamar ligando o topo da escada ao mezanino (antes havia um vão e o jogador caía) */
{const z0=Math.min(ze,zs+B.out*.52),z1=Math.max(ze,zs+B.out*.52),lx0=B.lx+.12,lx1=xt+run*1.5;box(lx1-lx0,.08,z1-z0+.06,MAT.wood,(lx0+lx1)/2,y-.04,(z0+z1)/2);PLATS.push({x0:lx0,x1:lx1,z0:z0-.03,z1:z1+.03,y})}
/* laterais por baixo da escada: não dá pra atravessar por trás; em cima de cada degrau a colisão some */
for(let i=0;i<N;i++){const top=B.base+rise*(i+1),xc=xb-run*(i+.5);for(const sd of[-1,1])SOLIDS.push({x:xc,z:zs+sd*B.out*.55,hx:run/2+.01,hz:.05,top:top-.02})}
SOLIDS.push({x:xt-.05,z:zs,hx:.06,hz:.55,top:y-.02});
/* teto embaixo do mezanino: pular ali não atravessa o piso */
CEILS.push({x0:B.lx,x1:B.rx,z0:Math.min(zb,ze),z1:Math.max(zb,ze),y:y-.16,below:y-1});
PLATS.push({x0:B.lx+.1,x1:B.rx-.1,z0:Math.min(zb,ze),z1:Math.max(zb,ze),y});
}
