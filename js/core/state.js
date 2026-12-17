/* ---------- STATE ---------- */
const P={know:{},x:CARX-.9,z:ROADZ-2.05,y:0,vy:0,onG:true,yaw:-Math.PI/2,pitch:0,stam:100,batt:100,light:true,run:false,exh:false,bullets:0,ammo:0,bob:0,stepAcc:0,
  crouch:false,closet:false,hidden:false,breath:100,hold:false,holdBtn:false,sus:0,gaspLock:0,h:1.7,nearCl:false,bushTip:-99,gun:false,recoil:0,bi:-1,seen:{},cl:null,hp:100,lastHit:-99,nearIt:null,fuel:0,pours:0,cells:0,can:false,refuel:0};
const keys={};
const Wo={x:0,z:-42,dir:0,state:'wander',target:{x:0,z:0},speed:0,phase:0,lastSeen:-99,lastPos:{x:0,z:0},
  search:0,pause:0,stuck:0,sideT:0,side:1,hp:4,flee:0,stepAcc:0,lastChase:-99,dieT:0,grace:12,sniffT:0};
let state='menu',time=0,hbT=0,howlT=rand(18,30),shake=0,redA=0,endT=0,msgT=0,tipT=0,started=false;
