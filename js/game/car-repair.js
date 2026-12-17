/* ---------- ESCAPE ---------- */
let ET=0,esc={},fuelSrc=null;
/* some em ~0,2 s, para não cortar com um estalo */
function stopFuel(){if(fuelSrc){try{const t=AC.currentTime;fuelSrc.vol.setTargetAtTime(0,t,.05);fuelSrc.stop(t+.3)}catch(e){}fuelSrc=null}}
const HOOD={open:false,t:0};
/* animação da troca: a bateria velha sai do cofre e vai pro chão; a nova sai da mão, passa por cima do motor e desce no encaixe; a câmera olha pro motor */
const BSEAT=new THREE.Vector3(1.65,.745,.5),BOLD=new THREE.Vector3(2.55,0,1.15);
function animBattery(u,dt){const ik=P.install>0?Math.min(1,P.install/3):0,sm=t=>t*t*(3-2*t),bd=u.batDead,bn=u.batNew;
  bd.visible=true;
  if(P.batIn){bd.position.copy(BOLD);bd.rotation.set(0,.6,0)}
  else if(ik>0){const a=clamp(ik/.33,0,1);if(a<.4){bd.position.set(BSEAT.x,BSEAT.y+sm(a/.4)*.45,BSEAT.z)}
    else{const t=sm((a-.4)/.6);bd.position.set(lerp(BSEAT.x,BOLD.x,t),lerp(BSEAT.y+.45,BOLD.y,t)+Math.sin(t*Math.PI)*.25,lerp(BSEAT.z,BOLD.z,t))}bd.rotation.set(0,a*.6,0)}
  else{bd.position.copy(BSEAT);bd.rotation.set(0,0,0)}
  bn.visible=!!P.batIn||ik>.33;
  if(!P.batIn&&ik>.33&&P.instFrom){const t=clamp((ik-.33)/.37,0,1),ab=BSEAT.clone();ab.y+=.45;
    if(t<.75){const e=sm(t/.75);bn.position.lerpVectors(P.instFrom,ab,e);bn.position.y+=Math.sin(e*Math.PI)*.15;bn.rotation.set(0,(1-e)*.8,0)}
    else{bn.position.lerpVectors(ab,BSEAT,sm((t-.75)/.25));bn.rotation.set(0,0,0)}}
  else if(P.batIn){bn.position.copy(BSEAT);bn.rotation.set(0,0,0)}
  if(ik>0&&ik<1){/* olhar pro motor */const w=CAR.localToWorld(BSEAT.clone()),dx=w.x-P.x,dz=w.z-P.z,ty=Math.atan2(-dx,-dz),tp=Math.atan2(w.y-(P.y+P.h),Math.hypot(dx,dz));
    let dy=ty-P.yaw;while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;const kk=Math.min(1,dt*3.5);P.yaw+=dy*kk;P.pitch+=(tp-P.pitch)*kk}}
function tryStart(){if(time-(P.startT||-9)<2.5)return;P.startT=time;const pp={x:CARX,y:1,z:ROADZ,ref:3};
  if(!P.batIn){burst('highpass',2600,.08,.25,pp);setTimeout(()=>burst('highpass',2600,.08,.25,pp),180);
    if(P.know.bat)think(null,'Nada. Sem bateria não adianta.',3);else talk('start0',['Nada. Só um clique... nem o painel acende.','Melhor dar uma olhada debaixo do capô.']);return}
  if(SFX.ign){const s=playBuf('ign',.7,0,1);setTimeout(()=>{try{s&&s.stop()}catch(e){}},1500)}
  if(P.fuel<FUELNEED){const had=P.know.fuel;P.know.fuel=true;setObj();
    setTimeout(()=>{if(!had)talk('fuel0',['O motor gira, mas não pega...','O ponteiro da gasolina tá no zero. Vou precisar achar combustível por aí.']);else think(null,P.fuel>0?'Gira, mas ainda não pega. Falta gasolina.':'Seco. Sem gasolina não vai.',3.4)},1500);return}
  if(!TREEX.cleared){setTimeout(()=>{think(null,'Pegou! ...mas não adianta sair se a estrada não estiver livre.',3.4);if(!P.know.tree)think('hint_road','Vou olhar a estrada lá na frente, pro leste.',3)},1500);P.startT=time+1;return}
}
