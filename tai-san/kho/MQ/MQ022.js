import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ022',ten:'mở cửa sang cảnh',dai:1.0,che(t){const k=new K(),p=1-Math.abs(t*2-1);const w=Math.round(p*17);
 for(let x=-16;x<-16+w;x++)for(let y=-9;y<=9;y++)k.set(x,y,0,x===-16||y===-9||y===9?'#4a2f1e':(x+y+90)%5===0?'#8a5a34':'#a56b3e');
 for(let x=16-w+1;x<=16;x++)for(let y=-9;y<=9;y++)k.set(x,y,0,x===16||y===-9||y===9?'#4a2f1e':(x+y+90)%5===0?'#96683e':'#b57a48');
 if(p>.3){k.set(-2,0,1,'#f3b83a');k.set(2,0,1,'#f3b83a');k.set(-2,-1,1,'#f3b83a');k.set(2,-1,1,'#f3b83a');}if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
