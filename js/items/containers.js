/* ---------- CONTÊINERES: armários, gavetas, baús e caixas que abrem; balas e curativos ficam dentro ---------- */
const CONTS=[];
{
const wood=new THREE.MeshLambertMaterial({color:0x4a3222,map:TEX.planks}),woodD=new THREE.MeshLambertMaterial({color:0x2e1f15,map:TEX.planks}),
  steel=new THREE.MeshLambertMaterial({color:0x4a5258,map:TEX.plaster}),steelD=new THREE.MeshLambertMaterial({color:0x2a2f33}),
  white=new THREE.MeshLambertMaterial({color:0xcfcac0,map:TEX.plaster}),knobM=new THREE.MeshLambertMaterial({color:0xb08a42,emissive:0x221505}),
  blue=new THREE.MeshLambertMaterial({color:0x2a5a8a,map:TEX.plaster}),red=new THREE.MeshBasicMaterial({color:0x9a1a1a}),inner=new THREE.MeshLambertMaterial({color:0x140e0a});
const B3=(par,w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(uvBox(new THREE.BoxGeometry(w,h,d),w,h,d,1.4),m);o.position.set(x,y,z);par.add(o);return o};
/* cada tipo: tamanho, altura do item lá dentro e como monta as partes móveis (local: frente = +z) */
const KINDS={
  cab:{w:.95,h:1.55,d:.48,iy:.82,label:'o armário',build(g,c){const W=.95,H=1.55,D=.48;
    B3(g,W,.04,D,wood,0,H-.02,0);B3(g,W,.05,D,wood,0,.08,0);for(const sx of[-1,1])B3(g,.04,H,D,wood,sx*(W/2-.02),H/2,0);B3(g,W,H,.03,woodD,0,H/2,-D/2+.015);
    B3(g,W-.08,.03,D-.06,wood,0,.78,.0);B3(g,W-.08,H-.15,D-.1,inner,0,H/2+.03,-.02).scale.z=.2;B3(g,W,.12,.04,woodD,0,.04,D/2-.02);
    c.parts=[];for(const sx of[-1,1]){const pv=new THREE.Group();pv.position.set(sx*(W/2-.01),0,D/2);g.add(pv);const lw=W/2-.01;
      B3(pv,lw,H-.12,.025,wood,-sx*lw/2,H/2+.02,.012);B3(pv,lw-.12,H*.33,.01,woodD,-sx*lw/2,H*.7,.03);B3(pv,lw-.12,H*.33,.01,woodD,-sx*lw/2,H*.3,.03);
      const k=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),knobM);k.position.set(-sx*(lw-.06),H*.55,.04);pv.add(k);c.parts.push({o:pv,ax:'y',to:sx*1.9})}}},
  wall:{w:.5,h:.6,d:.2,iy:.2,y0:1.15,label:'o armário de remédios',build(g,c){const W=.5,H=.6,D=.2;
    B3(g,W,.03,D,white,0,H-.015,0);B3(g,W,.03,D,white,0,.015,0);for(const sx of[-1,1])B3(g,.03,H,D,white,sx*(W/2-.015),H/2,0);B3(g,W,H,.02,inner,0,H/2,-D/2+.01);
    B3(g,W-.06,.015,D-.04,white,0,H*.48,0);const pv=new THREE.Group();pv.position.set(-W/2,0,D/2);g.add(pv);
    B3(pv,W,H,.02,white,W/2,H/2,.01);for(const[w,h]of[[.16,.05],[.05,.16]])B3(pv,w,h,.005,red,W/2,H/2+.04,.023);B3(pv,.02,.08,.02,steelD,W-.05,H/2,.03);
    c.parts=[{o:pv,ax:'y',to:-1.9}]}},
  drawer:{w:.8,h:.82,d:.46,iy:.66,label:'a gaveta',build(g,c){const W=.8,H=.82,D=.46;
    B3(g,W,.04,D+.02,wood,0,H-.02,0);for(const sx of[-1,1])B3(g,.04,H-.04,D,wood,sx*(W/2-.02),(H-.04)/2,0);B3(g,W,H,.02,woodD,0,H/2,-D/2+.01);
    for(const y of[.18,.43])B3(g,W-.06,.22,.03,wood,0,y,D/2-.01).children;for(const y of[.18,.43])B3(g,.12,.025,.03,knobM,0,y,D/2+.015);
    const dr=new THREE.Group();dr.position.set(0,.66,0);g.add(dr);B3(dr,W-.08,.2,.03,wood,0,0,D/2-.01);B3(dr,.12,.025,.03,knobM,0,0,D/2+.015);
    B3(dr,W-.1,.015,D-.06,inner,0,-.09,0);for(const sx of[-1,1])B3(dr,.015,.16,D-.06,woodD,sx*(W/2-.06),-.02,0);B3(dr,W-.1,.16,.015,woodD,0,-.02,-D/2+.04);
    c.parts=[{o:dr,ax:'z',to:.34}];c.carry=dr}},
  locker:{w:.62,h:1.75,d:.45,iy:.95,label:'o armário de metal',build(g,c){const W=.62,H=1.75,D=.45;
    B3(g,W,.03,D,steel,0,H-.015,0);B3(g,W,.06,D,steel,0,.03,0);for(const sx of[-1,1])B3(g,.03,H,D,steel,sx*(W/2-.015),H/2,0);B3(g,W,H,.02,inner,0,H/2,-D/2+.01);
    B3(g,W-.06,.02,D-.05,steel,0,.9,0);B3(g,W-.06,.02,D-.05,steel,0,1.35,0);const pv=new THREE.Group();pv.position.set(W/2,0,D/2);g.add(pv);
    B3(pv,W-.01,H-.08,.02,steel,-(W-.01)/2,H/2,.01);for(let i=0;i<5;i++)B3(pv,W*.45,.012,.006,steelD,-(W-.01)/2,H-.2-i*.04,.023);
    B3(pv,.03,.12,.03,steelD,-(W-.06),H*.55,.03);c.parts=[{o:pv,ax:'y',to:1.8}]}},
  /* baú mais raso: agachado já dá pra ver o que tem no fundo */
  crate:{w:.85,h:.3,d:.5,iy:.1,label:'o baú',build(g,c,m){const W=.85,H=.3,D=.5,M=m||wood;
    B3(g,W,.04,D,M,0,.02,0);for(const sx of[-1,1])B3(g,.04,H,D,M,sx*(W/2-.02),H/2,0);for(const sz of[-1,1])B3(g,W,H,.04,M,0,H/2,sz*(D/2-.02));
    B3(g,W-.08,.01,D-.08,inner,0,.045,0);for(const sx of[-1,1])B3(g,.05,H+.01,D+.01,m?steelD:woodD,sx*(W/2-.12),H/2,0);
    const pv=new THREE.Group();pv.position.set(0,H,-D/2);g.add(pv);B3(pv,W+.02,.05,D+.02,M,0,.025,D/2);B3(pv,.12,.05,.03,steelD,0,-.02,D+.01);
    c.parts=[{o:pv,ax:'x',to:-1.75}]}}
};
/* destaque do item dentro de móvel aberto: um brilho quente pulsando em volta dele, que some ao fechar ou pegar */
const GLOWTEX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function itemGlow(){for(const c of CONTS){const it=c.item;if(!it)continue;let s=it.glow;
  if(!s){s=it.glow=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWTEX,color:0xffc878,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));it.g.add(s)}
  if(s.parent!==it.g)it.g.add(s);const sc=it.g.scale.x||1;s.scale.setScalar(.62/sc);s.position.set(0,.09/sc,0);
  const v=it.taken?0:(c.t||0)*(.62+.25*Math.sin(time*3.4));s.material.opacity=v;s.visible=v>.01}}
