// Diễn viên: dáng theo mốc, lò xo từng khớp (trễ, quá đà rồi về), tay với đúng điểm (IK), mặt khối sống (chớp, liếc, mày, khẩu hình tiếng Việt), tóc và khăn đung đưa.
import {THREE} from '../../nhan-vat/kho/loi.js';import {K,U,B,HONG_Y,nh} from '../../nhan-vat/kho/khoi.js';import {luoi,rieng,vlChung,VEC} from './khoi-nhanh.js';
export const kep=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),em=x=>{x=kep(x);return x*x*(3-2*x);},tron=(a,b,t)=>a+(b-a)*t,ra=x=>1-(1-kep(x))**3,vot=x=>{x=kep(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2;},vao=x=>kep(x)**3;
export const hat=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s);};
const EASE={em,ra,vao,vot,thang:x=>kep(x),giat:x=>x>=1?1:0};
const JN=['tren','dau','vaiP','vaiT','khuyuP','khuyuT','hongP','hongT','goiP','goiT'];
// dáng nghỉ và bộ dáng cơ bản (radian). P là tay phải nhân vật, T là tay trái.
export const NGHI={tren:[0,0,0],dau:[0,0,0],vaiP:[.05,0,-.13],vaiT:[.05,0,.13],khuyuP:[-.28,0,0],khuyuT:[-.28,0,0],hongP:[0,0,-.03],hongT:[0,0,.03],goiP:[.03,0,0],goiT:[.03,0,0],p:[0,0,0],r:[0,0,0]};
export const D={nghi:{},chongNanh:{vaiP:[.25,0,-.72],khuyuP:[-.5,0,1.35],vaiT:[.25,0,.72],khuyuT:[-.5,0,-1.35],tren:[-.04,0,0]},
 bay:{r:[1.2,0,0],tren:[-.12,0,0],dau:[-.75,0,0],vaiP:[-2.75,0,-.16],khuyuP:[-.12,0,0],vaiT:[.35,0,.42],khuyuT:[-.3,0,0],hongP:[.12,0,-.04],hongT:[.3,0,.05],goiP:[.22,0,0],goiT:[.6,0,0]},
 omCap:{r:[1.38,0,0],dau:[-1.05,0,0],vaiP:[-.75,0,.18],khuyuP:[-1.65,0,0],vaiT:[-.75,0,-.18],khuyuT:[-1.65,0,0],hongP:[.05,0,0],hongT:[.12,0,0],goiP:[.2,0,0],goiT:[.32,0,0]},
 loLung:{vaiP:[-.2,0,-.75],khuyuP:[-.55,0,-.2],vaiT:[-.2,0,.75],khuyuT:[-.55,0,.2],hongP:[-.35,0,-.05],goiP:[.75,0,0],hongT:[-.05,0,.06],goiT:[.3,0,0]},
 thangMay:{vaiP:[.06,0,-.08],khuyuP:[-.1,0,0],vaiT:[.06,0,.08],khuyuT:[-.1,0,0]},vay:{vaiT:[0,0,.75],khuyuT:[0,0,1.85],tren:[0,0,-.04]},
 taiChi:{vaiP:[-1.35,0,-.12],khuyuP:[-.1,0,0]},giuPhiaTruoc:{vaiP:[-1.45,0,.1],vaiT:[-1.45,0,-.1],khuyuP:[-.15,0,0],khuyuT:[-.15,0,0]},
 xuongTan:{hongP:[-.75,0,-.42],goiP:[1.15,0,0],hongT:[-.55,0,.45],goiT:[1.0,0,0],p:[0,-6.5,0],tren:[.14,0,0],vaiP:[.6,0,-.35],khuyuP:[-1.9,0,0],vaiT:[.6,0,.35],khuyuT:[-1.9,0,0]},
 chuong:{hongP:[-1.0,0,-.3],goiP:[1.1,0,0],hongT:[.35,0,.4],goiT:[.35,0,0],p:[0,-6,3],tren:[.22,0,0],vaiP:[-1.62,0,.12],khuyuP:[-.08,0,0],vaiT:[-1.62,0,-.12],khuyuT:[-.08,0,0],dau:[-.12,0,0]},
 khoanh:{vaiP:[-.75,0,.12],khuyuP:[-1.55,0,.95],vaiT:[-.68,0,-.12],khuyuT:[-1.6,0,-.95],tren:[-.05,0,0]},gaiDau:{vaiP:[-1.5,0,-.95],khuyuP:[-2.1,0,.3]},
 ngoiGhe:{hongP:[-1.5,0,-.08],goiP:[1.5,0,0],hongT:[-1.5,0,.08],goiT:[1.5,0,0],p:[0,-11,0]},ngoiThap:{hongP:[-1.95,0,-.24],goiP:[2.15,0,0],hongT:[-1.95,0,.24],goiT:[2.15,0,0],p:[0,-15,0],tren:[.12,0,0]},ngoiBet:{hongP:[-1.75,0,-.2],goiP:[1.55,0,0],hongT:[-1.85,0,.16],goiT:[1.9,0,0],p:[0,-21.5,0],tren:[.32,0,0],vaiP:[-.75,0,.05],khuyuP:[-.85,0,.3],vaiT:[-.75,0,-.05],khuyuT:[-.85,0,-.3],dau:[.3,0,0]},
 gio:{vaiP:[-2.6,0,-.35],khuyuP:[-.35,0,0]},haiTayTroi:{vaiP:[-2.7,0,-.5],khuyuP:[-.3,0,0],vaiT:[-2.7,0,.5],khuyuT:[-.3,0,0]},ngua:{r:[-1.35,0,0],p:[0,2,0],vaiP:[-2.3,0,-.9],vaiT:[-2.3,0,.9],hongP:[-.4,0,-.1],goiP:[.6,0,0]}};
