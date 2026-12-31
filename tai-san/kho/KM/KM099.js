// đối thủ gấp chăn Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM099',ten:'đối thủ gấp chăn',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.8],[33,5.6],[39,6.7],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#4a6a8c':'#7fc4e8',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.5-(y-17)*.06,y=>4.6-(y-17)*.08,'#2e6fb7',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#f0c8a0',4);G.add(co.ra());
  chan(G,{quan:'#4a6a8c',giay:'#e8e2d2',rong:2.7});tay(G,{da:'#f0c8a0',ao:()=>'#7fc4e8',vien:'#2e6fb7',t:o.t||[XUOI(-1),XUOI(1)],vai:8.0,day:2.1});
  const cg=new K();cg.hop(-26,-8,16,30,2,7,'#f7d8e0');cg.hop(-26,-8,23,25,7,8,'#d94f7a');cg.hop(-24,-10,30,34,2,6,'#ffffff');cg.hop(-26,-8,16,18,2,7,'#e8b8c8');G.add(cg.ra());
  const go=new K();go.hop(-24,-10,18,32,-2,5,'#a8dcf2');go.hop(-22,-12,21,29,6,6,'#ffffff');G.add(go.ra());
  const h=hop('#f0c8a0');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
  toc.cot(14,19,4.4,4.4,'#26303c',3,0,-3);
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
