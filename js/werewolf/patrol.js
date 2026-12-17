function randPoint(far){
  if(!far&&!(Wo.leaveT>0)&&time-(Wo.clue||-99)<20&&!sealed(P.bi>=0?BUILDS[P.bi]:null)&&Math.random()<.2){const a=rand(0,6.28),r=rand(14,24);return{x:P.x+Math.cos(a)*r,z:P.z+Math.sin(a)*r}}
  const minD=far?32:0;
  if(Math.random()<.45){for(let i=0;i<12;i++){const b=BUILDS[Math.floor(Math.random()*BUILDS.length)],x=b.x+rand(-b.w*.7,b.w*.7),z=b.z+rand(-b.d*.7,b.d*.7)-b.out*(b.d/2+2.5);if(Math.hypot(x-P.x,z-P.z)>minD&&inB(x,z)<0)return{x,z}}}
  for(let i=0;i<30;i++){const a=rand(0,6.28),r=rand(8,42),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x-P.x,z-P.z)>minD)return{x,z}}
  return{x:-P.x*.8,z:-P.z*.8}
}
Wo.target=randPoint();
