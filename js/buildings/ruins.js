let _mRUIN=mark();
/* 4. casebre em ruínas */
const RUIN=building({x:-45,z:35,w:6,d:6,mat:MAT.stone,doorW:1.6,ruin:true,name:'Ruínas'});
{
const b=RUIN.base;
box(5,.25,.25,MAT.dwood,-45.5,b+.6,35.5).rotation.set(0,.6,.25);
box(4,.25,.25,MAT.dwood,-44,b+.3,33.5).rotation.set(0,-.4,.1);
box(.9,.6,.7,MAT.stone,-46.5,b+.3,37);
}
relocate(_mRUIN,RUIN,-17,18);
