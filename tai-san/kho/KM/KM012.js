// Ác nhân mắc nợ: áo choàng đen chấm đất lót đỏ sẫm, cổ cao, mắt đỏ, ria mép, giày vá. Oai từ xa, lại gần mới thấy chỗ vá. Người lớn, kín đáo.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM012',ten:'ác nhân mắc nợ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e3b892',den='#1d1a24',ao=(x,y)=>(x*2+y+90)%9===0?'#3b3347':'#2d2738';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.4],[32,5.2],[40,7.2],[44,3.4]]),y=>noi(y,[[22,3.7],[40,3.8],[44,2.8]]),(x,y,z)=>y>=26&&y<=27?(Math.abs(x)<2&&z>0?'#e0b64a':'#5a3520'):z>1&&Math.abs(x)<1&&y>28?(y%3===0?'#e0b64a':'#241f2e'):ao(x,y),4);th.hop(-5,-3,30,32,4,4,'#8a6a4a').set(-5,33,4,'#e8dcc4');G.add(th.ra({rung:.03}));
  const co=new K();co.cot(43,47,2.5,2.4,'#cf9f78',4);G.add(co.ra());
  chan(G,{quan:(x,y)=>x>0&&y>-13&&y<-9?'#6b7a4a':'#26222f',giay:(x,y,z)=>z>1&&x<0?'#a8763e':'#4a3a2c',rong:2.7});tay(G,{da,ao,vien:'#7c1f2a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.3,day:2.3});
  const ch=new K();for(let y=1;y<=44;y++){const t=(44-y)/43,w=8.6+t*4.6,z0=-4.4-t*3.4;for(let x=-14;x<=14;x++){if(Math.abs(x)>w)continue;const u=Math.abs(x)/w,z=z0+u**3*(5.6+t*3.2);if(y<4&&(x*5+90)%4===0)continue;ch.set(x,y,z,(x*3+y+90)%10===0?'#262130':den);ch.set(x,y,z+1,y>42?den:'#6e1a24');if(u>.86)ch.set(x,y,z+2,den);}}G.add(ch.ra({rung:.03}));
  const cc=new K();for(let y=43;y<=56;y++)for(let x=-10;x<=10;x++){const w=7.4+(y-43)*.22;if(Math.abs(x)>w)continue;const u=Math.abs(x)/w,z=-7.6+u**2.4*(8-(y-43)*.34);if(y>50+u*6)continue;cc.set(x,y,z,den);cc.set(x,y,z+1,'#8a2230');}cc.hop(-1,1,42,44,4,5,'#e0b64a').set(0,43,6,'#ff4a3a');G.add(cc.ra({rung:.02}));
  const h=hop(da),toc=new K();toc.cot(3,16,y=>y<13?7:[7,6.5,5.6,4.2][y-13],y=>y<13?6.6:[6.6,6,5.2,3.8][y-13],(x,y,z)=>{const m=13.4-Math.max(0,3-Math.abs(x))*.9;if(z>1&&y<m&&Math.abs(x)<6.4)return undefined;if(z>-1&&y<7)return undefined;return h.co(x,y,z)?undefined:(x*3+z+90)%6===0?'#4a4556':'#211d28';},5);
  const ri=new K();for(const s of[-1,1])ri.hop(Math.min(s,s*4),Math.max(s,s*4),7,7,0,0,'#2a2530').set(s*5,8,0,'#2a2530').set(s*6,9,0,'#2a2530');ri.set(0,7,0,'#2a2530');const rm=ri.ra({s:.5,rung:0});rm.position.copy(nh([0,0,5.9]).position);
  const H=nh([0,45.4,.2],nguQuan({cx:o.cx||'khi',nam:1,mau:'#c3202a',mauS:'#ff7a5a',mauMay:'#211d28',mui:'#c98f68',moi:'#b06a60'}),h.ra(),toc.ra({nham:.35}),rm);G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
