let _mHUNT=mark();
/* 6. cabana do caçador: sala e quarto, porta lateral */
const HUNT=building({x:6,z:-56,w:9,d:7,h:2.8,win:[['l',.25],['b',.75]],doors:[['l',.75,1.1]],parts:[{ax:'x',at:0,from:-4.5,to:4.5,gaps:[[0,1.2,true]]}],wings:[{side:'b',t:.28,w:3.8,d:3.2,arch:1.1,ops:[['o',.5],['e0',.5]]}],doorW:1.3,doorX:1,roof:'gable',rise:1.8,chimney:[2.2,0],name:'Cabana do caçador'});
{
const b=HUNT.base;
closet(HUNT,6.8);
decorWing(HUNT,0,'storage');
box(.5,.4,.15,MAT.dwood,7.4,b+2,-52.65);
for(const s of[-1,1]){const a=box(.05,.6,.05,MAT.bone,7.4+s*.2,b+2.4,-52.7);a.rotation.z=s*.5;const c=box(.04,.3,.04,MAT.bone,7.4+s*.38,b+2.55,-52.7);c.rotation.z=-s*.3}
box(.14,.22,.14,new THREE.MeshBasicMaterial({color:0xffa050}),9.3,b+.8,-58.55);
const l=new THREE.PointLight(0xff8a30,.35,5,1.6);l.position.set(9.1,b+1.2,-58.4);scene.add(l);LAMPS.push(l);
}
relocate(_mHUNT,HUNT,2,-34,true);
