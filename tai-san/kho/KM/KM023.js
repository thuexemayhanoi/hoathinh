// chưởng môn Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM023',ten:'chưởng môn',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.1],[33,5.8999999999999995],[40,7.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#e8dcc4':((x,y,z)=>y<27?'#c9a24a':(Math.abs(x)<2&&z>0?'#c9a24a':'#f4ead2'))(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.8-(y-17)*.06,y=>4.6-(y-17)*.08,'#c9a24a',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#e8dcc4',giay:'#5a4632',rong:2.8});tay(G,{da:'#d9a878',ao:(x,y,z)=>y<27?'#c9a24a':(Math.abs(x)<2&&z>0?'#c9a24a':'#f4ead2'),vien:'#c9a24a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.3});
  const gy=new K();gy.cot(0,34,1.7,1.7,'#8a5a34',3,13,4);gy.cot(34,38,2.8,2.8,'#c9a24a',2.8,13,4);G.add(gy.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#e8e8e8',5);
  toc.hop(-7,7,-16,9,-8,-5,(x,y)=>(x+90)%4===0?'#e8e8e8':'#e8e8e8');toc.hop(-8,-6,-10,8,-3,3,'#e8e8e8');toc.hop(6,8,-10,8,-3,3,'#e8e8e8');
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#e8e8e8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const rau=new K();rau.cot(-14,3,y=>5.4-Math.max(0,-y)*.22,4.4,(x,y,z)=>z>1?'#e8e8e8':undefined,4,0,2);H.add(rau.ra());
  return gomTren(G);}};
