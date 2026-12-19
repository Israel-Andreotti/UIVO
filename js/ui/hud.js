const HEART='<svg viewBox="0 0 30 27"><path d="M15 26 C5 18 1 13 1 8 A6.8 6.8 0 0 1 15 5 A6.8 6.8 0 0 1 29 8 C29 13 25 18 15 26Z" fill="FILL" stroke="#000" stroke-width="1.4" stroke-opacity=".6"/></svg>';
$('hearts').innerHTML=[0,1,2].map(()=>'<div class="heart">'+HEART.replace('FILL','#2a1214')+'<div class="hf">'+HEART.replace('FILL','#8e1d14')+'</div></div>').join('');
let hudKey='',lastHp=100,SNIFF=false,unlockedT=0,fuelHide=null;
/* painel de abastecimento: o galão esvazia, gotas caem e o ponteiro do tanque sobe (o ponteiro só aparece com bateria, como no painel do carro) */
function fuelUI(k,done){const u=$('fuelui');u.classList.add('on');u.classList.toggle('done',!!done);clearTimeout(fuelHide);
  $('fcLvl').setAttribute('y',(40+64*k).toFixed(1));$('fcWave').setAttribute('transform','translate(0 '+(64*k).toFixed(1)+')');$('fcDrops').style.display=done?'none':'';
  const lvl=Math.min(1,(P.fuel+(done?0:k*(P.canP?P.canP.amt:30)))/FUELNEED),dial=!!P.batIn;$('fgDial').style.display=dial?'':'none';$('fgUnk').style.display=dial?'none':'';
  $('fgNeedle').setAttribute('transform','rotate('+(lvl*180).toFixed(1)+')');$('fgArc').setAttribute('stroke-dasharray',(lvl*100).toFixed(1)+' 100');
  $('fuelbar').firstElementChild.style.width=(k*100).toFixed(1)+'%';
  $('fueltxt').textContent=done?(dial?'Tanque em '+P.fuel+'%':'Despejado no tanque (+'+(P.lastAmt||0)+'%)'):(dial?'Tanque em '+Math.round(lvl*100)+'%':'Abastecendo… '+Math.round(k*100)+'%')}
/* painel de instalação da bateria: os bornes descem e são apertados (chave girando), faísca no fim */
let batHide=null;
function batUI(k,done){const u=$('batui');u.classList.add('on');u.classList.toggle('done',!!done);clearTimeout(batHide);
  const a=clamp(k/.45,0,1),b=clamp((k-.45)/.45,0,1);$('bcl1').setAttribute('transform','translate(-27 '+(-44+a*8).toFixed(1)+')');$('bcl2').setAttribute('transform','translate(27 '+(-44+b*8).toFixed(1)+')');
  $('bwrench').setAttribute('transform','rotate('+(k*720%360).toFixed(0)+')');$('bring').setAttribute('stroke-dasharray',(k*100).toFixed(1)+' 100');$('bspark').setAttribute('opacity',done?1:(k>.9?.6:0));
  $('batbar').firstElementChild.style.width=(k*100).toFixed(1)+'%';$('battxt').textContent=done?'Bateria instalada. O painel acendeu.':k<.45?'Encaixando o borne positivo… '+Math.round(k*100)+'%':k<.9?'Apertando o negativo… '+Math.round(k*100)+'%':'Quase… '+Math.round(k*100)+'%'}
/* anel de progresso no centro: ações que exigem segurar E (abastecer, trocar bateria, escorar porta, cortar árvore) e o curativo */
let ringK=-1;
function ringUI(k,label,hold){const r=$('ring');r.classList.add('on');r.classList.toggle('done',k>=1);$('ringp').setAttribute('stroke-dashoffset',(100-k*100).toFixed(1));
  const t=(hold&&k<1?'<kbd>E</kbd>':'')+label;if($('ringt').innerHTML!==t)$('ringt').innerHTML=t;ringK=k}
