// đôi vợ chồng già: hai người lớn tuổi đứng cạnh nhau, ông chống gậy, bà quàng khăn len cầm giỏ.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';
import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
function mot(o,da,ao,vien,quan,giay,nam,tocMau,vai,day,rong,w,dungToc,dungDo){
 const G=new THREE.Group();
 const th=new K();th.cot(22,44,y=>noi(y,[[22,5.8*w],[33,5.6*w],[40,6.9*w],[44,3.4*w]]),
  y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?vien:ao(x,y,z),4);G.add(th.ra());
 const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
 chan(G,{quan,giay,rong});
 tay(G,{da,ao,vien,t:o.t||[XUOI(-1),XUOI(1)],vai,day});
 const k=new K();dungDo(k);G.add(k.ra());
 const h=hop(da),toc=new K();dungToc(toc,h);
 const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam,mauMay:tocMau}),h.ra(),toc.ra());
 G.add(H);G.userData.khop.dau=H;return gomTren(G);}
export default {ma:'DP017',ten:'đôi vợ chồng già',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();
  const ong=mot(o,'#d9a878',(x,y,z)=>(x+90)%6===0?'#5a6b7d':'#6b7d8e','#42505e','#4a4238','#3f2f26',1,'#c9c2b4',8.3,2.1,2.6,1.02,
   (toc,h)=>{toc.cot(10,14,y=>6.8-(y-10)*.7,y=>6.4-(y-10)*.7,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:(y>12&&Math.abs(x)<4?undefined:'#c9c2b4'),5);
    toc.cot(1,5,5.6,5.2,(x,y,z)=>z>2&&y<5?'#d8d2c4':undefined,3);
    for(const s of[-1,1])toc.hop(s*3-2,s*3+2,7,10,7,7,'#3a3f44');toc.hop(-1,1,9,9,7,7,'#3a3f44');},
   k=>{for(let y=0;y<30;y++)k.set(-13+Math.round(y*.06),y,6,'#8a5a34');
    for(let i=0;i<=6;i++)k.set(-11+Math.round(Math.sin(i/6*3.14)*3),30+Math.round(Math.cos(i/6*3.14)*2),6,'#6b4426');
    k.hop(-6,6,24,26,4,6,'#3a3f44');});
  const ba=mot(o,'#e8b98a',(x,y,z)=>z>3&&y>30?'#a8324a':(x+y+90)%6===0?'#7a5a7e':'#8e6ba3','#a8324a','#463a52','#5a4632',0,'#b8b0a4',7.7,2.0,2.5,.97,
   (toc,h)=>{toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#b8b0a4',5);
    toc.cot(12,16,3.4,3.4,'#b8b0a4',3,0,-4);},
   k=>{k.cot(30,38,y=>8.6-(y-30)*.35,y=>5.4-(y-30)*.2,(x,y,z)=>z>1?(x+y+90)%4===0?'#c94a62':'#a8324a':undefined,3);
    for(let y=12;y<21;y++){const rr=5+(y-12)*.45;k.cot(y,y,rr,rr*.78,'#a87c50',2.6,12,5);}
    for(let i=0;i<6;i++)k.set(8+(i%3)*4,22+Math.floor(i/3)*2,3+Math.floor(i/3)*4,i%2?'#57c785':'#e4572e');});
  ong.position.copy(nh([-14,0,0]).position);ba.position.copy(nh([14,0,1]).position);
  G.add(ong,ba);G.userData.khop=ong.userData.khop;return G;}};
