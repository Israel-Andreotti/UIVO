function randPoint(far){
  if(!far&&!(Wo.leaveT>0)&&time-(Wo.clue||-99)<20&&!sealed(P.bi>=0?BUILDS[P.bi]:null)&&Math.random()<.2){const a=rand(0,6.28),r=rand(14,24);return{x:P.x+Math.cos(a)*r,z:P.z+Math.sin(a)*r}}
  const minD=far?32*WS:0;
  if(Math.random()<.45){for(let i=0;i<12;i++){const b=BUILDS[Math.floor(Math.random()*BUILDS.length)],x=b.x+rand(-b.w*.7,b.w*.7),z=b.z+rand(-b.d*.7,b.d*.7)-b.out*(b.d/2+2.5);if(Math.hypot(x-P.x,z-P.z)>minD&&inB(x,z)<0)return{x,z}}}
  for(let i=0;i<30;i++){const a=rand(0,6.28),r=rand(8,42)*WS,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x-P.x,z-P.z)>minD)return{x,z}}
  return{x:-P.x*.8,z:-P.z*.8}
}
Wo.target=randPoint();

/* COLEIRA: um "diretor" mantém o lobo a uma distância máxima do jogador sem entregar onde ele está.
   A coleira é de 50 m das 23h até as 4h e encurta para 35 m a partir das 4h. Depois de uma perseguição ou de ele desistir,
   ela fica folgada por um tempo para o jogador respirar. Quando passa do limite, ele recebe só uma pista vaga da região
   e vai rondando em volta dela, nunca direto em cima do jogador. */
function leashLen(){let L=isLate()?35:50;if(Wo.relief>0)L+=35;return L}
function leashPoint(L){for(let i=0;i<10;i++){const a=rand(0,6.28),r=rand(L*.45,L*.8),x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;
  if(inB(x,z)<0&&Math.hypot(x,z)<MAPR-6)return{x,z}}return{x:P.x*.7,z:P.z*.7}}