function ringHide(){if(ringK<0)return;ringK=-1;$('ring').classList.remove('on','done')}
const holdingE=()=>!!keys.KeyE;
function batUIHide(ms){clearTimeout(batHide);batHide=setTimeout(()=>$('batui').classList.remove('on','done'),ms||0)}
function fuelUIHide(ms){clearTimeout(fuelHide);fuelHide=setTimeout(()=>$('fuelui').classList.remove('on','done'),ms||0)}
/* se o navegador recusar ou perder o travamento do mouse durante o jogo, mostra o aviso em vez de deixar a câmera parada sem explicação */
function relockHint(dt){if(isTouch)return;const off=state==='play'&&document.pointerLockElement!==cv;unlockedT=off?unlockedT+dt:0;$('relock').style.display=unlockedT>.35?'block':'none'}
document.addEventListener('pointerlockerror',()=>{if(state==='play')unlockedT=1});
function updateHUD(nearX){

  const hf=document.querySelectorAll('#hearts .hf');for(let i=0;i<3;i++)hf[i].style.width=Math.round(clamp((P.hp-i*100/3)/(100/3),0,1)*100)+'%';
  if(P.hp<lastHp-1){const h=$('hearts');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit')}lastHp=P.hp;
  {const segs=document.querySelectorAll('#sLight .bat b');segs.forEach((e,i)=>{const v=clamp(P.batt/25-i,0,1);e.classList.toggle('f',v>0);e.style.opacity=v>0?(.35+.65*v).toFixed(2):1});
   document.querySelector('#sLight .bat').classList.toggle('low',P.batt<25)}
  slotsSync();
  const key=[P.light,P.gun,P.ammo,P.rocks||0,P.meds||0,P.can,P.sel,P.spray||0,P.cells||0,P.slots.join('|'),P.batCar].join();
  if(key!==hudKey){hudKey=key;$('sLight').classList.toggle('on',P.light);$('sLight').classList.toggle('off',!P.light);$('beam').style.display=P.light?'':'none';
    $('sGun').classList.toggle('off',!P.gun);$('nAmmo').textContent=P.ammo;$('sRock').classList.toggle('off',!P.rocks);$('nRock').textContent=P.rocks||0;
    for(const[id,k]of[['sGun','gun'],['sRock','rock'],['sMed','med'],['sSpray','spray'],['sCell','cell']])$(id).classList.toggle('sel',(P.sel||'gun')===k);
    $('sSpray').classList.toggle('off',!P.spray);$('nSpray').textContent=P.spray||0;$('sCell').classList.toggle('off',!P.cells);$('nCell').textContent=P.cells||0;
    $('sMed').classList.toggle('off',!P.meds);$('nMed').textContent=P.meds||0;$('cellb').style.display=P.cells?'flex':'none';$('cellbn').textContent='×'+(P.cells||0);$('sCan').classList.toggle('off',!P.can);
    for(const k in SLOTID){const el=$(SLOTID[k]),i=P.slots.indexOf(k);el.style.display=i<0?'none':'';el.style.order=i;if(i>=0)el.querySelector('.k').textContent=i+1}
    for(let i=0;i<SLOTN;i++){const el=$('sE'+i);el.style.display=i<P.slots.length?'none':'';el.style.order=i;el.querySelector('.k').textContent=i+1}
    $('sCan').style.order=9;$('sCan').style.display=P.can?'':'none';$('sCarBat').style.order=10;$('sCarBat').style.display=P.batCar?'':'none';$('sCarBat').classList.toggle('off',!P.batCar)}
  let t='',k='E';
  if(P.qte){}else if(SNIFF&&P.hidden){const back=!P.closet||P.lean>.6;
    if(P.closet&&SNIFF==='front'){t=back?'prepare-se para prender a respiração':'ele parou na frente: segure para recuar da porta';k=back?'Espaço':'S'}
    else if(P.closet&&SNIFF==='peek'){t=back&&P.hold?'não se mexa...':back?'prenda a respiração':P.hold?'recue da porta':'recue e prenda a respiração';k=back?'Espaço':P.hold?'S':'S + Espaço'}
    else if(SNIFF==='near'&&P.sus<.4&&!P.hold){t='ele está por perto: fique quieto e poupe o ar';k=''}
    else{t=P.hold?'segurando a respiração...':'ele está farejando: segure para prender a respiração';k='Espaço'}}
  else if(P.closet){t='sair do '+P.cl.label}else if(nearX&&interText(nearX)){t=interText(nearX)}
  /* dicas dos itens na mão: curativo com E quando estiver ferido, pilha com R quando a lanterna estiver fraca */
  else if(P.sel==='med'&&P.meds&&P.hp<100){t='fazer o curativo'}
  else if(P.cells&&P.batt<97&&(P.sel==='cell'||P.batt<25)){t='trocar a pilha da lanterna';k='R'}
  if(t&&state==='play'&&!P.refuel&&!P.heal&&!P.vault){$('actt').textContent=t;$('actk').textContent=k;$('actk').style.display=k?'':'none';$('act').style.display='flex'}else $('act').style.display='none';
}
const escReady=()=>P.fuel>=FUELNEED&&P.batIn&&TREEX.cleared;
function setObj(){
  const f=Math.min(P.fuel,FUELNEED),ok=v=>v?'✔':'✘';
  const K=P.know||{},parts=[];if(K.bat||P.batIn)parts.push('Bateria '+ok(P.batIn));if(K.tree||TREEX.cleared)parts.push('Estrada '+ok(TREEX.cleared));
  const unk=!(K.fuel&&(K.bat||P.batIn)&&(K.tree||TREEX.cleared));
  /* cartão de missão: título conforme a fase, itens descobertos como checklist e o que está nas mãos */
  const go=escReady(),rows=[];P.objNew=P.objNew||{};
  if(K.fuel){const pips=P.batIn?'<span class="rt"><i class="fbar"><b style="width:'+f+'%"></b></i>'+f+'%</span>':'<span class="rt">'+(P.pours?'despejado '+P.pours+'×':'tanque vazio?')+'</span>';rows.push(['fuel',f>=FUELNEED,'Encher o tanque',pips])}
  if(K.bat||P.batIn)rows.push(['bat',!!P.batIn,P.batIn?'Bateria instalada':'Trocar a bateria',''])
  if(K.tree||TREEX.cleared)rows.push(['tree',!!TREEX.cleared,TREEX.cleared?'Estrada livre':'Tirar a árvore da estrada',''])
  for(const r of rows)if(!P.objNew[r[0]])P.objNew[r[0]]=P.objInit?performance.now():1;P.objInit=true;
  const title=go?'Tudo pronto. Entre no carro e fuja!':!rows.length?'Descubra o que houve com o carro':'Conserte o carro e fuja da serra';
  let h=rows.map(([id,d,lb,rt])=>'<div class="mr'+(d?' done':'')+(performance.now()-(P.objNew[id]||0)<2400?' new':'')+'"><span class="bx">'+(d?'✓':'')+'</span><span class="ml">'+lb+'</span>'+rt+'</div>').join('');
  if(!rows.length)h='<div class="mr unk"><span class="bx">?</span><span class="ml">O motor morreu do nada</span></div><div class="hint">Tente dar partida ou olhe debaixo do capô.</div>';
  else if(unk&&!go)h+='<div class="mr unk"><span class="bx">?</span><span class="ml">Pode haver mais algum problema…</span></div>';
  $('mtit').textContent=title;if($('obj').dataset.h!==h){$('obj').dataset.h=h;$('obj').innerHTML=h;if(/ new"/.test(h))setTimeout(setObj,2500)}document.querySelector('#hud .mc').classList.toggle('go',go);
  $('mchips').innerHTML=(P.can?'<span>Nas mãos: '+(P.canP?canName(P.canP).toLowerCase():'gasolina')+'</span>':'')+(P.batCar?'<span>Nas mãos: bateria</span>':'')+(P.ammo&&!P.gun?'<span>Balas de prata: '+P.ammo+'</span>':'')+(P.key?'<span>Chavinha</span>':'')+(P.axe?'<span>Machado</span>':'');
  $('sub').textContent=['Pedras: '+(P.rocks||0),P.meds?'curativos: '+P.meds:'',P.spray?'spray: '+P.spray:''].filter(Boolean).join(' · ');
  
  
}
function relPan(x,z){const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1;return(dx/d)*Math.cos(P.yaw)+(dz/d)*(-Math.sin(P.yaw))}
