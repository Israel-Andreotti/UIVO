/* POSTURA PERTO DE PAREDE: a colisão só protege até uns 80 cm à frente do centro dele, mas correndo ele se inclina e o focinho
   chega a quase 2 m. Por isso ele endireita o corpo (ou se ergue) conforme a parede se aproxima, recolhe os braços e abaixa o rabo. */
/* só paredes, portas e móveis das construções contam: ao ar livre (postes, troncos, carro) ele mantém a postura de caça */
const inHouse=w=>{if(w.house===undefined)w.house=Math.max(w.hx,w.hz)>.3&&BUILDS.some(b=>[b,...(b.wings||[])].some(r=>Math.abs(w.x-r.x)<r.w/2+.4&&Math.abs(w.z-r.z)<r.d/2+.4));return w.house};
/* distância livre numa direção, contando só o que é alto o bastante para ele não passar por cima */
function wallAhead(x,z,dir,max,y){
  const dx=Math.sin(dir),dz=Math.cos(dir);let best=max;
  for(const w of SOLIDS){if(!inHouse(w)||(w.top!==undefined&&w.top<y+1.2)||(w.bot!==undefined&&w.bot>y+2))continue;
    const px=x-w.x,pz=z-w.z;if(Math.abs(px)>w.hx+max||Math.abs(pz)>w.hz+max||(Math.abs(px)<w.hx&&Math.abs(pz)<w.hz))continue;
    let t0=0,t1=best,ok=true;
    for(const[p,d,h]of[[px,dx,w.hx],[pz,dz,w.hz]]){if(Math.abs(d)<1e-6){if(Math.abs(p)>h)ok=false;continue}
      let a=(-h-p)/d,b=(h-p)/d;if(a>b){const t=a;a=b;b=t}t0=Math.max(t0,a);t1=Math.min(t1,b)}
    if(ok&&t0<=t1)best=Math.min(best,t0)}
  return best}
/* maior inclinação do tronco em que o focinho ainda cabe no espaço livre (medidas do modelo em model.js) */
const leanFor=room=>Math.max(-.5,Math.asin(clamp(room/1.86,-1,1))-.717);
function wolfPosture(dt,run,sw,amp){
  const y=Wo.y||0,fwd=Math.min(...[0,-.28,.28].map(a=>wallAhead(Wo.x,Wo.z,Wo.dir+a,3,y))),/* olha também um pouco para os lados, para se antecipar ao virar */
    back=wallAhead(Wo.x,Wo.z,Wo.dir+Math.PI,1.5,y),k=clamp((fwd-.9)/1.1,0,1);
  const lean=Math.min(run?.85:.45,leanFor(fwd-.25-Math.min(8,Wo.aspd||0)*.06)),T=W.torso.rotation;
  /* vistoria: se abaixa e leva o focinho até as frestas do armário, na altura dos olhos de quem está lá dentro */
  const H=Wo.state==='hunt'?Wo.hunt:null,pk=H&&H.ph==='peek'?1:0,q=W.peek=lerp(W.peek||0,pk,Math.min(1,dt*(pk?2.6:4))),still=H&&H.ph!=='go'&&Wo.speed<.6;
  W.legs.forEach(l=>{const th=l.children[0],kn=th.children.find(c=>c.isGroup),an=kn.children.find(c=>c.isGroup);th.rotation.x=-.6-.55*q;kn.rotation.x=1.3+1.1*q;an.rotation.x=-.9-.55*q});
  W.drop=.54*q;const aim=pk?Math.min(.8,leanFor(fwd-.26)):lean;
  T.x=lerp(T.x,aim,Math.min(1,dt*(pk?3:lean<T.x?24:4)));
  W.head.rotation.x=Math.max(0,-T.x)-q*(T.x+.05)+(still?Math.sin(time*2.3)*.16*(1-q*.6):0);/* erguido, ele continua olhando para a frente, e não para o teto */
  W.head.rotation.y=(Wo.state==='investigate'||still)&&Wo.speed<.6?Math.sin(time*1.5)*.7*(.3+.7*k)*(H?(H.list[H.i].kind==='look'?1:.45-.3*q):1):0;
  W.eyeL.intensity=.7+.9*q;
  if(q>.02&&H){const p=H.list[H.i];if(p.kind==='closet'){/* vira o rosto para dentro do armário */let a=Math.atan2(p.x-Wo.x,-p.ref.dir*.95)-Wo.dir;a=Math.atan2(Math.sin(a),Math.cos(a));W.head.rotation.y+=a*q}}
  W.arms.forEach((a,i)=>{const r=(i?1:-1)*sw*.9*amp+(run?-.5:0);a.rotation.x=(r<0?r*k:r)+(1-k)*.3*(1-q)-q*.35});
  const s=clamp((back-.4)/.75,0,.81);W.tail.rotation.x=lerp(W.tail.rotation.x,Math.asin(s)-Math.PI,Math.min(1,dt*10));
}
/* as cenas (morte, fuga, abertura) usam a pose normal */
function wolfPoseReset(){W.peek=W.drop=0;W.legs.forEach(l=>{const th=l.children[0],kn=th.children.find(c=>c.isGroup),an=kn.children.find(c=>c.isGroup);th.rotation.x=-.6;kn.rotation.x=1.3;an.rotation.x=-.9});W.head.rotation.x=0;W.tail.rotation.x=-2.2}
