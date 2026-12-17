/* QUANDO DESENHAR: jogando, todo quadro. Com a tela parada (pausa, mochila, bilhete, fim) só quando algo muda;
   no menu e nas falas, metade dos quadros basta, porque quase nada se mexe. */
const DRAW={state:'',left:0,last:0,key:0};
const STILL={pause:1,inv:1,read:1,win:1},SLOW={menu:1,talk:1};
for(const e of['resize','focus'])addEventListener(e,()=>{DRAW.left=3});
document.addEventListener('visibilitychange',()=>{DRAW.left=3});
function drawFrame(){
  const k=sceneKey(),now=performance.now();
  if(state!==DRAW.state){DRAW.state=state;DRAW.left=3}
  if(k!==DRAW.key){DRAW.key=k;DRAW.left=Math.max(DRAW.left,1)}
  if(DRAW.left>0)DRAW.left--;
  else if(STILL[state]||(SLOW[state]&&now-DRAW.last<31))return;
  DRAW.last=now;
  wolfEyeLight();cullUpdate(shadowsUpdate(k));
  renderer.render(scene,camera);
}
