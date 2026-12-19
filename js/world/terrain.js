/* ground */
{
const g=new THREE.PlaneGeometry(2*(MAPR+40),2*(MAPR+40),220,220);g.rotateX(-Math.PI/2);
const p=g.attributes.position,cols=[];
for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i);
  p.setY(i,groundY(x,z));
  const k=rand(.6,1);const m=Math.random()<.5;
  if(Math.abs(z-ROADZ)<3.2)cols.push(.13*k,.1*k,.07*k);
  else cols.push((m?.10:.09)*k,(m?.11:.08)*k,(m?.07:.05)*k);
}
g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
scene.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,map:TEX.ground})));
}
function rawGround(x,z){const r=Math.sin(x*.08)*Math.cos(z*.07)*.6+Math.sin(x*.31+z*.2)*.15;
  const k=Math.min(1,Math.max(0,(Math.abs(z-ROADZ)-2.5)/3));let h=r*k+Math.sin(x*.05)*.25*(1-k);
  /* borda do mapa: o terreno sobe em morros irregulares, que fecham o vale */
  const R=Math.hypot(x,z),e=R-(MAPR-5);if(e>0){const a=Math.atan2(z,x),wob=1+.45*Math.sin(a*5+1.3)+.3*Math.sin(a*11+.4)+.15*Math.sin(x*.3+z*.27);
    h+=Math.min(26,e*e*.09*wob+e*.25)*(k*.7+.3)}
  return h}
function groundY(x,z){const g=rawGround(x,z);if(z<23*WS||z>40*WS+3)return g;const c=creekNear(x,z);if(c.d>=CRW)return g;const t=1-c.d/CRW;return g-1.05*t*t*(3-2*t)}
const inCreek=(x,z)=>creekNear(x,z).d<1.35&&Math.hypot(x,z)<CREEKR-2;
