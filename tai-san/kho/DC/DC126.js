import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC126',ten:'dây phơi',
 dung(){const k=new K();for(const x of[-17,17]){k.hop(x,x,0,24,0,0,'#6b4a2f');k.hop(x-4,x+4,23,23,0,0,'#8a5a34');k.hop(x-3,x+3,0,1,-2,2,'#5a646c');}
 for(let x=-17;x<=17;x++)k.set(x,24-Math.round(Math.sin((x+17)/34*Math.PI)*3),0,'#454e56');
 const ao=[[-14,'#f2b8c6',9],[-7,'#a6efe4',11],[0,'#f6f1e2',8],[7,'#f3b83a',10],[13,'#c4e4f2',9]];
 for(const[x,c,h]of ao){const y=23-Math.round(Math.sin((x+17)/34*Math.PI)*3);k.hop(x,x+4,y-h,y,0,0,(a,b)=>b===y-h?'#e2ddd2':c);
  k.set(x,y+1,0,'#c93a2a');k.set(x+4,y+1,0,'#c93a2a');}return nh(null,k.ra());}};
