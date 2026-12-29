import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ021',ten:'chia đôi màn hình',dai:0.9,che(t){const k=new K(),p=1-Math.abs(t*2-1);const w=Math.round(p*17);
 for(let x=-16;x<-16+w;x++)for(let y=-9;y<=9;y++)k.set(x,y,0,(x+y+90)%6===0?'#2f7a6b':'#159a97');
 for(let x=16-w+1;x<=16;x++)for(let y=-9;y<=9;y++)k.set(x,y,0,(x+y+90)%6===0?'#c94f1e':'#f2621b');
 if(p>.45)for(let y=-9;y<=9;y++)k.set(0,y,1,'#f6f1e2');if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
