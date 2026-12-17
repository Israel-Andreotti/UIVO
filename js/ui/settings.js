/* modo teste sem lobisomem: pelo Ajustes ou pelo endereço com #semlobisomem */
let NOWOLF=/semlobisomem/i.test(location.hash+location.search);
document.querySelectorAll('.nowolf').forEach(i=>{i.checked=NOWOLF;i.addEventListener('change',()=>{NOWOLF=i.checked;document.querySelectorAll('.nowolf').forEach(j=>j.checked=NOWOLF);if(!NOWOLF&&state==="play"){Wo.x=clamp(P.x+30,-40,40);Wo.z=clamp(P.z+30,-40,40);Wo.grace=8;W.root.visible=true}})});
const VIS={g:1.45,c:.95};
try{const v=JSON.parse(localStorage.getItem('uivo-vis')||'null');if(v&&v.g)Object.assign(VIS,v)}catch(e){}
function applyVis(){renderer.domElement.style.filter=`brightness(${VIS.g}) contrast(${VIS.c})`;
  document.querySelectorAll('.gam').forEach(i=>i.value=VIS.g);document.querySelectorAll('.con').forEach(i=>i.value=VIS.c);document.querySelectorAll('.gv').forEach(e=>e.textContent=VIS.g.toFixed(2));document.querySelectorAll('.cv').forEach(e=>e.textContent=VIS.c.toFixed(2));
  try{localStorage.setItem('uivo-vis',JSON.stringify(VIS))}catch(e){}}
document.querySelectorAll('.gam').forEach(i=>i.addEventListener('input',()=>{VIS.g=+i.value;applyVis()}));
document.querySelectorAll('.con').forEach(i=>i.addEventListener('input',()=>{VIS.c=+i.value;applyVis()}));
applyVis();
