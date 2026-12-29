// bà bán chè Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM043',ten:'bà bán chè',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,40,y=>noi(y,[[22,6.5],[33,6.3],[36,7.4],[40,3.4]]),y=>noi(y,[[22,3.9],[36,3.8],[40,2.9]]),(x,y,z)=>y<25?'#6e4a2e':'#f2d8a0',4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>7.2-(y-17)*.06,y=>4.6-(y-17)*.08,'#c98a3a',4);G.add(va.ra());
  const co=new K();co.cot(39,43,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#6e4a2e',giay:'#4a3226',rong:3.0});tay(G,{da:'#d9a878',ao:()=>'#f2d8a0',vien:'#c98a3a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.3});
  const gc=new K();for(let i=-30;i<=30;i++){const yy=45-Math.round(Math.pow(Math.abs(i)/30,2)*7);gc.hop(i,i,yy,yy+2,-4,-2,'#8a5a34');}for(const s of[-1,1]){for(let yy=12;yy<=26;yy++){const st=72;for(let i=0;i<st;i++){const a=i/st*6.2832;gc.set(s*26+Math.round(Math.cos(a)*10),yy,Math.round(Math.sin(a)*10),yy>23?'#9fb2c0':'#c8d0d4');}}gc.cot(27,28,8.6,8.6,s<0?'#f7e8c6':'#d8f0c8',2.8,s*26,0);gc.hop(s*26-1,s*26+1,29,39,-2,0,'#6e4525');}G.add(gc.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#8e2434',5);
  toc.cot(10,16,y=>7.4-(y-10)*.3,y=>7-(y-10)*.3,(x,y,z)=>z>2&&y<12&&Math.abs(x)<6?undefined:'#8e2434',4);toc.hop(-7,7,-4,10,-8,-6,'#8e2434');
  const H=nh([0,42,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const kg=new K();kg.hop(-7,-2,7,10,6,7,'#26303c');kg.hop(2,7,7,10,6,7,'#26303c');kg.hop(-6,-3,8,9,7,7,'#bfe8fa');kg.hop(3,6,8,9,7,7,'#bfe8fa');kg.hop(-2,2,9,9,6,7,'#26303c');H.add(kg.ra());
  return gomTren(G);}};
