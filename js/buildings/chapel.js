let _mCHAPEL=mark();
/* 3. capela */
const CHAPEL=building({x:42,z:-40,w:7,d:11,k:1.3,h:4,win:[['l',.25],['r',.25],['r',.75]],doors:[['l',.9,1.1]],wings:[{side:'l',t:.6,w:3.6,d:3,h:3.2,rise:1.2,arch:1.1,ops:[['o',.5],['e1',.5]]}],mat:MAT.white,doorW:1.6,roof:'gable',rise:3,steeple:1,name:'Capela'});
{
const b=CHAPEL.base,fz=CHAPEL.fz,bz=CHAPEL.bz;
box(.18,1.4,.18,MAT.dwood,42,b+7.7,fz+.4);box(.8,.18,.18,MAT.dwood,42,b+8,fz+.4);
/* bancos virados para o altar, tortos e fora do lugar, como abandonados; um deles tombado */
let pi2=0;/* fileiras com folga de ~1 m entre os bancos e corredor central largo: dá para passar entre eles, e o lobo também entra pelo corredor */
for(let z=fz+2.2;z<bz-3;z+=1.65)for(const s of[-1,1]){pi2++;const g=new THREE.Group(),x=42+s*ipm(1.7,CHAPEL.w0/2,CHAPEL.k)+rand(-.06,.06),zz=z+rand(-.06,.06);g.position.set(x,b,zz);g.rotation.y=rand(-.06,.06);scene.add(g);
  const P2=(w,h,d,px,py,pz)=>{const m=new THREE.Mesh(uvBox(new THREE.BoxGeometry(w,h,d),w,h,d,1.6),MAT.dwood);m.position.set(px,py,pz);g.add(m)};
  P2(1.55,.08,.45,0,.42,0);P2(1.55,.55,.07,0,.72,-.22);for(const e of[-.7,.7]){P2(.06,.42,.45,e,.21,0);P2(.06,.3,.06,e,.9,-.22)}
  if(pi2===5){g.rotation.set(0,rand(-.4,.4),1.35);g.position.y=b+.25}
  solid(x,zz,1.6,.5);SOLIDS[SOLIDS.length-1].rt=b+(pi2===5?.6:.95)}
box(2,1,.8,MAT.stone,42,b+.5,bz-1.3);solid(42,bz-1.3,2,.8);SOLIDS[SOLIDS.length-1].keep=1;SOLIDS[SOLIDS.length-1].rt=b+1.02;
const cm=new THREE.MeshBasicMaterial({color:0xffe6a8});
for(const x of[41.3,41.7,42.3,42.7])box(.06,rand(.15,.3),.06,cm,x,b+1.12,bz-1.3);
const l=new THREE.PointLight(0xffb060,.75,8,1.6);l.position.set(42,b+1.6,bz-2);scene.add(l);LAMPS.push(l);
closet(CHAPEL,IP(CHAPEL,44.1,0).x,'confessionário');
decorWing(CHAPEL,0,'sacristy');
}
/* posições espalhadas pelo mapa todo (bem longe umas das outras) */relocate(_mCHAPEL,CHAPEL,68*WS/2,-58*WS/2,true);
