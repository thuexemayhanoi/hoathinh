// ba bạn cũ: nhom nguoi lon, moi nguoi du khop, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM015',ten:'ba bạn cũ',loai:'nguoi',
 dung(o={}){const Goc=new THREE.Group();Goc.userData.khop={};
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,43,y=>noi(y,[[22,4.6],[33,4.3999999999999995],[39,5.5],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#33404f':'#2e6fb7',4);G.add(th.ra());
    const co=new K();co.cot(42,46,2.5,2.4,'#e9b98f',4);G.add(co.ra());
    chan(G,{quan:'#33404f',giay:'#26303c',rong:2.1});tay(G,{da:'#e9b98f',ao:()=>'#2e6fb7',vien:'#1e4a7a',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
    const h=hop('#e9b98f');
    const toc=new K();toc.cot(10,15,y=>y<13?6.3:13-y+5.9,y=>y<13?6.0:13-y+5.6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
    const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const kg=new K();kg.hop(-7,-2,7,10,6,7,'#26303c');kg.hop(2,7,7,10,6,7,'#26303c');kg.hop(-6,-3,8,9,7,7,'#bfe8fa');kg.hop(3,6,8,9,7,7,'#bfe8fa');kg.hop(-2,2,9,9,6,7,'#26303c');H.add(kg.ra());
    const P=gomTren(G);P.position.copy(nh([-30,0,0]).position);Goc.add(P);}
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,42,y=>noi(y,[[22,4.6],[33,4.3999999999999995],[38,5.5],[42,3.4]]),y=>noi(y,[[22,3.9],[38,3.8],[42,2.9]]),(x,y,z)=>y<25?'#5e3a6e':'#d94f7a',4);G.add(th.ra());
    const co=new K();co.cot(41,45,2.5,2.4,'#f0c8a0',4);G.add(co.ra());
    chan(G,{quan:'#5e3a6e',giay:'#8e2434',rong:2.1});tay(G,{da:'#f0c8a0',ao:()=>'#d94f7a',vien:'#b03a5e',t:o.t||[XUOI(-1),XUOI(1)],vai:7.0,day:1.65});
    const tu2=new K();tu2.hop(-24,-12,14,30,-2,4,'#8e2434');tu2.hop(-24,-12,28,31,-2,4,'#6e1a28');G.add(tu2.ra());
    const h=hop('#f0c8a0');
    const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a2620',5);
    toc.cot(14,19,4.4,4.4,'#4a2620',3,0,-3);
    const H=nh([0,44,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#4a2620'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const P=gomTren(G);P.position.copy(nh([0,0,0]).position);Goc.add(P);Goc.userData.khop=P.userData.khop;}
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,44,y=>noi(y,[[22,4.7],[33,4.5],[40,5.6000000000000005],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#4a5a3a':'#f2b83a',4);G.add(th.ra());
    const co=new K();co.cot(43,47,2.5,2.4,'#d9a878',4);G.add(co.ra());
    chan(G,{quan:'#4a5a3a',giay:'#5a4632',rong:2.2});tay(G,{da:'#d9a878',ao:()=>'#f2b83a',vien:'#c98a1e',t:o.t||[XUOI(-1),XUOI(1)],vai:7.1,day:1.7});
    const h=hop('#d9a878');
    const toc=new K();toc.cot(10,15,y=>y<13?6.3:13-y+5.9,y=>y<13?6.0:13-y+5.6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1e1a18',5);
    const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1a18'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const mu=new K();mu.cot(12,16,y=>7.4-(y-12)*.5,y=>7-(y-12)*.5,'#2e6fb7',3.4);mu.hop(-6,6,11,12,6,13,'#1e4a7a');H.add(mu.ra());
    const P=gomTren(G);P.position.copy(nh([30,0,0]).position);Goc.add(P);}
  return Goc;}};
