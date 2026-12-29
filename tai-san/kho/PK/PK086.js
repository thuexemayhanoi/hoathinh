// kính lúp — phụ kiện Thu Hà 24 tuổi. kính lúp tay cầm gỗ nghiêng, vành đồng tròn, mặt kính xanh nhạt vệt sáng.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK086',ten:'kính lúp',gan:'tayP',
 dung(){const k=new K();for(let i=0;i<=9;i++){k.set(Math.round(i*.4),i,0,'#5a4632');k.set(Math.round(i*.4)+1,i,0,'#6e563e');}for(let a=0;a<28;a++){const t=a/28*6.283;k.set(Math.round(4+Math.cos(t)*6.5),Math.round(16+Math.sin(t)*6.5),0,'#c9972f');k.set(Math.round(4+Math.cos(t)*6.5),Math.round(16+Math.sin(t)*6.5),1,'#e8b13a');}for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)if(x*x+y*y<30&&(x+y)%3===0)k.set(4+x,16+y,0,'#cfe8f2');k.set(1,19,1,'#ffffff');return nh(null,k.ra());}};
