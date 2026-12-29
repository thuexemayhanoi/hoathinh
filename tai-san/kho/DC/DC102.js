import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC102',ten:'bè chở người',
 dung(){const k=new K();for(let i=0;i<7;i++){const x=-15+i*5;k.hop(x-2,x+2,0,3,-17,17,(a,b,c)=>b===3?(c+90)%6===0?'#8a6b42':'#c9a86b':'#a8875a');}
 for(const z of[-12,0,12])k.hop(-17,17,4,4,z,z,'#6b4a2f');
 k.hop(-8,8,5,6,-6,6,'#96683e');for(const a of[-7,7])for(const c of[-5,5])k.hop(a,a,4,5,c,c,'#6b4a2f');
 k.hop(13,13,4,26,8,8,'#8a5a34');k.hop(13,13,4,20,-14,-14,'#8a5a34');
 for(let i=0;i<10;i++)k.set(13,26-i,-14+i*2,'#5a646c');
 k.cot(5,8,3.4,3.4,'#b56a42',3,-12,10);return nh(null,k.ra());}};