export const tronDang=(a,b,t)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k]||NGHI[k],y=b[k]||NGHI[k];o[k]=[0,1,2].map(i=>tron(x[i],y[i],t));}return o;};
export const cong=(...L)=>{const o={};for(const d of L)for(const k in d)o[k]=o[k]?o[k].map((v,i)=>v+d[k][i]-(NGHI[k]?NGHI[k][i]:0)*0):d[k].slice();return o;};
// mốc: [[giây, dáng, kiểu êm], …]
export function moc(t,L,f=tronDang){if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const[a,x]=L[i-1],[b,y,e]=L[i];return f(x,y,(EASE[e]||em)((t-a)/(b-a)));}return L.at(-1)[1];}
export const so=(t,L)=>moc(t,L,(a,b,k)=>Array.isArray(a)?a.map((v,i)=>tron(v,b[i],k)):tron(a,b,k));
// ---------- mặt ----------
const MATK={'#':'vien',w:'long',d:'dam',b:'trong',c:'sang'};const HG={};
export const NET2={thuong:{},vui:{cuoi:.8,may:[1.1,.0],ma:1},cuoi:{cuoi:.6,may:[.4,0]},toe:{cuoi:1,may:[1.2,0],mat:'tit',ha:.75,ma:1},ngo:{mo:1.12,may:[1.2,.1],cuoi:-.1,ha:.12,tronM:.6},so:{mat:'to',may:[1.5,.35],cuoi:-.6,ha:.45,rong:.5},giat:{mat:'to',may:[2,.2],ha:.85,tronM:.5},khi:{mat:'gian',may:[-1.2,-.5],cuoi:-.2,ha:.25,rong:.3},quyet:{mat:'gian',may:[-.8,-.35],cuoi:.1},buon:{mo:.78,may:[.2,.45],cuoi:-.7},khoc:{mat:'nham',may:[.3,.55],cuoi:-1,ha:.5,le:1},met:{mo:.5,may:[-.2,.25],cuoi:-.25},ngan:{mo:.55,may:[-.4,0],cuoi:-.15},nham:{mat:'nham',may:[.2,.4],cuoi:-.5},lim:{mat:'nham',may:[0,0],cuoi:0},dacY:{mo:.62,may:[.9,-.2],cuoi:.7,lech:1},nghi:{mo:.7,may:[.6,-.25],lechMay:1,cuoi:-.1},tham:{mo:1.05,may:[.9,0],cuoi:.95,ma:1},rung:{mo:1.0,may:[.7,.4],cuoi:.35,ma:1}};
class Mat{constructor(goc,c){this.c={mau:'#a8622c',mauS:'#d08a45',mauMay:'#5f3d2e',moi:'#cf5a60',moiT:'#93343c',nam:0,ma:'#f3b096',mui:'#e9ae88',vien:'#2b1510',dam:'#4b2513',long:'#fff8ee',sang:0,...c};const G=this.g=new THREE.Group();G.position.copy(goc.position);const o=n=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),vlChung(0,.5));m.castShadow=false;this[n]=m;G.add(m);return m;};['mP','mT','mieng','ma','mui','le'].forEach(o);this.yP=new THREE.Group();this.yT=new THREE.Group();G.add(this.yP,this.yT);for(const[y,s]of[[this.yP,-1],[this.yT,1]]){y.position.set(s*6*U*.5-.25*U*.5*0,19*U*.5,0);const L=[];for(let i=-3;i<=2;i++)for(let j=0;j<=(this.c.nam?1:0);j++)L.push([s>0?i:-1-i,j+(i===-3?-0:0)-(i>=2?1:0),0,this.c.mauMay]);const m=new THREE.Mesh(luoi(L,{s:.5,rung:0}),vlChung(0,.5));m.castShadow=false;y.add(m);}
  this.dat('mui',[[-1,8,0,this.c.mui],[0,8,0,this.c.mui],...(this.c.nam?[[-1,9,0,this.c.mui],[0,9,0,this.c.mui]]:[])],'mui'+this.c.mui+this.c.nam);}
 dat(n,L,k){k=k+'|';this[n].geometry=HG[k]||(HG[k]=luoi(L.length?L:[[0,0,-3,'#000000']],{s:.5,rung:0}));this[n].visible=L.length>0;}
 ve(o){const c=this.c,kM=(s)=>{const kieu=o.mat||'thuong',mo=Math.round(kep(o.mo,0,1.2)*5)/5,gx=Math.round(kep(o.nx,-1,1)*(kieu==='to'?1.4:1.2)),gy=Math.round(kep(o.ny,-1,1)*1);const k=[kieu,mo,gx,gy,s,c.mau,o.phat?1:0].join();if(HG['m'+k+'|']){this.dat(s<0?'mP':'mT',[1],'m'+k);return;}const L=[],set=(i,j,h)=>L.push([s>0?3+i:-4-i,j,0,h]);const trong=o.phat?'#ff3a2e':c.mau,sang=o.phat?'#ffb09a':c.mauS,dam=o.phat?'#8a0d14':c.dam;
   if(kieu==='tit'){for(const[i,j]of[[0,12],[1,13],[2,14],[3,14],[4,14],[5,13],[6,12],[2,13],[4,13],[3,13]])if(!(j===13&&i>1&&i<5))set(i,j,c.vien);for(let i=2;i<=4;i++)set(i,15,c.vien);}
   else if(kieu==='nham'||mo<=.1){for(const[i,j]of[[0,12],[1,11],[2,10],[3,10],[4,10],[5,11],[6,12]])set(i,j,c.vien);for(let i=2;i<=4;i++)set(i,11,c.vien);}
   else if(kieu==='to'){for(let i=0;i<7;i++)for(let j=9;j<=17;j++){const x=(i-3)/3.6,y=(j-13)/4.6,e=x*x+y*y;if(e>1.02)continue;const v=e>.66;const px=i-3-gx*(s),py=j-13-gy;set(i,j,v?c.vien:Math.abs(px)<=.6&&Math.abs(py)<=1?(py>0?'#ffffff':dam):'#ffffff');}}
   else{const h=Math.max(1,Math.round(mo*4)),y0=10,top=y0+h;for(let j=y0;j<top;j++)for(let i=0;i<6;i++){const x=i-gx*s;let q;if(j===y0&&(i===0||i===5))continue;const jj=j-y0-gy;q=x>=1&&x<=4?(jj<=0?((x===2||x===3)&&jj===0?sang:dam):jj===1?(x===2||x===3?trong:dam):dam):c.long;if(jj===Math.max(1,h-1)&&x===2&&h>=2)q='#ffffff';set(i,j,q);}
    const g=kieu==='gian'?1:0;for(let i=0;i<7;i++){const n=g?Math.round((i-2)*.45):0;set(i,Math.max(top,top+n-(g?0:0)),c.vien);if(i>0&&i<6&&!(c.nam&&!g))set(i,Math.max(top,top+n)+1,c.vien);}if(!c.nam)set(7,top+1+g,c.vien);}
   this.dat(s<0?'mP':'mT',L,'m'+k);};kM(-1);kM(1);
  const my=o.may||[0,0];for(const[y,s]of[[this.yP,-1],[this.yT,1]]){const l=o.lechMay&&s>0?1.6:0;y.position.y=(18.6+my[0]*1.1+l+(o.mat==='to'?1:0))*U*.5;y.rotation.z=s*-my[1]*.62;y.position.x=s*5.5*U*.5-U*.25;}
  // miệng: ha (mở), rong, tronM, cuoi, rang
  const ha=Math.round(kep(o.ha)*5),r=kep(3.2+o.rong*1.7-o.tronM*1.8,1.4,5),w=Math.round(r*2)/2,cu=Math.round(kep(o.cuoi,-1,1)*4)/4,rg=o.rang>.5?1:0,k=['g',ha,w,cu,rg,o.lech?1:0,c.moi,c.nam].join();
  if(HG[k+'|'])this.dat('mieng',[1],k);else{const M=new Map(),set=(i,j,h)=>M.set(i+','+j,[i,j,0,h]),W=Math.max(1,Math.round(w)),bend=i=>{const u=(i+.5)/(W+.01);return Math.round(cu*(u*u)*1.9+(o.lech&&i>0?1:0)*.9*Math.abs(u));},y0=4;
   if(ha===0){for(let i=-W-(cu>.4?1:0);i<=W-1+(cu>.4?1:0);i++)set(i,y0+bend(i),c.moiT);if(!c.nam)for(let i=-Math.min(2,W);i<Math.min(2,W);i++){set(i,y0-1,c.moi);if(Math.abs(cu)<.3||i===-1||i===0)set(i,y0+1,c.moi);}}
   else{const tr=o.tronM>.45,H=ha+(tr?1:0),up=Math.ceil(H*.45),dn=H-up;for(let i=-W;i<W;i++){const e=Math.abs(i+.5)/W,cut=tr?(e>.72?1:0):(e>.86?1:0),b=bend(i),t=y0+up+b-(b>0?0:cut),d=y0-dn+(b<0?b:Math.round(b*.35)+cut);for(let j=d;j<=t;j++){const bien=j===d||j===t||i===-W||i===W-1;set(i,j,bien&&(H>1)?(j===d?c.moi:c.moiT):H<=1?c.moiT:(j===t-1&&(H>=3||rg)&&!tr)?'#fffaf4':(j===d+1&&H>=4)?'#e2747a':'#6c1822');}}}
   this.dat('mieng',[...M.values()],k);}
  const md=o.ma?1:0;this.dat('ma',c.nam&&!md?[]:[[7,8],[8,8],[9,8],[7,7],[8,7],[9,7]].flatMap(([i,j])=>[[i,j,0,md?'#ef8f86':c.ma],[-1-i,j,0,md?'#ef8f86':c.ma]]),'ma'+md+c.ma);
  const lh=o.le?Math.floor(o.pha*8)%4:0;this.dat('le',o.le?[5,6].flatMap(x=>[2,3,4,5,6,7,8,9].flatMap(j=>[x,-1-x].map(i=>[i,j,.4,(j+lh)%4<2?'#6fd0f5':'#c9f2ff']))):[],'le'+(o.le?lh:'-'));}}
