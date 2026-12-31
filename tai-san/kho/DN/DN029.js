// cống thoát nước: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN029',ten:'cống thoát nước',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#6e787e', '#4a5258', '#1c2226', '#3a7ca5', '#a89478', '#3e9e5f'], ['#7c868d', '#565f66', '#222a2f', '#2a9d8f', '#b39c7e', '#2f8f6e'], ['#626c73', '#40484e', '#161c20', '#4a90b8', '#9c8a6e', '#57c785']][v];const r=n=>{const s=Math.sin(n*75.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const H=(...a)=>k.hop(...a);
H(-44,44,0,10,-24,-6,(x,y,z)=>y===10?((Math.floor((x+90)/8)%2)?'#c9b8a0':'#e3d3b8'):(z===-6?c5:undefined));
H(-44,44,0,6,18,32,(x,y,z)=>y===6?((x*3+z+90)%13===0?c1:'#3a3f44'):(z===18?'#2b2f36':undefined));
H(-34,34,0,1,-5,17,c3);H(-34,34,2,2,-5,17,(x,y,z)=>(x+z)%9===0?c4:c3);
H(-36,36,7,8,-7,-5,c1);H(-36,36,7,8,17,19,c1);H(-36,-34,7,8,-7,19,c1);H(34,36,7,8,-7,19,c1);
for(let x=-32;x<=32;x+=5)H(x,x+2,8,8,-5,17,(xx,y,z)=>(xx+z)%7===0?c2:c1);
H(-20,20,2,9,-8,-6,c3);for(let x=-16;x<=16;x+=8)H(x,x+4,4,7,-5,-5,c4);
for(let i=0;i<16;i++)S(-32+((i*23)%65),9,-4+((i*11)%20),i%3?c6:'#e4572e');
  return nh(null,k.ra());}};
