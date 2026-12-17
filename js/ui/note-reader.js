let readFrom=null;
function showNote(n){state='read';readFrom=n;$('nt').textContent=n.t;$('nb').textContent=n.b;$('nc').textContent=isTouch?'Toque para fechar':'E, Espaço ou clique para fechar';$('note').style.display='grid';creak()}
function closeNote(){if(state!=='read')return;$('note').style.display='none';if(bagNote){bagNote=false;readFrom=null;state='inv';$('bag').style.display='grid';bagRender();return}state='play';const n=readFrom;readFrom=null;if(n&&!n.read){n.read=1;think(null,n.th,3.4)}if(!isTouch&&document.pointerLockElement!==cv)lock()}
addEventListener('keydown',e=>{if(state==='read'&&(e.code==='KeyE'||e.code==='Space'||e.code==='Escape'||e.code==='Enter')){e.preventDefault();e.stopImmediatePropagation();closeNote()}},true);
$('note').addEventListener('click',closeNote);$('note').addEventListener('touchstart',e=>{e.preventDefault();closeNote()},{passive:false});