const free=(x,z,hw,hd,self)=>Math.hypot(x-GUNPOS.x,z-GUNPOS.z)>1.1+Math.max(hw,hd)&&!SOLIDS.some(o=>Math.abs(o.x-x)<o.hx+hw+(o.keep?1:0)&&Math.abs(o.z-z)<o.hz+hd+(o.keep?1:0))&&!FURN.some(f=>Math.hypot(f.x-x,f.z-z)<(/bed/i.test(f.m)?1.45:/table|sofa|bookcase|kitchen|lounge|armchair/i.test(f.m)?.95:.6)+Math.max(hw,hd)*.6)&&!CLOSETS.some(c=>Math.hypot(c.x-x,c.z-z)<1.3+Math.max(hw,hd))
  &&!DOORS.some(d=>Math.hypot(d.x-x,d.z-z)<1.25+Math.max(hw,hd))&&!NAVGAPS.some(g=>Math.hypot(g.x-x,g.z-z)<1.1+Math.max(hw,hd))&&!CONTS.some(c=>Math.hypot(c.x-x,c.z-z)<1.1);
/* encosta o móvel numa parede (xmin/xmax/zmin/zmax) do prédio B, começando na fração t e deslizando até achar lugar livre */
function contAt(kind,B,side,t,item,opt){const K=KINDS[kind],o=opt||{};
  const ax=side[0]==='x',lo=ax?Math.min(B.fz,B.bz):B.lx,hi=ax?Math.max(B.fz,B.bz):B.rx,line=side==='xmin'?B.lx:side==='xmax'?B.rx:side==='zmin'?Math.min(B.fz,B.bz):Math.max(B.fz,B.bz),
    n=side.endsWith('min')?1:-1,off=.1+.03+K.d/2,hw=(ax?K.d:K.w)/2,hd=(ax?K.w:K.d)/2;
  for(let k=0;k<26;k++){const sh=(k%2?1:-1)*Math.ceil(k/2)*.3,a=lo+(hi-lo)*t+sh;if(a<lo+.25+K.w/2||a>hi-.25-K.w/2)continue;
    const x=ax?line+n*off:a,z=ax?a:line+n*off;
    if((K.h>1||kind==='wall')&&WINS.some(w=>Math.hypot(w.x-x,w.z-z)<.95+K.w/2))continue;if(!free(x,z,hw,hd))continue;
    return mkCont(kind,x,z,ax?(n>0?Math.PI/2:-Math.PI/2):(n>0?0:Math.PI),B.base,item,o)}
  if(!o._fb){for(const sd of['xmin','xmax','zmin','zmax'])if(sd!==side){const r=contAt(kind,B,sd,.5,item,Object.assign({},o,{_fb:1}));if(r)return r}}
  if(!o._fb)console.warn('sem lugar para',kind,B.name);return null}
