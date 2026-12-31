// các cụ công viên: nhom nguoi lon, moi nguoi du khop, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM097',ten:'các cụ công viên',loai:'nguoi',
 dung(o={}){const Goc=new THREE.Group();Goc.userData.khop={};
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,40,y=>noi(y,[[22,4.6],[33,4.3999999999999995],[36,5.5],[40,3.4]]),y=>noi(y,[[22,3.9],[36,3.8],[40,2.9]]),(x,y,z)=>y<25?'#4a4638':'#7a8a6a',4);G.add(th.ra());
    const co=new K();co.cot(39,43,2.5,2.4,'#d9a878',4);G.add(co.ra());
    chan(G,{quan:'#4a4638',giay:'#332e24',rong:2.1});tay(G,{da:'#d9a878',ao:()=>'#7a8a6a',vien:'#5a6a4a',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
    const gy=new K();gy.cot(0,34,1.7,1.7,'#8a5a34',3,13,4);gy.cot(34,38,2.8,2.8,'#c9a24a',2.8,13,4);G.add(gy.ra());
    const h=hop('#d9a878');
    const toc=new K();toc.cot(10,15,y=>y<13?6.3:13-y+5.9,y=>y<13?6.0:13-y+5.6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#e8e8e8',5);
    const H=nh([0,42,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#e8e8e8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const rau=new K();rau.cot(-3,3,5.6,4.6,(x,y,z)=>z>2?'#d8d8d8':undefined,4,0,2);H.add(rau.ra());
    const P=gomTren(G);P.position.copy(nh([-30,0,0]).position);Goc.add(P);}
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,39,y=>noi(y,[[22,4.7],[33,4.5],[35,5.6000000000000005],[39,3.4]]),y=>noi(y,[[22,3.9],[35,3.8],[39,2.9]]),(x,y,z)=>y<25?'#5e2a3a':'#b03a4a',4);G.add(th.ra());
    const co=new K();co.cot(38,42,2.5,2.4,'#eec39a',4);G.add(co.ra());
    chan(G,{quan:'#5e2a3a',giay:'#3a1e28',rong:2.2});tay(G,{da:'#eec39a',ao:()=>'#b03a4a',vien:'#8e2434',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
    const kc=new K();kc.cot(37,43,y=>7.6-(y-37)*.45,y=>5.8-(y-37)*.36,'#f2d8a0',3.4);G.add(kc.ra());
    const h=hop('#eec39a');
    const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#d8d8d8',5);
    toc.cot(14,19,4.4,4.4,'#d8d8d8',3,0,-3);
    const H=nh([0,41,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#d8d8d8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const P=gomTren(G);P.position.copy(nh([0,0,0]).position);Goc.add(P);Goc.userData.khop=P.userData.khop;}
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,41,y=>noi(y,[[22,4.6],[33,4.3999999999999995],[37,5.5],[41,3.4]]),y=>noi(y,[[22,3.9],[37,3.8],[41,2.9]]),(x,y,z)=>y<25?'#33404f':'#4a6a8c',4);G.add(th.ra());
    const co=new K();co.cot(40,44,2.5,2.4,'#d9a878',4);G.add(co.ra());
    chan(G,{quan:'#33404f',giay:'#26303c',rong:2.1});tay(G,{da:'#d9a878',ao:()=>'#4a6a8c',vien:'#334e66',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
    const gy=new K();gy.cot(0,34,1.7,1.7,'#8a5a34',3,13,4);gy.cot(34,38,2.8,2.8,'#c9a24a',2.8,13,4);G.add(gy.ra());
    const h=hop('#d9a878');
    const toc=new K();toc.cot(10,15,y=>y<13?6.3:13-y+5.9,y=>y<13?6.0:13-y+5.6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#c8c8c8',5);
    const H=nh([0,43,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#c8c8c8'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const kg=new K();kg.hop(-7,-2,7,10,6,7,'#26303c');kg.hop(2,7,7,10,6,7,'#26303c');kg.hop(-6,-3,8,9,7,7,'#bfe8fa');kg.hop(3,6,8,9,7,7,'#bfe8fa');kg.hop(-2,2,9,9,6,7,'#26303c');H.add(kg.ra());
    const P=gomTren(G);P.position.copy(nh([30,0,0]).position);Goc.add(P);}
  return Goc;}};