// ---------- bàn tay ----------
const TAY={};const banTay=(k,s,da)=>{const n=k+s+da;if(TAY[n])return TAY[n];const q=new K();if(k==='xoe'){q.hop(-3,3,-6,0,-1,1,da);for(const[x,l]of[[-3,4],[-1,5],[1,5],[3,4]])q.hop(x,x,-6-l,-7,-1,0,da);q.hop(s*-5,s*-4,-5,-4,-1,0,da);q.hop(Math.min(s*-5,s*-4),Math.max(s*-5,s*-4),-5,-4,-1,0,da).hop(s*-5,s*-5,-7,-6,-1,0,da);}if(k==='chi'){q.hop(-3,3,-6,0,-1,2,da).hop(-3,1,-8,-7,0,2,da).hop(s*-2,s*-2,-12,-7,-1,0,da);}if(k==='nam'){q.hop(-3,3,-7,0,-2,2,da).hop(-3,3,-6,-3,3,3,da).hop(Math.min(s*-4,s*-3),Math.max(s*-4,s*-3),-5,-2,1,3,da);}
 return TAY[n]=luoi([...q.m.values()],{s:.5,rung:.015});};
// ---------- vai ----------
export class Vai{
 constructor(G,{mat={},da=B.da,cao=58,ten='',moc:mc}={}){this.G=G;this.goc=new THREE.Group();this.goc.add(G);this.K=G.userData.khop;this.ten=ten;this.da=da;this.co=1;this.mem=[];this.tg={};this.s={};this.seed=[...ten].reduce((a,c)=>a*31+c.charCodeAt(0),7)%997;
  const H=this.K.dau;let f=null;H.traverse(o=>{if(!f&&o.isMesh&&Math.abs(o.position.z/U-5.38)<.02)f=o;});if(f)f.removeFromParent();this.m=new Mat(f||{position:VEC(.25*U,0,5.38*U)},mat);H.add(this.m.g);
  this.tay={};for(const[t,s]of[['P',-1],['T',1]]){const E=this.K['khuyu'+t];if(!E)continue;const cu=E.children.filter(o=>o.isMesh&&[...o.userData.mau||[]].every(m=>m===da));cu.forEach(o=>o.visible=false);const h=new THREE.Mesh(banTay('nam',s,da),vlChung(0,.5));h.castShadow=true;h.position.set(0,-8.6*U,0);E.add(h);const c=new THREE.Group();c.position.set(0,-11.3*U,.6*U);E.add(c);this.tay[t]={h,c,s,k:'nam'};}
  G.traverse(o=>{const P=o.userData.mau;if(!o.isMesh||!P)return;const[a,b]=o.userData.khung.map(v=>v/U);if(P.has(B.toc)&&P.size<=2&&a<30&&b>=46&&b<60){const u=rieng(o);u.uNeo.value.set(0,47*U,-5*U,27*U);this.tocDai=o;this.mem.push({u,k:'toc',x:0,z:0,vx:0,vz:0,cung:70,can:7});}else if(P.has(B.khan)&&P.has(B.khanS)&&P.size<=2){const u=rieng(o);u.uNeo.value.set(4*U,42*U,4*U,14*U);this.khan=u;this.mem.push({u,k:'khan',x:0,z:0,vx:0,vz:0,cung:55,can:5});}else if(P.has('#6e1a24')&&P.has('#1d1a24')){const u=rieng(o);u.uNeo.value.set(0,42*U,-4*U,42*U);this.mem.push({u,k:'choang',x:0,z:0,vx:0,vz:0,cung:40,can:6});}if(P.has(B.la)&&P.has('#8a4a1c')&&o.parent===this.K.dau){this.la=o;o.userData.r0=o.rotation.clone();o.userData.p0=o.position.clone();}});
  this.dang={...NGHI};this.v={};this.net={...NET2.thuong};this.lay();this.lk=[0,0];this.pw=VEC(0,0,0);this.on=0;}
 lay(){this.dat_={p:[0,0,0],ry:0};this.nhinD=null;this.noi=null;this.ik={};this.gioT=0;this.vm={mo:1,may:[0,0],cuoi:0,ha:0,rong:0,tronM:0};return this;}
 mo_(on=1){this.goc.visible=!!on;return this;}
 // đặt trạng thái cho khung hình hiện tại
 o(x,y,z,ry=0){this.dat_={p:[x,y,z],ry};return this;}
 d(d){this.tg=d;return this;}
 n(net,them){this.net={...(typeof net==='string'?NET2[net]:net),...them};return this;}
 nhin(x,y,z){this.nhinD=x===null?null:VEC(x*U,y*U,z*U);return this;}
 cam(t,k){const h=this.tay[t];if(h&&h.k!==k){h.k=k;h.h.geometry=banTay(k,h.s,this.da);}return this;}
 voi(t,p,w=1){this.ik[t]=p?{p,w}:null;return this;}
 buoc(t,dt){const k=this.K,S=this.s,T=this.tg,nh_=dt<=0;const br=Math.sin(t*2.1+this.seed)*.012,sw=Math.sin(t*.9+this.seed*1.7);
  // lò xo: thân cứng, đầu và khuỷu trễ hơn
  const CU={tren:[210,20],dau:[150,15],vaiP:[170,17],vaiT:[170,17],khuyuP:[125,13.5],khuyuT:[125,13.5],p:[230,24],r:[150,19]};
  for(const n of[...JN,'p','r']){if(n!=='p'&&n!=='r'&&!k[n])continue;const g=(T[n]||NGHI[n]).slice();if(n==='tren'){g[0]+=br;g[2]+=sw*.012;}if(n==='vaiP'||n==='vaiT'){g[0]+=br*1.4;g[2]+=(n==='vaiP'?-1:1)*Math.abs(br)*.9;}const s=S[n];if(!s||nh_){S[n]={x:g,v:[0,0,0]};continue;}const[a,b]=(this.cung&&this.cung[n])||CU[n]||[260,25];for(let i=0;i<3;i++){s.v[i]+=((g[i]-s.x[i])*a-s.v[i]*b)*dt;s.x[i]+=s.v[i]*dt;}}
  const J=n=>S[n].x;for(const n of JN)if(k[n]&&n!=='dau')k[n].rotation.set(...J(n));
  const G=this.goc,q=this.dat_;G.position.set(q.p[0]*U,q.p[1]*U,q.p[2]*U);G.rotation.set(0,q.ry,0);G.scale.setScalar(this.co);if(this.bep)G.scale.y*=this.bep;this.G.position.set(J('p')[0]*U,J('p')[1]*U,J('p')[2]*U);
  // xoay cả người quanh hông
  const r=J('r'),c=VEC(0,HONG_Y*U,0),e=new THREE.Euler(...r),of=c.clone().applyEuler(e);this.G.rotation.copy(e);this.G.position.add(c.sub(of));
  G.updateMatrixWorld(true);const Tr=k.tren;
  // đầu: dáng + nhìn theo điểm
  let ly=0,lx=0,ex=0,ey=0;if(this.nhinD&&Tr){const p=Tr.worldToLocal(this.nhinD.clone()),h=VEC(0,(52-HONG_Y)*U,0),d2=p.sub(h);const yaw=Math.atan2(d2.x,d2.z),pit=Math.atan2(d2.y,Math.hypot(d2.x,d2.z));ly=kep(yaw*.72,-1.15,1.15);lx=kep(-pit*.7,-.6,.6);ex=kep((yaw-ly)*3.2,-1,1);ey=kep((pit+lx)*3.4,-1,1);}
  const f=nh_?1:1-Math.exp(-dt*11);this.lk[0]+=(lx-this.lk[0])*f;this.lk[1]+=(ly-this.lk[1])*f;const no=this.noi?this.noi.muc:0;this.on+=(no-this.on)*(nh_?1:1-Math.exp(-dt*14));const nod=this.on*.07*Math.sin(t*9.2+this.seed)+this.on*.035;const H=k.dau;H.rotation.set(J('dau')[0]+this.lk[0]+nod-br*.6,J('dau')[1]+this.lk[1],J('dau')[2]+sw*.012+this.on*.035*Math.sin(t*4.7));
  // tay với tới điểm: giải tam giác vai, khuỷu, bàn tay
  for(const t2 of['P','T']){const i=this.ik[t2],w0=this['w'+t2]||0,w=tron(w0,i?i.w:0,nh_?1:1-Math.exp(-dt*13));this['w'+t2]=w;if(i){const a=this['d'+t2];this['d'+t2]=a&&!nh_?a.lerp(VEC(...i.p.map(v=>v*U)),1-Math.exp(-dt*20)):VEC(...i.p.map(v=>v*U));}if(w<.01||!this['d'+t2])continue;const A=k['vai'+t2],E=k['khuyu'+t2],s=t2==='P'?-1:1,P=A.parent;P.updateWorldMatrix(true,false);const d=P.worldToLocal(this['d'+t2].clone()).sub(A.position),l1=10*U,l2=11.3*U;let L=kep(d.length(),.05,(l1+l2)*.995);d.normalize();const ca=kep((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),pole=VEC(s*.55,-.8,-.55);pole.addScaledVector(d,-pole.dot(d)).normalize();const e1=d.clone().multiplyScalar(ca).addScaledVector(pole,Math.sqrt(1-ca*ca)),e2=d.clone().multiplyScalar(L).addScaledVector(e1,-l1).normalize();const Y=e1.clone().negate(),Z=e2.clone().addScaledVector(e1,-e2.dot(e1));if(Z.lengthSq()<1e-6)Z.set(0,0,1);Z.normalize();const X=Y.clone().cross(Z).normalize();const Q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));A.quaternion.slerp(Q,w);const th=Math.acos(kep(e1.dot(e2),-1,1));E.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-th,0,0)),w);}
  // mặt
  const N=this.net,vm=this.vm,kk=nh_?1:1-Math.exp(-dt*16),mn=this.noi;const tm=t+this.seed*.37,chu=3.1,ci=Math.floor(tm/chu),cq=tm-ci*chu-hat(ci+this.seed)*2.2;const chop=N.mat||this.khongChop?1:cq>0&&cq<.17?(cq<.05?1-cq/.05:cq<.09?0:(cq-.09)/.08):1;
  vm.may=[0,1].map(i=>vm.may[i]+((N.may||[0,0])[i]+(i?0:no*.35)-vm.may[i])*kk);vm.cuoi+=((N.cuoi||0)*(mn?.65:1)-vm.cuoi)*kk;vm.mo+=((N.mo??1)-vm.mo)*kk;const v=mn?mn.v:[0,0,0,0,0];const kj=nh_?1:1-Math.exp(-dt*38);vm.ha+=((mn?v[0]*1.05:N.ha||0)*(mn&&v[3]>.5?0:1)-vm.ha)*kj;vm.rong+=((mn?v[1]:N.rong||0)-vm.rong)*kj;vm.tronM+=((mn?v[2]:N.tronM||0)-vm.tronM)*kj;
  this.m.ve({...N,mat:N.mat,mo:vm.mo*chop,may:vm.may,cuoi:vm.cuoi,ha:vm.ha<.09?0:vm.ha,rong:vm.rong,tronM:vm.tronM,rang:mn?v[4]:0,nx:N.nx??ex,ny:N.ny??ey,pha:t,phat:this.phat});
  // ngửa hoặc quay đầu mạnh thì đẩy mái tóc dài lùi sau gáy để không đâm qua mặt
  if(this.tocDai){const r=this.K.dau.rotation,q=Math.max(0,-r.x-.25)*11+Math.max(0,Math.abs(r.y)-.45)*5;this.tocDai.position.z=-Math.min(9,q)*U;this.tocDai.position.y=-Math.min(5,q*.5)*U;}
  if(this.la&&!this.laRoi){const r0=this.la.userData.r0,g=N.la??(N.mat==='gian'?1:N.cuoi<-.4||N.mat==='nham'?-1:0);this.lz=(this.lz||0)+(g-(this.lz||0))*(nh_?1:1-Math.exp(-dt*9));const z=this.lz;this.la.rotation.set(r0.x+(z<0?-z*.5:0),r0.y,r0.z+(z>0?z*.6:z*1.75)+Math.sin(t*3+1)*.03);this.la.scale.setScalar(1+(N.cuoi>.55?.12:0));}
  // tóc, khăn, áo choàng: con lắc theo gia tốc đầu
  G.updateMatrixWorld(true);const wp=Tr?Tr.getWorldPosition(VEC(0,0,0)):G.position.clone();if(nh_)this.pw.copy(wp);const vel=wp.clone().sub(this.pw).multiplyScalar(dt>0?1/dt:0);this.pw.copy(wp);const iq=Tr?Tr.getWorldQuaternion(new THREE.Quaternion()).invert():new THREE.Quaternion();const lv=vel.applyQuaternion(iq),dn=VEC(0,-1,0).applyQuaternion(iq);
  for(const m of this.mem){const he=m.k==='toc'?.5:m.k==='khan'?.75:.42,gx=kep(-lv.x*he+dn.x*(m.k==='toc'?.55:.8)+(this.gio?this.gio[0]:0),-2.6,2.6),gz=kep(-lv.z*he+dn.z*(m.k==='toc'?.55:.8)+(this.gio?this.gio[1]:0)+(dn.y>.2?-1.5:0),-2.8,m.k==='khan'?2.4:.35);if(nh_){m.x=gx;m.z=gz;m.vx=m.vz=0;}else{m.vx+=((gx-m.x)*m.cung-m.vx*m.can)*dt;m.vz+=((gz-m.z)*m.cung-m.vz*m.can)*dt;m.x+=m.vx*dt;m.z+=m.vz*dt;}m.u.uMem.value.set(m.x,Math.min(m.z,m.k==='khan'?2.4:.4),(.012+Math.hypot(m.x,m.z)*.035+(this.gio?.03:0))*(m.k==='khan'?1.5:1),m.k==='choang'?6:11);}
  if(this.khan)this.khan.uPhat.value=this.khanSang||0;return this;}
}
// ---------- khẩu hình ----------
export function mieng(K0,t){const k=K0.k;if(!k||t<k[0][0]||t>k.at(-1)[0])return null;let i=1;while(i<k.length&&k[i][0]<t)i++;if(i>=k.length)return null;const a=k[i-1],b=k[i],f=em((t-a[0])/Math.max(.001,b[0]-a[0])),v=[1,2,3,4,5].map(j=>tron(a[j],b[j],f));return{v,muc:kep(v[0]*1.3)};}
