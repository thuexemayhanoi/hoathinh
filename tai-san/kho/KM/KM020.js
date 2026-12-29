// bà khách khó tính Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM020',ten:'bà khách khó tính',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,41,y=>noi(y,[[22,6.3],[33,6.1],[37,7.2],[41,3.4]]),y=>noi(y,[[22,3.9],[37,3.8],[41,2.9]]),(x,y,z)=>y<25?'#4a3a5e':((x,y,z)=>(Math.floor((x+90)/4)+Math.floor(y/4))%2?'#7a4fa3':'#9a76c4')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.0-(y-17)*.06,y=>4.6-(y-17)*.08,'#5e3a7a',4);G.add(va.ra());
  const co=new K();co.cot(40,44,2.5,2.4,'#eec39a',4);G.add(co.ra());
  chan(G,{quan:'#4a3a5e',giay:'#33264a',rong:2.9});tay(G,{da:'#eec39a',ao:(x,y,z)=>(Math.floor((x+90)/4)+Math.floor(y/4))%2?'#7a4fa3':'#9a76c4',vien:'#5e3a7a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.0,day:2.2});
  const tu2=new K();tu2.hop(-24,-12,14,30,-2,4,'#8e2434');tu2.hop(-24,-12,28,31,-2,4,'#6e1a28');G.add(tu2.ra());
  const kc=new K();kc.cot(37,43,y=>7.6-(y-37)*.45,y=>5.8-(y-37)*.36,'#f2d8a0',3.4);G.add(kc.ra());
  const h=hop('#eec39a');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#6e6e6e',5);
  toc.cot(14,19,4.4,4.4,'#6e6e6e',3,0,-3);
  const H=nh([0,43,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#6e6e6e'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const kg=new K();kg.hop(-7,-2,7,10,6,7,'#26303c');kg.hop(2,7,7,10,6,7,'#26303c');kg.hop(-6,-3,8,9,7,7,'#bfe8fa');kg.hop(3,6,8,9,7,7,'#bfe8fa');kg.hop(-2,2,9,9,6,7,'#26303c');H.add(kg.ra());
  return gomTren(G);}};
