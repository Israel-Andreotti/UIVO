/* ---------- MOCHILA (Tab ou I): pausa o jogo e mostra tudo que você carrega ---------- */
const ICO=id=>{const e=document.querySelector('#'+id+' svg');return e?e.outerHTML:''};
const ICO_KEY='<svg viewBox="0 0 40 40"><circle cx="13" cy="20" r="7" fill="none" stroke="#c9a640" stroke-width="3.5"/><rect x="19" y="18.3" width="16" height="3.4" fill="#c9a640"/><rect x="28" y="21" width="3" height="5" fill="#c9a640"/><rect x="32" y="21" width="3" height="4" fill="#c9a640"/></svg>';
const ICO_AXE='<svg viewBox="0 0 40 40"><rect x="18" y="5" width="3.5" height="31" rx="1.5" fill="#8a5a30" transform="rotate(18 20 20)"/><path d="M12 7 L24 9 L23 17 L11 19 Q7 13 12 7Z" fill="#a8acb2"/><path d="M11 19 Q7 13 12 7" stroke="#e8ecf0" stroke-width="1.5" fill="none"/></svg>';
const ICO_BAT='<svg viewBox="0 0 40 40"><rect x="6" y="13" width="28" height="20" rx="2" fill="#1d1d1a"/><rect x="6" y="13" width="28" height="5" fill="#2e2e2a"/><rect x="10" y="9" width="5" height="4" fill="#b8c8a0"/><rect x="25" y="9" width="5" height="4" fill="#b8c8a0"/><text x="20" y="28" fill="#6a7a3a" font-size="8" text-anchor="middle" font-family="sans-serif">12V</text></svg>';
const ICO_AMMO='<svg viewBox="0 0 40 40"><path d="M9 18 Q9 9 13.5 5 Q18 9 18 18Z" fill="#dfe5ec"/><path d="M9 18 Q9 9 13.5 5 Q11.6 10 11.8 18Z" fill="#fff"/><rect x="9" y="18" width="9" height="14" fill="#aab2bc"/><rect x="9" y="18" width="2.8" height="14" fill="#d3d9e0"/><rect x="8" y="32" width="11" height="3" rx="1" fill="#7c848e"/><path d="M22 18 Q22 9 26.5 5 Q31 9 31 18Z" fill="#dfe5ec"/><path d="M22 18 Q22 9 26.5 5 Q24.6 10 24.8 18Z" fill="#fff"/><rect x="22" y="18" width="9" height="14" fill="#aab2bc"/><rect x="22" y="18" width="2.8" height="14" fill="#d3d9e0"/><rect x="21" y="32" width="11" height="3" rx="1" fill="#7c848e"/></svg>';
let bagSel=0,bagList=[];
function bagItems(){slotsSync();const L=[],eq=k=>(P.sel||'gun')===k,ek=k=>String(P.slots.indexOf(k)+1);
  if(P.gun)L.push({k:'gun',n:'Espingarda',q:P.ammo,ico:ICO('sGun'),eq:eq('gun'),meta:'Balas de prata: '+P.ammo,d:'Espingarda velha do Seu Tonho. Cada bala de prata é um tiro, e o estampido chama ele de longe.',a:[['Equipar',()=>{P.sel='gun';click()},ek('gun')]]});
  else if(P.ammo)L.push({k:'ammo',n:'Balas de prata',q:P.ammo,ico:ICO_AMMO,meta:P.ammo+' no bolso',d:'Sem uma arma, não servem de nada.',a:[]});
  if(P.rocks)L.push({k:'rock',n:'Pedras',q:P.rocks,ico:ICO('sRock'),eq:eq('rock'),meta:P.rocks+' de 4',d:'Jogue longe para fazer barulho e atrair ele para outro lado.',a:[['Equipar',()=>{P.sel='rock';click()},ek('rock')],['Largar',()=>dropItem('rock'),'Q']]});
  if(P.spray)L.push({k:'spray',n:'Spray de urso',q:P.spray,ico:ICO('sSpray'),eq:eq('spray'),meta:'Cargas: '+P.spray,d:'Spray de pimenta. Bem de perto, faz ele fugir por alguns segundos.',a:[['Equipar',()=>{P.sel='spray';click()},ek('spray')],['Largar',()=>dropItem('spray'),'Q']]});
  if(P.meds)L.push({k:'med',n:'Curativo',q:P.meds,ico:ICO('sMed'),eq:eq('med'),meta:P.meds+' de 3',d:'Gaze, esparadrapo e antisséptico. Leva alguns segundos parado.',a:[['Usar',()=>{if(P.hp>=100){tip('Você não está ferido.',1.5);return}closeBag();startHeal()},'Enter'],['Equipar',()=>{P.sel='med';click()},ek('med')],['Largar',()=>dropItem('med'),'Q']]});
  if(P.cells)L.push({k:'cell',n:'Pilha',q:P.cells,ico:ICO('sCell'),eq:eq('cell'),meta:'Lanterna em '+Math.round(P.batt)+'%',d:'Pilha grande para a lanterna. Trocar enche a carga.',a:[['Usar',()=>{useCell();bagRender()},'Enter'],['Equipar',()=>{P.sel='cell';click()},ek('cell')],['Largar',()=>dropItem('cell'),'Q']]});
  if(P.key)L.push({k:'key',n:'Chavinha',ico:ICO_KEY,meta:'Item-chave',d:'Uma chave pequena de cadeado. Deve abrir alguma coisa do Seu Tonho.',a:[]});
  if(P.axe)L.push({k:'axe',n:'Machado',ico:ICO_AXE,meta:'Item-chave',d:'Pesado e afiado. Dá para cortar a árvore caída na estrada, mas faz muito barulho.',a:[]});
  if(P.can)L.push({k:'can',n:P.canP?canName(P.canP):'Gasolina',ico:ICO('sCan'),meta:'Nas mãos',d:(P.canP&&P.canP.size==='bottle'?'Pouca gasolina, mas ajuda.':P.canP&&P.canP.size==='half'?'Pela metade. Ainda pesa.':'Cheio e pesado.')+' Leve até a tampa do tanque, atrás do carro, do lado direito.',a:[['Largar',()=>dropItem('can'),'Q']]});
  if(P.batCar)L.push({k:'carbat',n:'Bateria de carro',ico:ICO_BAT,meta:'Nas mãos',d:'Bateria de 12 volts, carregada. Vai debaixo do capô.',a:[['Largar',()=>dropItem('carbat'),'Q']]});
  for(const it of L)it.grp=SLOTID[it.k]?'slot':'key';
  const so=it=>P.slots.indexOf(it.k);
  return [...L.filter(i=>i.grp==='slot').sort((a,b)=>so(a)-so(b)),...L.filter(i=>i.grp==='key')]}
