/* granulado de filme: algumas texturas de ruído trocadas e deslocadas várias vezes por segundo */
{const tiles=[];for(let k=0;k<4;k++){const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d'),im=x.createImageData(192,192);
   for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);tiles.push(`url(${c.toDataURL()})`)}
 const gEl=document.getElementById('grain');let gi=0;setInterval(()=>{gi=(gi+1)%tiles.length;gEl.style.backgroundImage=tiles[gi];gEl.style.backgroundPosition=`${Math.random()*192|0}px ${Math.random()*192|0}px`},55)}
