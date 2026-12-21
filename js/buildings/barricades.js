/* PORTAS FECHADAS E JANELAS BARRICADAS. Quem morava aqui tentou se trancar.
   'ok'    : tábuas pregadas por cima das folhas fechadas. Não abre, ninguém pula por ela, e conta como janela fechada (ver sealed).
   'broken': ele arrancou as tábuas. Sobraram pontas lascadas, garras na parede e pedaços no chão; a janela funciona normalmente.
   Roda depois que todos os prédios e móveis estão no lugar e antes de finish-materials.js, que prepara os materiais. */
const BARS=[[CAB,{0:'ok',1:'broken',3:'ok'}],[BARN,{1:'ok',2:'broken'}],[CHAPEL,{0:'broken',2:'ok'}],[HUNT,{0:'broken',1:'ok'}],[SHED,{0:'broken'}]];
{
const plankM=new THREE.MeshLambertMaterial({color:0x6b5138,map:TEX.planks}),rawM=new THREE.MeshLambertMaterial({color:0x8a6a44}),nailM=new THREE.MeshLambertMaterial({color:0x15130f}),gougeM=new THREE.MeshLambertMaterial({color:0x0b0705});
const add=(g,geo,m,x,y,z,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.z=rz||0;g.add(o);return o};
const plank=(L,h,t)=>uvBox(new THREE.BoxGeometry(L,h,t),L,h,t,1.6);
/* ponta de tábua quebrada: reta em x=0, lascada em x=L */
const stump=(L,h)=>{const s=new THREE.Shape();s.moveTo(0,-h/2);s.lineTo(L*rand(.7,.95),-h/2);for(let i=1;i<=4;i++)s.lineTo(L*(i%2?rand(1.1,1.3):rand(.62,.85)),-h/2+h*i/5);s.lineTo(L*rand(.8,1),h/2);s.lineTo(0,h/2);
  const g=new THREE.ExtrudeGeometry(s,{depth:.035,bevelEnabled:false});g.translate(0,0,-.0175);return g};
const nail=(g,x,y,z)=>add(g,new THREE.BoxGeometry(.022,.022,.014),nailM,x,y,z);
/* quatro riscos paralelos de garra */
const claws=(g,x,y,z,L,a)=>{for(let i=0;i<4;i++){const l=L*[.75,1,.92,.6][i],k=(i-1.5)*.075;add(g,new THREE.BoxGeometry(.017,l,.008),gougeM,x+Math.cos(a)*k,y+Math.sin(a)*k+rand(-.03,.03),z,a+rand(-.04,.04))}};
const frame=w=>{const g=new THREE.Group();g.position.set(w.x,w.wy,w.z);g.rotation.y=Math.atan2(w.nx,w.nz);scene.add(g);return g};
function whole(w){const g=frame(w);
  for(const[y,a]of[[-.32,rand(-.07,.07)],[.02,rand(.1,.2)*pick([-1,1])],[.35,rand(-.06,.06)]]){const L=rand(1.5,1.72),z=.2+Math.abs(a)*.12,b=add(g,plank(L,.19,.035),plankM,rand(-.04,.04),y,z,a);
    for(const s of[-1,1])for(const q of[-.045,.045]){const u=s*(L/2-.1);nail(g,b.position.x+Math.cos(a)*u-Math.sin(a)*q,y+Math.sin(a)*u+Math.cos(a)*q,z+.021)}}
  claws(g,rand(-.25,.25),.35,.222,.17,.35)}/* ele tentou esta também */
function torn(w){const g=frame(w);
  for(const s of[-1,1])for(const y of[-.33,.02,.36]){if(Math.random()<.2)continue;
    /* do lado de fora, só a ponta presa ao batente; do lado de dentro, lascas para dentro do vão */
    const o=add(g,stump(rand(.16,.24),.18),plankM,s*.92,y,.175,rand(-.12,.12));o.rotation.y=s>0?Math.PI:0;nail(g,s*.84,y,.2);
    const n=add(g,stump(rand(.2,.42),.17),rand(0,1)<.5?plankM:rawM,s*.74,y+rand(-.06,.06),-.175,rand(-.15,.15));n.rotation.y=s>0?Math.PI:0}
  /* tábua pendurada por um prego só */
  {const s=pick([-1,1]),L=.95,a=s*rand(1.2,1.4),x=s*.82,y=.33;add(g,plank(L,.18,.035),plankM,x-s*Math.cos(a)*L*.42,y-Math.abs(Math.sin(a))*L*.42,.225,-a);nail(g,x,y,.25)}
  claws(g,1.25*pick([-1,1]),-.05,.104,.85,rand(.3,.5));
  /* a folha que levou a pancada ficou torta na dobradiça */
  {const p=pick(w.pv).p;p.rotation.z=.07;p.position.y-=.03}
  /* pedaços no chão, dos dois lados; dentro de casa só onde não há móvel */
  for(let i=0;i<6;i++){const inn=i<3,lx=rand(-.8,.8),lz=inn?-rand(.45,1.1):rand(.5,1.4),c=Math.cos(g.rotation.y),n=Math.sin(g.rotation.y),x=w.x+lx*c+lz*n,z=w.z-lx*n+lz*c;
    if(inn&&(SOLIDS.some(o=>o.bot===undefined&&Math.abs(o.x-x)<o.hx+.2&&Math.abs(o.z-z)<o.hz+.2)||FURN.some(f=>Math.hypot(f.x-x,f.z-z)<1)))continue;
    const fl=inn?w.wy-1.5:groundY(x,z),d=new THREE.Mesh(stump(rand(.22,.6),rand(.08,.18)),i%3?plankM:rawM);d.position.set(x,fl+.03+i*.004,z);d.rotation.set(-Math.PI/2+rand(-.06,.06),0,rand(0,6.28));scene.add(d)}}
for(const[B,m]of BARS)for(const i in m){const w=B.wins[i];if(!w)continue;w.bar=m[i];(w.bar==='ok'?whole:torn)(w)}
}
/* estado inicial da noite: todas as portas fechadas, janelas abertas menos as pregadas. Usado ao carregar e ao recomeçar do zero */
function resetOpenings(){
  for(const d of DOORS){d.open=false;d.broken=false;d.hp=5;d.ang=0;setBlock(d.box,true);for(const o of d.obox)setLeaf(o,false)}
  for(const w of WINS){w.open=w.bar!=='ok';w.ang=w.open?1:0;const j=OCC.indexOf(w.occ);if(w.open&&j>=0)OCC.splice(j,1);if(!w.open&&j<0)OCC.push(w.occ)}}
resetOpenings();
/* o que o personagem pensa ao chegar perto de cada tipo pela primeira vez */
function barThought(w){if(Wo.state==='chase')return;
  if(w.bar==='ok')think('barok','Pregaram tábuas na janela. Alguém se trancou aqui... com medo de alguma coisa.',3.4);
  else if(w.bar==='broken')think('barbroken','Arrancaram essas tábuas pelo lado de fora. Isso aí não foi gente.',3.4)}
