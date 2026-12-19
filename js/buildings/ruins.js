let _mRUIN=mark();
/* 4. casebre em ruínas */
const RUIN=building({x:-45,z:35,w:6,d:6,k:1.3,mat:MAT.stone,doorW:1.6,ruin:true,name:'Ruínas'});
{
const b=RUIN.base;
{let q=IP(RUIN,-45.5,35.5);box(5,.25,.25,MAT.dwood,q.x,b+.6,q.z).rotation.set(0,.6,.25);
q=IP(RUIN,-44,33.5);box(4,.25,.25,MAT.dwood,q.x,b+.3,q.z).rotation.set(0,-.4,.1);
q=IP(RUIN,-46.5,37);box(.9,.6,.7,MAT.stone,q.x,b+.3,q.z)}
}
/* posições espalhadas pelo mapa todo (bem longe umas das outras) */relocate(_mRUIN,RUIN,-72*WS/2,38*WS/2);
