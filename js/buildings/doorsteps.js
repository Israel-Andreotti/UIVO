/* ESCADINHAS: na frente de cada porta externa, patamar no nível do piso e degraus de ~18 cm até o chão de verdade */
for(const B of BUILDS){if(!B.dr)continue;for(const d of B.extDoors){if(B===CAB&&d===B.dr)continue;const nx=d.nx,nz=d.nz,az=Math.abs(nz)>.5,W=d.w+.5;
  const at=t=>[d.x+nx*t,d.z+nz*t],landD=.75,[lx2,lz2]=at(.1+landD/2);
  const gEnd=groundY(...at(.1+landD+.4)),diff=B.base-gEnd,N=diff>.22?Math.min(9,Math.round(diff/.18)):0,h=N?diff/(N+1):0;
  const blk=(cx,cz,dep,top,bot)=>{const b=box(az?W:dep,top-bot,az?dep:W,MAT.stone,cx,(top+bot)/2,cz);return b};
  blk(lx2,lz2,landD,B.base,Math.min(B.base,groundY(lx2,lz2))-.5);
  PLATS.push({x0:lx2-(az?W:landD)/2,x1:lx2+(az?W:landD)/2,z0:lz2-(az?landD:W)/2,z1:lz2+(az?landD:W)/2,y:B.base});
  for(let k=1;k<=N;k++){const t0=.1+landD+(k-1)*.32,[cx,cz]=at(t0+.16),top=B.base-h*k;blk(cx,cz,.32,top,Math.min(top,groundY(cx,cz))-.5);
    PLATS.push({x0:cx-(az?W:.32)/2,x1:cx+(az?W:.32)/2,z0:cz-(az?.32:W)/2,z1:cz+(az?.32:W)/2,y:top})}
  /* muretas laterais quando a escada é alta */
  if(N>=2){const L=landD+N*.32,[mx,mz]=at(.1+L/2);for(const sd of[-1,1]){const ox=az?sd*(W/2+.1):0,oz=az?0:sd*(W/2+.1),top=B.base+.15;
     const m=box(az?.2:L,top-(gEnd-.4),az?L:.2,MAT.stone,mx+ox,(top+gEnd-.4)/2,mz+oz);solid(mx+ox,mz+oz,az?.2:L,az?L:.2,false);SOLIDS[SOLIDS.length-1].top=top}}}}
