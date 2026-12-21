/* QUICK TIME EVENT DA RESPIRAÇÃO: quando o lobo fareja e espia o armário onde você está, aparece uma barra de fôlego.
   Segure Espaço para prender o ar (o personagem recua da porta sozinho) e use A/D para manter o ponteiro na faixa verde.
   Fora da faixa o ar escapa e ele ouve; se o ponteiro chegar na ponta você solta o ar de uma vez. */
const QTE={on:false,x:0,drift:0,dT:0,t:0,el:null,needle:null,zone:null};
function qteUI(){if(QTE.el)return;const d=document.createElement('div');d.id='qte';
  d.innerHTML='<div class="qt">Ele está farejando o armário</div><div class="qbar"><div class="qzone"></div><div class="qneedle"></div></div>'+
    '<div class="qk">'+(isTouch?'Segure <b>RESPIRAR</b> e fique parado':'Segure <b>Espaço</b> para prender o ar &nbsp;·&nbsp; <b>A</b> <b>D</b> para controlar o fôlego')+'</div>';
  document.body.appendChild(d);QTE.el=d;QTE.needle=d.querySelector('.qneedle');QTE.zone=d.querySelector('.qzone')}
function breathQTE(dt){
  const on=state==='play'&&P.closet&&Wo.state==='hunt'&&huntOnPlayer();
  if(!on){if(QTE.on){QTE.on=false;QTE.el.style.display='none'}P.qte=false;return}
  if(!QTE.on){QTE.on=true;QTE.x=0;QTE.drift=0;QTE.dT=0;QTE.t=0;qteUI()}
  P.qte=true;QTE.el.style.display='block';QTE.t+=dt;
  /* o coração dispara: empurrões aleatórios no fôlego, mais fortes quando ele enfia a cara lá dentro e quanto mais tempo passa */
  QTE.dT-=dt;if(QTE.dT<=0){QTE.dT=rand(.7,1.3);const m=(Wo.hunt.ph==='peek'?1:.65)+Math.min(.6,QTE.t*.05);QTE.drift=(Math.random()<.5?-1:1)*rand(.5,1)*m*.42}
  const inp=isTouch?-QTE.x*2.4:((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0);
  QTE.x=clamp(QTE.x+(P.hold?QTE.drift+inp*1.1:QTE.drift*1.4)*dt,-1.05,1.05);
  const inZone=Math.abs(QTE.x)<.35;
  if(!inZone&&P.hold){P.hold=false;if(Math.random()<dt*2)playBuf('breath',.5,0,rand(1.1,1.25))}
  if(Math.abs(QTE.x)>=1){gasp();P.gaspLock=1.6;P.sus+=.5;QTE.x=0;shake=Math.max(shake,.25);tip('Você soltou o ar!',1.4)}
  QTE.needle.style.left=(50+QTE.x*50)+'%';QTE.zone.style.background=inZone&&P.hold?'rgba(120,150,90,.5)':'rgba(170,60,45,.5)'}