function mkCont(kind,x,z,yaw,base,item,o){const K=KINDS[kind],g=new THREE.Group(),y0=base+(K.y0||0);g.position.set(x,y0,z);g.rotation.y=yaw;scene.add(g);
  const c={kind,x,z,yaw,base,y0,K,label:o.label||K.label,open:false,t:0,g,item:null};K.build(g,c,o.mat);
  if(!K.y0){solid(x,z,Math.abs(Math.sin(yaw))>.5?K.d:K.w,Math.abs(Math.sin(yaw))>.5?K.w:K.d,false);SOLIDS[SOLIDS.length-1].rt=y0+(K.h||1)}
  if(item){const ig=item==='bullet'?makeShell():item==='spray'?makeSpray():makeMed();ig.scale.setScalar(item==='bullet'?1:.95);
    if(item==='spray'){ig.parent&&ig.parent.remove(ig);}
    const par=c.carry||g;ig.position.set(rand(-.08,.08),c.carry?-.08:K.iy,c.carry?0:.0);ig.rotation.y=rand(-.5,.5);par.add(ig);g.updateMatrixWorld(true);
    const wp=new THREE.Vector3();ig.getWorldPosition(wp);const p={g:ig,type:item,x:wp.x,z:wp.z,fy:c.base,hy:wp.y-c.base+.04,cont:c};pickups.push(p);c.item=p}
  CONTS.push(c);return c}
function makeSpray(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0xd8601a}),k=new THREE.MeshLambertMaterial({color:0x1a1a1a});
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.2,12),m);c.rotation.z=Math.PI/2;c.position.y=.035;g.add(c);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.03,.035,.05,10),k);t.rotation.z=Math.PI/2;t.position.set(.12,.035,0);g.add(t);
  const lb=new THREE.Mesh(new THREE.BoxGeometry(.1,.04,.072),new THREE.MeshLambertMaterial({color:0xe8e0c8}));lb.position.set(-.01,.035,0);g.add(lb);return g}
function makeShell(){const g=new THREE.Group(),bx=new THREE.Mesh(new THREE.BoxGeometry(.16,.07,.1),new THREE.MeshLambertMaterial({color:0x5a2a1a,map:TEX.cloth}));bx.position.y=.035;g.add(bx);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.1,.05),new THREE.MeshBasicMaterial({color:0xb8b090}));lb.rotation.x=-Math.PI/2;lb.position.y=.071;g.add(lb);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.11,8),bulletM);b.rotation.z=Math.PI/2;b.position.set(.02,.088,.025);g.add(b);
  const tp=new THREE.Mesh(new THREE.ConeGeometry(.018,.04,8),bulletM);tp.rotation.z=-Math.PI/2;tp.position.set(.095,.088,.025);g.add(tp);return g}
