/* AVISO DE MISSÃO: cartaz no topo da tela quando a missão começa, quando um objetivo é descoberto ou concluído e na hora de fugir.
   Quem chama é setObj() (hud.js), que roda a cada mudança; P.mseen guarda o que já foi avisado.
   O aviso espera as falas terminarem e não aparece no meio de uma perseguição, escondido ou com o mapa aberto. */
const MPOP={q:[],cur:null,t:0,wait:0};
function missionClear(){MPOP.q.length=0;MPOP.cur=null;MPOP.wait=0;$('mpop').classList.remove('on');document.querySelector('#hud .mc').classList.remove('ping')}
/* rows: linhas do cartão [id, concluído, texto]; go: tudo pronto. O aviso diz só o objetivo, nunca como resolver: descobrir é parte do jogo */
function missionNews(rows,go){
  const S=P.mseen=P.mseen||{},add=(kind,head,title,sub)=>{if(!MPOP.q.length&&!MPOP.cur)MPOP.wait=1.8;MPOP.q.push({kind,head,title,sub})};
  if(go){for(const r of rows)S[r[0]]=S[r[0]+'ok']=1;if(!S.go){S.go=1;MPOP.q.length=0;add('go','Hora de fugir','Entre no carro e fuja!','Está tudo pronto.')}return}
  if(!rows.length){if(!S.start){S.start=1;add('new','Sua missão','Descubra o que houve com o carro','')}return}
  const left=rows.filter(r=>!r[1]).map(r=>r[2].toLowerCase());
  for(const[id,ok,lb]of rows){
    if(ok&&!S[id+'ok']){S[id]=S[id+'ok']=1;add('done','Objetivo concluído',id==='fuel'?'Tanque cheio':lb,left.length?'Ainda falta: '+left.join(' e ')+'.':'')}
    else if(!ok&&!S[id]){S[id]=1;add('new','Novo objetivo',lb,'')}}
}
function updateMissionPop(dt){
  const M=MPOP,el=$('mpop');if(!M.cur&&!M.q.length)return;
  if(state!=='play'){el.classList.remove('on');return}/* fala, pausa, bilhete: some e volta depois com o tempo que faltava */
  if(M.cur){if(mapOpen){el.classList.remove('on');return}
    M.t-=dt;if(M.t<=0){M.cur=null;M.wait=.7;el.classList.remove('on');document.querySelector('#hud .mc').classList.remove('ping')}else el.classList.add('on');return}
  if(Wo.state==='chase'||P.hidden||P.qte||mapOpen)return;
  M.wait-=dt;if(M.wait>0)return;
  const m=M.cur=M.q.shift();M.t=m.kind==='done'?4:5;
  $('mph').textContent=m.head;$('mpt').textContent=m.title;$('mps').textContent=m.sub;$('mps').style.display=m.sub?'':'none';
  el.className=m.kind;void el.offsetWidth;el.classList.add('on');document.querySelector('#hud .mc').classList.add('ping');
  thud(m.kind==='done'?110:82,.3,0,.35);burst('highpass',2400,.05,.16,0);
}
