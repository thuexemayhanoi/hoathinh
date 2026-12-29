// ác nhân lịch sự Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM019',ten:'ác nhân lịch sự',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,45,y=>noi(y,[[22,6.0],[33,5.8],[41,6.9],[45,3.4]]),y=>noi(y,[[22,3.9],[41,3.8],[45,2.9]]),(x,y,z)=>y<25?'#1e2632':((x,y,z)=>y%4<2?'#26303c':'#f1ece0')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.7-(y-17)*.06,y=>4.6-(y-17)*.08,'#26303c',4);G.add(va.ra());
  const co=new K();co.cot(44,48,2.5,2.4,'#e9b98f',4);G.add(co.ra());
  chan(G,{quan:'#1e2632',giay:'#151c24',rong:2.8});tay(G,{da:'#e9b98f',ao:(x,y,z)=>y%4<2?'#26303c':'#f1ece0',vien:'#26303c',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const cv=new K();cv.hop(-2,2,30,43,4,5,'#8e2434');cv.hop(-3,3,26,30,4,5,'#6e1a28');G.add(cv.ra());
  const gt=new K();gt.cot(16,22,2.8,2.8,'#ffffff',3,-11,0);gt.cot(16,22,2.8,2.8,'#ffffff',3,11,0);G.add(gt.ra());
  const h=hop('#e9b98f');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
  const H=nh([0,47,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
