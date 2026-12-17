/* ---------- MENU ---------- */
if(noMouse){$('mtiny').textContent='Uivo precisa de teclado e mouse. Abra no computador para jogar.';$('mtiny').style.color='#c9a';$('go').disabled=true;$('go').style.opacity=.45}
function showPanel(id){for(const p of['pMain','pHow','pSet','pCred'])$(p).hidden=p!==id;const f=$(id).querySelector('button');if(f&&!isTouch)f.focus({preventScroll:true})}
document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{click();showPanel(b.dataset.p)}));
document.querySelectorAll('.mb.back').forEach(b=>b.addEventListener('click',()=>{click();showPanel('pMain')}));
function showMenu(title,lead,btn,showInfo){
  $('restart').hidden=true;ringHide();
  $('menu').style.display='grid';$('mt').textContent=title;$('ml').textContent=lead;$('go').textContent=btn;
  showPanel('pMain');
  $('hud').style.display=$('bars').style.display=$('cross').style.display=$('hidebox').style.display=$('act').style.display=$('inv').style.display=$('tr').style.display='none';
  $('leaf').style.opacity=$('slats').style.opacity=0;
}
$('go').addEventListener('click',()=>{
  initAudio();
  if(state==='caught')respawn();else if(state==='win')reset();
  $('menu').style.display='none';
  if(!isTouch)lock();
  if(!introDone){startIntro();return}
  enterPlay();
});
function enterPlay(){
  $('hud').style.display=$('bars').style.display='block';$('inv').style.display='flex';$('tr').style.display='flex';
  $('cross').style.display='block';
  const first=!started;started=true;state='play';
  if(first){for(const k in thought)delete thought[k];thinkQ.length=0;thinkT=0;P.idleT=0;P.cans=0;
    }
  setObj();
}
