let _mSHED=mark();
/* 5. galpão de ferramentas */
const SHED=building({x:30,z:30,w:5.6,d:4.6,h:2.7,win:[['l',.5]],doorW:1.3,doorX:.6,roof:'flat',wings:[{side:'r',t:.55,w:2.8,d:2.4,h:2.4,rise:.9,arch:1.0,ops:[['o',.5]]}],name:'Galpão de ferramentas'});
{
const b=SHED.base;
closet(SHED,29);
decorWing(SHED,0,'workshop');
box(1.4,1.8,.5,MAT.dwood,31.5,b+.9,31.95);solid(31.5,31.95,1.4,.5);
for(let i=0;i<3;i++)box(1.3,.04,.45,MAT.wood,31.5,b+.5+i*.55,31.9);
box(.04,.9,.04,MAT.metal,30.9,b+1.5,32.15).rotation.z=.4;
}
relocate(_mSHED,SHED,15,17);
