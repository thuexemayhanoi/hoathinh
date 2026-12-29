// quái vật bùn: quai vat bun: khoi bun nau, mat vang, tay dai Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM098',ten:'quái vật bùn',loai:'vat',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const bun=new K();
  for(let yy=0;yy<=48;yy++){const rr=yy<34?16-Math.abs(yy-16)*.26:11.4-(yy-34)*.42,st=Math.max(24,Math.round(8.8*rr));
    for(let j=0;j<st;j++){const a=j/st*6.2832;
      bun.set(Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr*.84),
        (j+yy)%11===0?'#5e4630':((j*3+yy)%7===0?'#8a6e4e':'#6e5540'));}}
  bun.cot(48,50,5.6,4.8,'#7a5f45',2.8);
  bun.cot(0,1,13,11,'#5e4630',3);
  G.add(bun.ra());
  const mat=new K();
  mat.hop(-7,-3,40,44,8,10,'#ffd23a');mat.hop(3,7,40,44,8,10,'#ffd23a');
  mat.hop(-5,-4,41,43,11,11,'#26303c');mat.hop(4,5,41,43,11,11,'#26303c');
  mat.hop(-5,5,34,36,9,10,'#3a2c1e');
  for(let i=0;i<5;i++)mat.hop(-4+i*2,-3+i*2,32,34,10,10,'#f4ead2');
  G.add(mat.ra());
  const tay2=new K();
  for(const s of[-1,1]){for(let i=0;i<10;i++){const cx=s*(14+i*2.2),cy=30-i*2.4;
      tay2.cot(Math.round(cy)-3,Math.round(cy)+3,4-i*.14,4-i*.14,i%3?'#6e5540':'#8a6e4e',2.6,Math.round(cx),2);}
    tay2.cot(2,9,5.6,5.6,'#5e4630',2.8,s*36,4);}
  G.add(tay2.ra());
  const nho=new K();
  for(let i=0;i<14;i++){const a=i*2.4,rr=9+(i%5)*3.2;
    nho.cot(0,3+(i%4)*2,3.2,3.2,i%2?'#5e4630':'#7a5f45',2.6,Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.8));}
  for(let i=0;i<6;i++)nho.cot(50+i*2,52+i*2,2.1-i*.18,2.1-i*.18,'#8a6e4e',2.6,-7+i*3,(i%3-1)*4);
  G.add(nho.ra());
  return G;}};
