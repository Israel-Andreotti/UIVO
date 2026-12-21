function startEscape(){HOOD.open=false;
  wolfPoseReset();state='escape';ET=0;esc={};P.closet=false;P.crouch=false;P.refuel=0;fuelUIHide();
  $('hud').style.display=$('bars').style.display=$('cross').style.display=$('hidebox').style.display=$('act').style.display=$('inv').style.display=$('tr').style.display='none';
  ['lbT','lbB'].forEach(i=>$(i).style.display='block');fpGun.visible=fpCan.visible=fpBottle.visible=false;$('tip').style.opacity=0;$('msg').style.opacity=0;
  if(mapOpen)toggleMap();
}
function escOnce(k,at){if(ET>=at&&!esc[k]){esc[k]=1;return true}return false}
function updateEscape(dt){
  ET+=dt;
  let cx=CARX;if(ET>3.2){const t=ET-3.2;cx=CARX+3.5*t*t}
  CAR.position.set(cx,groundY(cx,ROADZ),ROADZ);flash.intensity=0;carLamp.intensity=3;CAR.userData.hl.color.set(0xfff4d8);
  if(escOnce('a',.2)){playBuf('dclose',1.1,0,1);cap('Vamos...',1.6)}
  if(escOnce('b',.9)){if(SFX.ign){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX.ign;g.gain.value=.9;s.connect(g);g.connect(master);s.start(0,1.85,1.5)}else crank(10)}
  if(escOnce('c',2.6)){engine=startEngine(.6);thud(60,.6,0,.3);cap('Pegou!',1.4)}
  if(engine&&engine.src&&ET>3.2)engine.src.playbackRate.value=1+Math.min(.8,(ET-3.2)*.3);
  if(escOnce('d',2.9)){W.root.visible=true;W.eyes.forEach(e=>e.visible=true);roar(1,.2)}
  if(ET>=2.9&&ET<4.35){const wx=CARX+24-9*(ET-2.9);W.root.position.set(wx,groundY(wx,ROADZ),ROADZ+.2);W.root.rotation.set(0,-Math.PI/2,0);
    Wo.phase+=dt*30;const sw=Math.sin(Wo.phase);W.legs[0].rotation.x=sw*.9;W.legs[1].rotation.x=-sw*.9;W.arms[0].rotation.x=-sw-.5;W.arms[1].rotation.x=sw-.5;
    W.torso.rotation.x=.9;W.body.position.y=1.25+Math.abs(sw)*.15;W.jaw.rotation.x=.45}
  if(escOnce('e',4.35)){roar(1,.6);shake=1.3;thud(45,.9,0,.4);cap('',.1)}
  if(ET>=4.35&&ET<5.3){const k=(ET-4.35)/.95,wx=CARX+10.9-k*3,wz=ROADZ+.2+k*5;W.root.position.set(wx,groundY(wx,wz)+Math.sin(k*Math.PI)*2.2,wz);W.root.rotation.set(0,-.4,0)}
  if(escOnce('f',6.2))$('black').style.opacity=1;
  if(escOnce('g',7.2)){stopEngine();['lbT','lbB'].forEach(i=>$(i).style.display='none');$('black').style.opacity=0;state='win';
    if(document.pointerLockElement)document.exitPointerLock();
    showMenu('Você escapou','Às '+clockStr()+', você fugiu da serra. Pelo retrovisor, só a estrada vazia. E, ao longe, um uivo.','Jogar de novo');setTimeout(()=>howl(.35,-.4),900)}
  shake=Math.max(0,shake-dt*1.4);const vib=ET>2.6?.004+Math.min(.01,(ET-3.2)*.003):0;
  camera.position.set(cx-.25+rand(-1,1)*(vib+shake*.04),CAR.position.y+1.3+rand(-1,1)*(vib+shake*.04),ROADZ-.4);
  camera.rotation.set(-.05,-Math.PI/2+(ET>4.2&&ET<5.2?Math.sin((ET-4.2)*Math.PI)*.35:0),0);
}
