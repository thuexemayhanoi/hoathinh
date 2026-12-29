// rồng gỉ sét: rong gi set: than uon, canh gi, bung lo xo Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM083',ten:'rồng gỉ sét',loai:'vat',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const than=new K();
  for(let i=0;i<16;i++){const cx=-46+i*6,cy=17+Math.round(Math.sin(i*.55)*6),r=8.6-Math.abs(i-8)*.34;
    for(let dx=-3;dx<=3;dx++){const st=Math.max(20,Math.round(8.8*r));
      for(let j=0;j<st;j++){const a=j/st*6.2832;
        than.set(cx+dx,cy+Math.round(Math.sin(a)*r),Math.round(Math.cos(a)*r),
          Math.sin(a)<-.55?'#c8b8a0':((i+j)%9===0?'#8a5a34':'#a85a3a'));}}}
  G.add(than.ra());
  const dau=new K();
  for(let yy=25;yy<=39;yy++){const rr=8.6-Math.abs(yy-32)*.42,st=64;
    for(let j=0;j<st;j++){const a=j/st*6.2832;
      dau.set(52+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr*.92),'#b06a42');}}
  dau.cot(39,40,6.4,6,'#b06a42',3,52,0);
  dau.hop(58,72,27,34,-6,6,'#a85a3a');dau.hop(58,72,27,34,6,6,'#c98a5a');
  dau.hop(64,70,24,27,-5,-2,'#f4ead2');dau.hop(64,70,24,27,2,5,'#f4ead2');
  dau.hop(46,52,37,41,-8,-5,'#26303c');dau.hop(46,52,37,41,5,8,'#26303c');
  dau.hop(42,47,40,50,-9,-5,'#8a5a34');dau.hop(42,47,40,50,5,9,'#8a5a34');
  dau.cot(31,36,2.6,2.6,'#7a4a26',2.8,68,-4);dau.cot(31,36,2.6,2.6,'#7a4a26',2.8,68,4);
  G.add(dau.ra());
  const canh=new K();
  for(const s of[-1,1])for(let i=0;i<14;i++){const zz=s*(7+i*3.2),yy=32+Math.round(Math.sin(i*.34)*11);
    canh.hop(-14+i*2,-7+i*2,yy,yy+1,Math.round(zz),Math.round(zz)+2*s,i%4===0?'#8a5a34':'#c98a5a');}
  G.add(canh.ra());
  const chan2=new K();
  for(const cx of[-30,24])for(const cz of[-9,9]){chan2.cot(0,15,3.8,3.8,'#8a5a34',3,cx,cz);
    chan2.hop(cx-4,cx+6,0,3,cz-4,cz+4,'#6e4525');}
  for(let i=0;i<8;i++)chan2.cot(7+i*3,10+i*3,3.2-i*.28,3.2-i*.28,'#c9a24a',2.8,-54-i*4,Math.round(Math.sin(i*.8)*6));
  G.add(chan2.ra());
  const gi=new K();
  for(let i=0;i<13;i++){const cx=-40+i*7,cy=22+Math.round(Math.sin(i*.55)*6);
    gi.cot(cy+7,cy+12,2.3,2.3,i%3?'#7a4a26':'#c98a3a',2.6,cx,0);}
  G.add(gi.ra());
  return G;}};