/* móveis que guardavam balas de prata: agora começam vazios e entram no sorteio de chave, pilhas e gasolina */
contAt('drawer',CAB,'xmin',.58,null,{label:'a gaveta da cômoda'});
contAt('locker',BARN,BARN.out>0?'zmin':'zmax',.7,null,{label:'o armário de ferramentas'});
contAt('cab',CHAPEL,CHAPEL.out>0?'zmin':'zmax',.25,null,{label:'o armário da sacristia'});
contAt('locker',HUNT,'xmax',.45,null,{label:'o armário de armas'});
mkCont('crate',CAMP.x+.9,CAMP.z-1.3,.5,groundY(CAMP.x+.9,CAMP.z-1.3),null,{label:'o isopor',mat:blue});
/* curativos (5) */
/* só 2 curativos no mapa inteiro (o sorteio troca eles de móvel a cada partida) */
mkCont('wall',.24,9.75,Math.PI/2,CAB.base,'med',{});
contAt('locker',SHED,'xmax',.5,null,{label:'o armário de metal'});
contAt('wall',CHAPEL,'xmin',.5,'med',{label:'o armário de remédios'});
contAt('crate',HUNT,'zmin',.3,null,{label:'o baú'});
mkCont('crate',38.2,ROADZ-6.5,.35,groundY(38.2,ROADZ-6.5),null,{label:'a caixa de ferramentas',mat:steel});
/* alguns vazios, pra deixar a busca tensa */
contAt('cab',CAB,'zmin',.2,null,{label:'o armário da sala'});contAt('drawer',CAB,'zmax',.62,null,{label:'a gaveta da cozinha'});contAt('crate',BARN,'xmin',.5,null,{});contAt('drawer',CHAPEL,'xmax',.25,null,{label:'a gaveta do altar'});contAt('crate',RUIN,'xmax',.5,null,{label:'o baú velho'});
/* mais móveis espalhados (dentro dos anexos também) para os itens poderem cair em vários lugares */
const wingB=(B,i)=>{const w=B.wings&&B.wings[i];return w?{...B,x:w.x,z:w.z,w:w.w,d:w.d,lx:w.x-w.w/2,rx:w.x+w.w/2,fz:w.z-w.d/2,bz:w.z+w.d/2}:null};
const tryC=(k,B,sides,lab)=>{if(!B)return;for(const sd of sides){const c=contAt(k,B,sd,.5,null,{label:lab,_fb:1});if(c)return c}};
tryC('crate',CAB,['xmax','zmax'],'o baú do quarto');tryC('cab',CAB,['xmin','zmax'],'o armário do quarto');tryC('locker',BARN,['zmax','xmax'],'o armário do celeiro');
tryC('cab',CHAPEL,['zmax','xmin'],'o armário da capela');tryC('crate',wingB(CHAPEL,0),['zmin','zmax','xmin','xmax'],'o baú da sacristia');
tryC('cab',wingB(SHED,0),['xmax','zmin','zmax'],'o armário do puxadinho');tryC('crate',SHED,['zmax','xmin'],'a caixa de ferramentas');
tryC('crate',wingB(HUNT,0),['xmin','xmax','zmax'],'o baú de caça');tryC('cab',HUNT,['xmin','zmin'],'o armário da sala');tryC('crate',RUIN,['xmin','zmax'],'o caixote');
mkCont('crate',CAMP.x-2.4,CAMP.z+1.6,-.4,groundY(CAMP.x-2.4,CAMP.z+1.6),null,{label:'a caixa de mantimentos'});
mkCont('crate',TOWER.x-1.1,TOWER.z-3.1,.2,groundY(TOWER.x-1.1,TOWER.z-3.1),null,{label:'a caixa de ferramentas',mat:steel});
mkCont('crate',BARN.rx+1.6,BARN.z+1.1,1.5708,groundY(BARN.rx+1.6,BARN.z+1.1),null,{label:'o caixote do telheiro'});
mkCont('crate',37.6,ROADZ-3.1,.3,groundY(37.6,ROADZ-3.1),null,{label:'a caixa da caminhonete'});contAt('drawer',HUNT,'zmax',.7,'spray',{label:'a gaveta'});contAt('crate',SHED,'xmin',.3,'spray',{label:'a caixa de camping'});contAt('crate',BARN,BARN.out>0?'zmax':'zmin',.25,null,{});
}