function bagRender(){bagList=bagItems();if(bagSel>=bagList.length)bagSel=Math.max(0,bagList.length-1);
  const cell=(it,i,sn)=>'<div class="bc'+(i===bagSel?' sel':'')+'" data-i="'+i+'">'+(sn?'<span class="sn">'+sn+'</span>':'')+it.ico+(it.q!==undefined?'<span class="q">'+it.q+'</span>':'')+(it.eq?'<span class="eq" style="left:auto;right:6px">EM MÃOS</span>':'')+'</div>';
  const sl=bagList.map((it,i)=>[it,i]).filter(([it])=>it.grp==='slot'),kl=bagList.map((it,i)=>[it,i]).filter(([it])=>it.grp==='key');
  let h='';for(let j=0;j<SLOTN;j++){const e=sl[j];h+=e?cell(e[0],e[1],j+1):'<div class="bc empty"><span class="sn">'+(j+1)+'</span></div>'}
  $('bgrid').innerHTML=h;$('bkey').innerHTML=kl.length?kl.map(([it,i])=>cell(it,i)).join(''):'<div class="none">Nada por enquanto.</div>';$('bcap').textContent=sl.length+' / '+SLOTN+' espaços';
  const it=bagList[bagSel];$('bdet').innerHTML=it?'<div class="bi">'+it.ico+'</div><h3>'+it.n+'</h3><div class="meta">'+it.meta+'</div><p>'+it.d+'</p><div class="acts">'+it.a.map((a,i)=>'<button data-a="'+i+'">'+a[0]+'<kbd>'+a[2]+'</kbd></button>').join('')+'</div>'
    :'<h3>Mochila vazia</h3><p>Procure dentro de armários, gavetas e caixas.</p>';
  $('bhp').firstChild.style.width=P.hp+'%';$('bhp').firstChild.style.background=P.hp<35?'#b4402c':'#7a2018';$('bhpn').textContent=Math.round(P.hp);
  $('blt').firstChild.style.width=P.batt+'%';$('blt').firstChild.style.background=P.batt<25?'#b4402c':'#b8913a';$('bltn').textContent=Math.round(P.batt)+'%';$('bclk').textContent=clockStr()+(isLate()?' · ele está mais agressivo':'');
  const K=P.know||{},o=[];if(K.fuel)o.push([P.fuel>=FUELNEED,'Gasolina '+(P.batIn?P.fuel+'%':(P.pours?'despejada '+P.pours+'×':'—'))]);if(K.bat||P.batIn)o.push([P.batIn,'Bateria do carro']);if(K.tree||TREEX.cleared)o.push([TREEX.cleared,'Estrada livre']);
  $('bobj').innerHTML=o.length?o.map(([ok,t])=>'<div class="'+(ok?'ok':'no')+'">'+(ok?'✔ ':'✘ ')+t+'</div>').join('')+(escReady()?'<div class="ok">Tudo pronto. Fuja!</div>':''):'<div class="no">O carro morreu. Ainda não sei o que ele tem.</div>';
  const rn=NOTES.filter(n=>n.read);$('bnotes').innerHTML=rn.length?rn.map(n=>'<button data-n="'+NOTES.indexOf(n)+'">📄 '+n.t+'</button>').join(''):'<div class="none">Nenhuma anotação encontrada.</div>'}
