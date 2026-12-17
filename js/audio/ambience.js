let creekSnd=null;const CREEKON={play:1,pause:1,inv:1,read:1,talk:1};
let ambT=rand(20,35),crackT=rand(25,40),droneT=rand(15,25);
const BRANCH_ON=[1.06,4.76];/* estalos dentro de branch.mp3 */
function ambient(dt){
  for(let i=SPRAYP.length-1;i>=0;i--){const s=SPRAYP[i],u=s.userData;u.t+=dt;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;s.position.z+=u.vz*dt;u.vx*=.9;u.vy=u.vy*.9-.3*dt;u.vz*=.9;
    s.scale.setScalar(.15+u.t*1.6);s.material.opacity=.7*(1-u.t/u.life);if(u.t>=u.life){scene.remove(s);s.material.dispose();SPRAYP.splice(i,1)}}
  for(const m of MIST){m.position.x+=m.userData.vx*dt;m.position.z+=m.userData.vz*dt;if(Math.hypot(m.position.x,m.position.z)>46){m.position.x*=-.9;m.position.z*=-.9}
    m.position.y=groundY(m.position.x,m.position.z)+.7}
  waterTex.offset.y-=dt*.35;
  if(AC){if(!creekSnd){const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=.6;
      const f2=AC.createBiquadFilter();f2.type='highpass';f2.frequency.value=500;const gg=AC.createGain();gg.gain.value=0;const pn=mkPanner(4,1.3);n.connect(f);f.connect(f2);f2.connect(gg);gg.connect(pn);n.start();creekSnd={gg,pn,f,v:0}}
    /* volume cheio até 8 m da água, sumindo aos poucos até 34 m (além da queda natural do som 3D); dentro de casa chega abafado.
       Volume e posição deslizam até o alvo, para nunca haver corte seco */
    const s=creekSnd,c=creekAt(P.x,P.z),on=CREEKON[state],k=clamp((34-c.d)/26,0,1),to=on?.16*k*k*(3-2*k)*(P.bi>=0?.5:1):0,e=1-Math.exp(-dt*2.2);
    s.v+=(to-s.v)*e;s.gg.gain.value=s.v;if(s.x===undefined||s.v<.001){s.x=c.x;s.z=c.z}s.x+=(c.x-s.x)*e*2;s.z+=(c.z-s.z)*e*2;setPos(s.pn,s.x,.2,s.z);
    creekSnd.f.frequency.value=1200+Math.sin(time*1.7)*250+Math.sin(time*4.3)*120}
  if(state!=='play'||!AC)return;
  ambT-=dt;if(ambT<=0){ambT=rand(28,55);owl()}
  crackT-=dt;if(crackT<=0){crackT=rand(30,70);const a=rand(0,6.28),r=rand(14,26),pos={x:P.x+Math.cos(a)*r,y:.3,z:P.z+Math.sin(a)*r,ref:4,roll:1};
    if(!playSeg('branch',.6,pos,rand(.9,1.1),pick(BRANCH_ON),.6)){burst('highpass',1600,.22,.035,pos,2);setTimeout(()=>burst('bandpass',900,.16,.05,pos,3),rand(70,140))}}
  /* clima de terror: sobe e some de tempos em tempos, baixo para não esconder os passos dele; passa pelo ambBus, que silencia na pausa */
  droneT-=dt;if(droneT<=0){droneT=rand(50,100);if(SFX.ambient){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SFX.ambient;g.gain.value=.35;s.connect(g);g.connect(ambBus);s.start()}}
}
function owl(){const t=AC.currentTime,a=rand(0,6.28),r=rand(18,32),pos={x:P.x+Math.cos(a)*r,y:7,z:P.z+Math.sin(a)*r,ref:5,roll:1},o=out(pos);
  const f=rand(360,420);for(const[dt,len,v]of[[0,.32,.13],[.55,.16,.08],[.78,.5,.12]]){const os=AC.createOscillator(),g=AC.createGain(),lf=AC.createBiquadFilter();
    os.type='sine';os.frequency.setValueAtTime(f*1.05,t+dt);os.frequency.exponentialRampToValueAtTime(f*.86,t+dt+len);lf.type='lowpass';lf.frequency.value=900;
    g.gain.setValueAtTime(0,t+dt);g.gain.linearRampToValueAtTime(v,t+dt+.06);g.gain.setValueAtTime(v,t+dt+len*.6);g.gain.linearRampToValueAtTime(0,t+dt+len);
    os.connect(lf);lf.connect(g);g.connect(o);os.start(t+dt);os.stop(t+dt+len+.05)}}
