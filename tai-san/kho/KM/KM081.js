// pháp sư sửa nước Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM081',ten:'pháp sư sửa nước',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.9],[33,5.7],[39,6.800000000000001],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#1e4a5e':'#2e7f8c',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.6000000000000005-(y-17)*.06,y=>4.6-(y-17)*.08,'#7fd4f2',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#1e4a5e',giay:'#26303c',rong:2.7});tay(G,{da:'#eec39a',ao:()=>'#2e7f8c',vien:'#7fd4f2',t:o.t||[XUOI(-1),XUOI(1)],vai:8.1,day:2.1});
  const cl=new K();cl.hop(10,14,16,36,4,6,'#c8d0d4');cl.cot(36,44,5.6,2.4,'#b9c2c8',2.8,12,5);G.add(cl.ra());
  const gn=new K();gn.cot(38,46,3.4,3.4,'#7fd4f2',2.8,-13,5);gn.cot(46,52,1.8,1.8,'#a8e4fa',2.6,-13,5);G.add(gn.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(12,13,13,12.4,'#2e7f8c',3.4);for(let j=0;j<17;j++){const r=Math.max(1.4,8.4-j*.46);toc.cot(14+j,14+j,r,r,j%6===0?'#f2c67a':'#2e7f8c',3,Math.round(j*.22),0);}toc.hop(-7,7,-12,9,-8,-5,'#3a2c4f');
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
