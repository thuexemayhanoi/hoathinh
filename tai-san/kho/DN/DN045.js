// thảm: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN045',ten:'thảm',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#a83232', '#7c2222', '#f2d492', '#2a5078', '#e8b4b8', '#5d4028'], ['#2a6f8e', '#1d5070', '#f2ead8', '#a83232', '#8fd0c5', '#3f2c1c'], ['#7b4a8e', '#5a3570', '#ffd9a0', '#2e7d5b', '#f2c4ce', '#4a3520']][v];const r=n=>{const s=Math.sin(n*96.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);
H(-44,44,0,1,-28,28,(x,y,z)=>y===0&&(Math.abs(x)<42&&Math.abs(z)<26)?undefined:y===1?(Math.abs(x)>38||Math.abs(z)>22?(Math.abs(x)+Math.abs(z))%4===0?c3:c2:
 (Math.abs(x)/30+Math.abs(z)/18<1&&Math.abs(x)/30+Math.abs(z)/18>.72)?c3:
 (Math.abs(x)+Math.abs(z))%9===0?c4:c1):c2);
for(const s of[-1,1])for(let z=-26;z<=26;z+=4)H(s*45,s*50,0,0,z,z+1,c3);
for(let i=0;i<=6;i++)H(38+i,44,2+Math.floor(i*.7),2+Math.floor(i*.7),20+i,28,c5);
  return nh(null,k.ra());}};
