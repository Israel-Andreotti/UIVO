let _mSHED=mark();
/* 5. galpão de ferramentas */
const SHED=building({x:30,z:30,w:5.6,d:4.6,k:1.45,h:2.7,win:[['l',.5]],doorW:1.3,doorX:.6,roof:'flat',wings:[{side:'r',t:.55,w:2.8,d:2.4,h:2.4,rise:.9,arch:1.0,ops:[['o',.5]]}],name:'Galpão de ferramentas'});
{
const b=SHED.base;
closet(SHED,IP(SHED,29,0).x);
decorWing(SHED,0,'workshop');
{const q=IP(SHED,31.5,31.95),dx=q.x-31.5,dz=q.z-31.95;box(1.4,1.8,.5,MAT.dwood,31.5+dx,b+.9,31.95+dz);solid(31.5+dx,31.95+dz,1.4,.5);
for(let i=0;i<3;i++)box(1.3,.04,.45,MAT.wood,31.5+dx,b+.5+i*.55,31.9+dz);
box(.04,.9,.04,MAT.metal,30.9+dx,b+1.5,32.15+dz).rotation.z=.4}
}
/* posições espalhadas pelo mapa todo (bem longe umas das outras) */relocate(_mSHED,SHED,62*WS/2,36*WS/2);
