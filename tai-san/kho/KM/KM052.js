// bố siêu anh hùng Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM052',ten:'bố siêu anh hùng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,46,y=>noi(y,[[22,7.0],[33,6.8],[42,7.9],[46,3.4]]),y=>noi(y,[[22,3.9],[42,3.8],[46,2.9]]),(x,y,z)=>y<25?'#2e4a8c':((x,y,z)=>(Math.abs(x)<4&&y>32&&z>0)?'#ffd23a':'#2e6fb7')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.7-(y-17)*.06,y=>4.6-(y-17)*.08,'#c93a2a',4);G.add(va.ra());
  const co=new K();co.cot(45,49,2.5,2.4,'#e9b98f',4);G.add(co.ra());
  chan(G,{quan:'#2e4a8c',giay:'#c93a2a',rong:3.2});tay(G,{da:'#e9b98f',ao:(x,y,z)=>(Math.abs(x)<4&&y>32&&z>0)?'#ffd23a':'#2e6fb7',vien:'#c93a2a',t:o.t||[XUOI(-1),XUOI(1)],vai:9.2,day:2.7});
  const ac=new K();ac.hop(-9,9,2,43,-8,-6,(x,y)=>(x+90)%6===0?'#c93a2a':'#c93a2a');ac.hop(-10,-8,10,40,-6,2,'#c93a2a');ac.hop(8,10,10,40,-6,2,'#c93a2a');G.add(ac.ra());
  const tl=new K();tl.cot(25,28,7.4,4.8,'#f2c67a',3.6);G.add(tl.ra());
  const h=hop('#e9b98f');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
  const H=nh([0,48,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
