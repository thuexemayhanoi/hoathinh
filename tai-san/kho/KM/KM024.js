// hai đệ tử: nhom nguoi lon, moi nguoi du khop, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM024',ten:'hai đệ tử',loai:'nguoi',
 dung(o={}){const Goc=new THREE.Group();Goc.userData.khop={};
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,42,y=>noi(y,[[22,5.1],[33,4.8999999999999995],[38,6.0],[42,3.4]]),y=>noi(y,[[22,3.9],[38,3.8],[42,2.9]]),(x,y,z)=>y<25?'#2e7f5a':'#e8f0e8',4);G.add(th.ra());
    const co=new K();co.cot(41,45,2.5,2.4,'#eec39a',4);G.add(co.ra());
    chan(G,{quan:'#2e7f5a',giay:'#4a3226',rong:2.3});tay(G,{da:'#eec39a',ao:()=>'#e8f0e8',vien:'#2e7f5a',t:o.t||[XUOI(-1),XUOI(1)],vai:7.6,day:1.9});
    const dd=new K();dd.cot(26,29,7.2,4.7,'#26303c',3.6);G.add(dd.ra());
    const h=hop('#eec39a');
    const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#26303c',5);
    toc.cot(14,19,4.4,4.4,'#26303c',3,0,-3);
    const H=nh([0,44,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#26303c'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const P=gomTren(G);P.position.copy(nh([-15,0,0]).position);Goc.add(P);Goc.userData.khop=P.userData.khop;}
  {const G=new THREE.Group();G.userData.khop={};
    const th=new K();th.cot(22,43,y=>noi(y,[[22,5.2],[33,5.0],[39,6.1000000000000005],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#159a97':'#d8ecd8',4);G.add(th.ra());
    const co=new K();co.cot(42,46,2.5,2.4,'#e9b98f',4);G.add(co.ra());
    chan(G,{quan:'#159a97',giay:'#33404f',rong:2.4});tay(G,{da:'#e9b98f',ao:()=>'#d8ecd8',vien:'#159a97',t:o.t||[XUOI(-1),XUOI(1)],vai:7.7,day:1.9});
    const dd=new K();dd.cot(26,29,7.2,4.7,'#26303c',3.6);G.add(dd.ra());
    const h=hop('#e9b98f');
    const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1e1a18',5);
    const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1a18'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
    const P=gomTren(G);P.position.copy(nh([15,0,0]).position);Goc.add(P);}
  return Goc;}};
