// ứng viên lười Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM011',ten:'ứng viên lười',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,42,y=>noi(y,[[22,6.8],[33,6.6],[38,7.7],[42,3.4]]),y=>noi(y,[[22,3.9],[38,3.8],[42,2.9]]),(x,y,z)=>y<25?'#7a8a9a':'#f2b83a',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.5-(y-17)*.06,y=>4.6-(y-17)*.08,'#c98a1e',4);G.add(va.ra());
  const co=new K();co.cot(41,45,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#7a8a9a',giay:'#e8e2d2',rong:3.1});tay(G,{da:'#eec39a',ao:()=>'#f2b83a',vien:'#c98a1e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.5});
  const go=new K();go.hop(-24,-10,18,32,-2,5,'#a8dcf2');go.hop(-22,-12,21,29,6,6,'#ffffff');G.add(go.ra());
  const db=new K();db.hop(-8,-2,0,4,-4,8,'#7fc4e8');db.hop(2,8,0,4,-4,8,'#7fc4e8');G.add(db.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(9,16,y=>y<13?7.3:13-y+6.8,y=>y<13?6.8999999999999995:13-y+6.3999999999999995,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a3226',5);
  const H=nh([0,44,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#4a3226'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
