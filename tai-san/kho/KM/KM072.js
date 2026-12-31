// phù thủy chờ 40 năm Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM072',ten:'phù thủy chờ 40 năm',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.9],[33,5.7],[39,6.800000000000001],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#33264f':((x,y,z)=>(x*3+y*5+90)%13===0?'#ffd23a':'#4a3a7a')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.6000000000000005-(y-17)*.06,y=>4.6-(y-17)*.08,'#f2c67a',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#33264f',giay:'#241a38',rong:2.7});tay(G,{da:'#eec39a',ao:(x,y,z)=>(x*3+y*5+90)%13===0?'#ffd23a':'#4a3a7a',vien:'#f2c67a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.1,day:2.1});
  const gp=new K();gp.cot(0,52,1.8,1.8,'#5a3a6e',3,13,4);gp.cot(52,59,4.2,4.2,'#7fe8d8',2.8,13,4);gp.cot(59,62,2.2,2.2,'#ffd23a',2.6,13,4);G.add(gp.ra());
  const dh=new K();dh.cot(18,26,5,2,'#c9a24a',2.8,-13,5);dh.hop(-15,-11,22,25,7,7,'#f7f3e8');G.add(dh.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(12,13,13,12.4,'#5e4a76',3.4);for(let j=0;j<17;j++){const r=Math.max(1.4,8.4-j*.46);toc.cot(14+j,14+j,r,r,j%6===0?'#f2c67a':'#5e4a76',3,Math.round(j*.22),0);}toc.hop(-7,7,-12,9,-8,-5,'#3a2c4f');
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