let bagNote=false;
function openBag(){if(state!=='play')return;state='inv';bagSel=Math.max(0,bagItems().findIndex(i=>i.eq));bagRender();$('bag').style.display='grid';click();
  try{if(document.pointerLockElement)document.exitPointerLock()}catch(_){}}
function closeBag(){if(state!=='inv')return;$('bag').style.display='none';state='play';click();if(!isTouch)lock()}
for(const gid of['bgrid','bkey'])$(gid).addEventListener('click',e=>{const c=e.target.closest('.bc');if(!c||c.dataset.i===undefined)return;bagSel=+c.dataset.i;bagRender()});
for(const gid of['bgrid','bkey'])$(gid).addEventListener('dblclick',e=>{const c=e.target.closest('.bc');if(!c||c.dataset.i===undefined)return;bagSel=+c.dataset.i;const it=bagList[bagSel];if(it&&it.a[0]){it.a[0][1]();if(state==='inv')bagRender()}});
$('bdet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const it=bagList[bagSel];if(it&&it.a[+b.dataset.a]){it.a[+b.dataset.a][1]();if(state==='inv')bagRender()}});
$('bnotes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;bagNote=true;$('bag').style.display='none';showNote(NOTES[+b.dataset.n])});
$('bag').addEventListener('mousedown',e=>{if(e.target===$('bag'))closeBag()});
addEventListener('keydown',e=>{
  if(state==='play'&&(e.code==='Tab'||e.code==='KeyI')){e.preventDefault();e.bagHandled=true;openBag();return}
  if(state!=='inv')return;e.bagHandled=true;e.preventDefault();
  const c=e.code,n=bagList.length;
  if(c==='Tab'||c==='KeyI'||c==='Escape'){closeBag();return}
  if(n&&(c==='ArrowRight'||c==='KeyD'))bagSel=(bagSel+1)%n;else if(n&&(c==='ArrowLeft'||c==='KeyA'))bagSel=(bagSel-1+n)%n;
  else if(n&&(c==='ArrowDown'||c==='KeyS')){const f=bagList.findIndex(i=>i.grp==='key');if(f>=0&&bagSel<f)bagSel=f}else if(n&&(c==='ArrowUp'||c==='KeyW')){if(bagList[bagSel]&&bagList[bagSel].grp==='key')bagSel=0}
  else if(c==='Enter'||c==='KeyE'||c==='Space'){const it=bagList[bagSel];if(it&&it.a[0])it.a[0][1]()}
  else if(c==='KeyQ'){const it=bagList[bagSel];const d=it&&it.a.find(a=>a[0]==='Largar');if(d)d[1]()}
  else if(/^Digit[1-3]$/.test(c)){const k=SELS()[+c.slice(5)-1];if(k&&selOk(k)){P.sel=k;click()}}
  if(state==='inv')bagRender()});
