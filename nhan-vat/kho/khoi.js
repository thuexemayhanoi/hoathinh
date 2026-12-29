// Nhân vật ghép từ khối nhỏ. 1 đơn vị = 1 khối. Thu Hà cao 58 khối, đầu 13 khối: vóc người lớn.
import {THREE,V} from './loi.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const U=.037;const hat=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s);};
export class K{constructor(){this.m=new Map();}
 k(x,y,z){return x+','+y+','+z;}
 set(x,y,z,c){x=Math.round(x);y=Math.round(y);z=Math.round(z);if(c===null)this.m.delete(this.k(x,y,z));else this.m.set(this.k(x,y,z),[x,y,z,c]);return this;}
 co(x,y,z){return this.m.has(this.k(x,y,z));}
 hop(a,b,c,d,e,f,m){for(let x=a;x<=b;x++)for(let y=c;y<=d;y++)for(let z=e;z<=f;z++){const q=typeof m==='function'?m(x,y,z):m;if(q!==undefined)this.set(x,y,z,q);}return this;}
 // lát cắt ngang bo góc, bán kính a(y), c(y)
 cot(y0,y1,a,c,m,n=4,cx=0,cz=0){for(let y=y0;y<=y1;y++){const A=typeof a==='function'?a(y):a,C=typeof c==='function'?c(y):c;for(let x=-14;x<=14;x++)for(let z=-14;z<=14;z++)if((Math.abs(x)/A)**n+(Math.abs(z)/C)**n<=1){const q=typeof m==='function'?m(x,y,z,A,C):m;if(q!==undefined)this.set(x+cx,y,z+cz,q);}}return this;}
 ra({rung=.05,s=1,phat=0,nham=.62}={}){const L=[...this.m.values()].filter(([x,y,z])=>!(this.co(x+1,y,z)&&this.co(x-1,y,z)&&this.co(x,y+1,z)&&this.co(x,y-1,z)&&this.co(x,y,z+1)&&this.co(x,y,z-1)));
  const g=new RoundedBoxGeometry(U*s*.985,U*s*.985,U*s*.985,2,U*s*.13);const mt=phat?new THREE.MeshBasicMaterial({color:'#fff'}):new THREE.MeshPhysicalMaterial({color:'#fff',roughness:nham,clearcoat:.12});const o=new THREE.InstancedMesh(g,mt,L.length);const M4=new THREE.Matrix4(),c=new THREE.Color();
  L.forEach(([x,y,z,m],i)=>{M4.setPosition(x*U*s,y*U*s,z*U*s);o.setMatrixAt(i,M4);c.set(m);if(rung)c.offsetHSL(0,0,(hat(x*3.1+y*7.7+z*13.3)-.5)*rung);o.setColorAt(i,c);});o.castShadow=o.receiveShadow=!phat;o.userData.khoi=L.length;return o;}}
// ---------- khung xương: mọi người lớn dùng chung tên khớp ----------
// phần dưới (chân, tà, váy) đánh dấu userData.duoi=1; phần còn lại gom vào khớp 'tren' xoay quanh hông
export const HONG_Y=25;
export function gomTren(G){const Q=new THREE.Group(),T=new THREE.Group();Q.position.y=HONG_Y*U;T.position.y=-HONG_Y*U;Q.add(T);[...G.children].filter(c=>!c.userData.duoi).forEach(c=>T.add(c));G.add(Q);(G.userData.khop??={}).tren=Q;for(const k of Object.values(G.userData.khop))k.userData.goc0=[k.rotation.x,k.rotation.y,k.rotation.z];return G;}
export const KHOP=['tren','dau','vaiP','vaiT','khuyuP','khuyuT','hongP','hongT','goiP','goiT'];
// đặt dáng: {vaiP:[x,y,z] radian,..., goc:{p:[x,y,z] khối, r:[x,y,z]}}; khớp không ghi thì về dáng gốc
export function dat(G,d={}){const k=G.userData.khop;for(const n in k)k[n].rotation.set(...(d[n]||k[n].userData.goc0));const g=d.goc||{};G.position.set(...(g.p||[0,0,0]).map(v=>v*U));G.rotation.set(...(g.r||[0,0,0]));return G;}
// chân có gối: tren/duoi là hàm nhận K và khoảng y
export function chanGoi(G,s,x,ve,giay){const t=(s<0?'P':'T'),kh=(G.userData.khop??={});const a=new K(),b=new K();ve(a,-11,2);ve(b,-23,-12);const g=nh([0,-11.5,0]),i=nh([0,11.5,0],b.ra({rung:.02}),giay);g.add(i);const L=nh([s*x,HONG_Y,0]);if(a.m.size)L.add(a.ra({rung:.02}));L.add(g);L.userData.duoi=1;kh['hong'+t]=L;kh['goi'+t]=g;G.add(L);return L;}
export const nh=(p,...a)=>{const g=new THREE.Group();if(p)g.position.set(p[0]*U,p[1]*U,p[2]*U);a.forEach(i=>g.add(i));return g;};
export const B={da:'#f6cfae',daT:'#eab58f',toc:'#2a1813',tocS:'#452a1f',ao:'#6fa389',aoT:'#578a71',aoS:'#7fb298',quan:'#fbf6ec',giay:'#f4ead8',khan:'#159a97',khanS:'#a6efe4',la:'#f2621b',laS:'#ffa02c',sen:'#fff7f2',senH:'#ff9fb4'};
// ---------- ngũ quan bằng khối nửa cỡ, dùng chung ----------
const MAT={thuong:[16,'.......','.#####.','#######','wddddw.','wddddw.','wdbbdw.','.dccd..'],gian:[15,'.....##','.#####.','#######','wddddw.','wdbbdw.','.dccd..'],tit:[15,'..###..','.#####.','##...##','#.....#'],nham:[13,'#.....#','##...##','.#####.','..###..'],to:[17,'.#####.','#wwwww#','#wwwww#','#wwdww#','#wwdww#','#wwwww#','.#####.'],lim:[14,'#######','#######','wddddw.','wdbbdw.']};
const MAY={thuong:[[3,19],[4,19],[5,20],[6,20],[7,20],[8,19]],gian:[[3,17],[4,17],[5,18],[6,18],[7,19],[8,19]],buon:[[3,20],[4,20],[5,19],[6,19],[7,18],[8,18]],cao:[[3,20],[4,21],[5,21],[6,21],[7,21],[8,20]]};
export const NET={cuoi:{mat:'thuong',may:'thuong',mieng:'cuoi'},vui:{mat:'tit',may:'cao',mieng:'to'},khi:{mat:'gian',may:'gian',mieng:'het',sang:1},doi:{mat:'thuong',may:'buon',mieng:'them'},khoc:{mat:'nham',may:'buon',mieng:'meu',le:1},so:{mat:'to',may:'buon',mieng:'nghien'},dacY:{mat:'lim',may:'cao',mieng:'meo'},nhech:{mat:'lim',may:'gian',mieng:'nhech'},nghiem:{mat:'lim',may:'thuong',mieng:'mim'},hien:{mat:'tit',may:'cao',mieng:'khong'}};
export function nguQuan({cx='cuoi',mau='#a8622c',mauS='#d08a45',mauMay='#5f3d2e',moi='#cf5a60',moiT='#93343c',nam=0,ma='#f3b096',mui='#e9ae88'}={}){const f=new K(),N0=typeof cx==='object'?cx:NET[cx];const D='#2b1510',L=moi,Lt=moiT;const g=(i,j,c)=>f.set(i,j,0,c),d2=(i,j,c)=>{g(i,j,c);g(-1-i,j,c);};
 const[y0,...R]=Array.isArray(N0.mat)?N0.mat:MAT[N0.mat];const mu={'#':D,d:'#4b2513',w:'#fff8ee',b:N0.sang?'#19b7ab':mau,c:N0.sang?'#8ff7ea':mauS};R.forEach((r,k)=>[...r].forEach((q,i)=>{if(nam&&q==='#'&&k<2&&N0.mat!=='tit'&&N0.mat!=='nham'&&N0.mat!=='to'&&(k===0||i>5))return;if(mu[q])d2(3+i,y0-k,mu[q]);}));
 if(N0.mat==='thuong'||N0.mat==='gian'){const y=N0.mat==='gian'?12:13;for(const x of[5,-7]){g(x,y,'#fff');g(x,y-1,'#fff');}}if(N0.mat==='lim'){g(5,12,'#fff');g(-7,12,'#fff');}
 for(const[i,j]of(Array.isArray(N0.may)?N0.may:MAY[N0.may])){d2(i,j,mauMay);if(nam)d2(i,j+1,mauMay);}for(const[i,j]of[[7,8],[8,8],[9,8],[7,7],[8,7],[9,7]])d2(i,j,ma);g(-1,8,mui);g(0,8,mui);if(nam){g(-1,9,mui);g(0,9,mui);}
 if(N0.le)for(const x of[5,6])for(let j=2;j<=9;j++)d2(x,j,j%3?'#6fd0f5':'#bdeeff');
 const O='#7c1f28',W='#fffaf4';const m={
  cuoi:()=>{for(let i=-3;i<=2;i++)g(i,4,Lt);d2(3,5,Lt);d2(4,6,Lt);for(let i=-2;i<=1;i++){g(i,3,L);g(i,5,L);}},
  to:()=>{for(let i=-5;i<=4;i++)g(i,6,Lt);for(let i=-4;i<=3;i++){g(i,5,W);g(i,4,O);}for(let i=-3;i<=2;i++)g(i,3,'#e2747a');for(let i=-2;i<=1;i++)g(i,2,L);d2(4,5,Lt);d2(4,4,L);d2(3,3,L);d2(2,2,L);},
  them:()=>{m.to();for(let j=-1;j<=3;j++)g(3,j,j===3?'#bdeeff':'#6fd0f5');g(4,0,'#6fd0f5');g(4,-1,'#6fd0f5');},
  het:()=>{for(let i=-4;i<=3;i++)for(let j=1;j<=6;j++){const e=i===-4||i===3;if(e&&(j===1||j===6))continue;g(i,j,e||j===1||j===6?L:j===5?W:j===2?'#e2747a':O);}},
  meu:()=>{for(let i=-2;i<=1;i++)g(i,6,Lt);for(let i=-3;i<=2;i++)g(i,5,O);for(let i=-4;i<=3;i++){g(i,4,O);g(i,3,O);}for(let i=-3;i<=2;i++)g(i,2,'#e2747a');d2(3,5,L);d2(4,4,L);d2(4,3,L);d2(3,2,L);},
  nghien:()=>{for(let i=-5;i<=4;i++)for(let j=2;j<=6;j++)g(i,j,j===2||j===6||i===-5||i===4?Lt:j===4?'#cbbfb4':(i+6)%2?W:'#e9e0d6');},
  meo:()=>{for(const[i,j]of[[4,5],[3,4],[2,4],[1,4],[0,5]])d2(i,j,Lt);},
  nhech:()=>{for(const[i,j]of[[-3,4],[-2,4],[-1,4],[0,4],[1,5],[2,5],[3,6]])g(i,j,Lt);},
  mim:()=>{for(let i=-3;i<=2;i++)g(i,4,Lt);d2(3,3,Lt);if(!nam)for(let i=-1;i<=0;i++){g(i,3,L);g(i,5,L);}},khong:()=>{}};if(Array.isArray(N0.mieng))for(const[i,j,c]of N0.mieng)g(i,j,c||Lt);else m[N0.mieng]();
 const fm=f.ra({s:.5,rung:0,nham:.55});fm.position.set(.25*U,0,5.38*U);return fm;}
// ---------- đầu: gốc ở cằm ----------
function dauTH({cx='cuoi',toc='dai'}={}){const h=new K();
 h.cot(0,13,y=>y<1?3.4:y<2?4.5:y<3?5.4:5.9,y=>y<1?4.2:y<2?5.1:5.5,B.da,9);
 const F=(x,y,c)=>h.set(x,y,Math.max(...[...Array(8)].map((_,i)=>h.co(x,y,i)?i:-9)),c);
 // tóc: mũ tóc, rẽ ngôi lệch, mái dài hai bên
 const T=new K();T.cot(2,16,y=>y<13?7.2:[7.2,6.8,6.1,4.6][y-13]??4.6,y=>y<13?6.7:[6.7,6.3,5.5,4.2][y-13]??4,(x,y,z)=>{const mep=x>-2?12.6-(x+1)*.34:12.6-(-2-x)*.62;if(z>1&&y<mep&&Math.abs(x)<6.4)return undefined;if(h.co(x,y,z))return undefined;return (x*3+z*5+700)%8<1?B.tocS:B.toc;},5);
 const gon=typeof toc==='object'?!toc.dai:toc!=='dai'&&toc!=='nua';for(const s of[-1,1])T.hop(s>0?6:-7,s>0?7:-6,gon?3:-4,9,1,gon?2:4,(x,y,z)=>z===2?B.tocS:B.toc);
 for(const s of[-1,1])h.set(s*7,2,0,'#fff4e2').set(s*7,1,0,'#ffd76a');
 const fm=nguQuan({cx});
 const mt=(x,y,z)=>(x*3+y+z*5+700)%8<1?B.tocS:B.toc;
 if(gon)T.hop(-6,6,0,5,-6,-5,mt);
 if(typeof toc==='object')toc.dung(T,mt,B);
 if(toc==='bui')T.cot(15,20,y=>[3,3.8,4.2,4.2,3.6,2.4][y-15],y=>[3,3.8,4.2,4.2,3.6,2.4][y-15],mt,2.6,0,-3);
 if(toc==='buiThap')T.cot(1,7,y=>[2.4,3.4,4,4.2,4,3.4,2.4][y-1],3.4,mt,2.6,0,-9);
 if(toc==='nua')T.cot(11,15,y=>[2.2,3,3.2,3,2][y-11],2.6,mt,2.6,0,-8);
 if(toc==='duoi'){for(let i=0;i<=24;i++){const t=i/24;T.cot(Math.round(16-t*24),Math.round(16-t*24),1.3+Math.sin(Math.min(1,t*1.12)*3.1)*2.1,1.8,mt,3,Math.round(-5-Math.sin(t*2.4)*5.5),-5);}T.cot(15,16,2.3,2.2,B.khan,3,-5,-4);}
 if(toc==='tet'){for(let i=0;i<=26;i++){const t=i/26;T.cot(Math.round(3-t*22),Math.round(3-t*22),1.3+.7*Math.abs(Math.sin(i*.8)),1.7,(x,y,z)=>i%4===0?B.tocS:B.toc,3,7,Math.round(3+Math.sin(t*2)*1.6));}T.cot(-20,-19,1.9,1.9,B.khan,3,7,4);}
 return nh(null,fm,h.ra({rung:.012}),T.ra({rung:.018,nham:.38}));}
const LA=['....#....','....#....','.#..#..#.','.##.#.##.','#########','.#######.','..#####..','.#######.','....#....','....#....'];
export function laKhoi(s=.55){const l=new K();LA.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')l.set(i-4,9-j,0,j>7?'#8a4a1c':(i===4?B.laS:(i+j)%4===0?'#ff7f2a':B.la));}));return l.ra({s,rung:.05});}
// ---------- tủ đồ Thu Hà: kín đáo, người lớn. Thêm bộ mới = thêm một dòng ----------
const soc=(p,q,k=8)=>(x,y,z=0)=>(x*2+y+z*2+90)%k===0?q:p;
export const DO={
 aoDai:{ten:'Áo dài xanh thêu sen',ao:soc(B.ao,B.aoS),vien:B.aoT,duoi:'ta',quan:soc(B.quan,'#efe7d8',6),giay:B.giay,sen:1,khan:'quang'},
 congSo:{ten:'Công sở',ao:(x,y,z)=>y<27?'#2f3b52':y<29?'#8a5a34':(z>1&&x===0?((y%4===1)?'#c9c2b4':'#ece6da'):'#fbf8f1'),vien:'#ece6da',duoi:'quan',quan:soc('#2f3b52','#3a4864',7),giay:'#8a5a34',khan:'no',toc:'nua',pk:['the','tui']},
 daoPho:{ten:'Dạo phố',ao:(x,y,z)=>z>1&&x===0&&y%4===1&&y>27?'#f7e3dc':z>1&&y>35&&Math.abs(x)<(y-34)*.4?'#fff7ee':(x*2+y+90)%9===0?'#dba39a':'#cf9088',vien:'#fff7ee',duoi:'xoe',quan:(x,y)=>(x*3+90)%5===0?'#e3b2aa':(x+y+90)%7===0?'#d49b93':'#daa59c',giay:'#cf9088',khan:'quang',pk:['muNoi','tui']},
 voPhuc:{ten:'Võ phục',ao:(x,y,z)=>y>=27&&y<=29?'#159a97':z>1&&y>29&&Math.abs(x-(y-35)*.6)<.9?'#e2652a':(x*2+y+z+90)%9===0?'#efe8da':'#fbf7ee',vien:'#e2652a',duoi:'quan',quan:soc('#fbf7ee','#efe8da',9),giay:'#4a3528',rong:3,khan:'dai',toc:'duoi',pk:['bangTran']},
 phuThuy:{ten:'Phép thuật',ao:(x,y,z)=>y<10?'#e0b64a':z>1&&Math.abs(x)<1?'#6d5a9c':(x*5+y*3+z+90)%23===0?'#f2d877':(x+y+z+90)%8===0?'#4d3f78':'#43366b',vien:'#e0b64a',duoi:'choang',quan:'#3a2f5c',giay:'#5a3a26',khan:'quang',pk:['muChop','dua']},
 noiTro:{ten:'Việc nhà',ao:(x,y,z)=>(Math.floor((x+90)/2)+Math.floor((y+z+90)/2))%2?'#e98a4a':'#f3b27c',vien:'#fff3e0',duoi:'xoe',quan:(x,y,z)=>(Math.floor((x+90)/2)+Math.floor((y+z+90)/2))%2?'#e98a4a':'#f3b27c',giay:'#8a5a34',khan:'toc',toc:'buiThap',pk:['tapDe','choi']},
 anhHung:{ten:'Siêu anh hùng',ao:(x,y,z)=>y>=26&&y<=28?'#ffc23a':z>1&&Math.abs(x)+Math.abs(y-36)<=3?'#f2621b':(x+y*2+z+90)%9===0?'#1f8f8b':'#17807d',vien:'#ffc23a',duoi:'quan',quan:soc('#17807d','#1f8f8b',9),giay:'#f2621b',ung:'#f2621b',khan:'choang',toc:'duoi'},
 aoMua:{ten:'Ngày mưa',ao:(x,y,z)=>z>1&&x===0?'#c99a14':(x+y+z+90)%9===0?'#ffe07a':'#f6c83a',vien:'#e0b02a',duoi:'choangNgan',quan:'#3b5b78',giay:'#d8452e',ung:'#d8452e',khan:'quang',toc:'tet',pk:['muMua','o']},
};
export function thuHaKhoi(o={}){const d=typeof o.do==='object'?o.do:DO[o.do||'aoDai'];const e={cx:'cuoi',tayP:[.05,0,-.10,.18],tayT:[0,0,.10,.18],chan:[0,0],dau:[0,0,0],bay:0,toc:d.toc||'dai',...o};const pkA=e.pk||d.pk||[],pk=pkA.filter(x=>typeof x==='string'),pkM=pkA.filter(x=>typeof x==='object');const G=new THREE.Group();G.userData.khop={};
 const R=(y,ps)=>{if(y<=ps[0][0])return ps[0][1];for(let i=1;i<ps.length;i++)if(y<=ps[i][0]){const[a,b]=ps[i-1],[c,f]=ps[i];return b+(f-b)*(y-a)/(c-a);}return ps.at(-1)[1];};
 const a=y=>R(y,[[22,5.6],[27,5.6],[32,4.5],[37,5.6],[40,6.4],[42,5.6],[43,3.2]]),c=y=>R(y,[[22,3.7],[28,3.6],[32,3.05],[37,3.6],[41,3.2],[43,2.6]]);
 const th=new K();th.cot(d.duoi==='quan'?22:24,43,a,c,d.ao,4);th.cot(43,45,2.7,2.5,d.vien,4);G.add(th.ra({rung:.03}));const co=new K();co.cot(44,47,2.2,2.2,B.daT,4);G.add(co.ra({rung:.01}));
 if(d.sen){const SE=['.....w.....','..w.www.w..','..wwwpwww..','w.wpwpwpw.w','wwwpwwwpwww','.wwwwpwwww.','...wwwww...','.....g.....','....g......','....g..ww..','.....gwww..','.....g.....','....g......','.wwg.......','.ww........'];const se=new K();SE.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')se.set(i-5,-j,0,q==='w'?B.sen:q==='p'?B.senH:'#d9efe0');}));const sm=se.ra({s:.42,rung:.01});sm.position.set(-3.1*U,40.2*U,3.62*U);sm.rotation.x=.04;G.add(sm);}
 // phần dưới
 const ta=new K(),gio=e.gio||.9;
 if(d.duoi==='ta')for(const s of[1,-1])for(let y=5;y<=25;y++){const t=(25-y)/20;const w=5.3+t*1.9,z=(s>0?3.4:-3.4)+s*(t*t*2.4)+Math.sin(t*4+(s>0?0:1.4))*.5;const dx=gio*t*t*2.2;for(let x=-8;x<=8;x++)if(Math.abs(x)<=w){const zz=z-s*(Math.abs(x)/w)**3*1.3;ta.set(x+dx,y,zz,y===5?B.aoT:(x*2+y+90)%8===0?B.aoS:B.ao);ta.set(x+dx,y,zz-s*.9,B.aoT);}}
 if(d.duoi==='xoe')for(let y=9;y<=25;y++){const t=(25-y)/16;ta.cot(y,y,5.6+Math.pow(t,.8)*4.4,3.8+Math.pow(t,.8)*3.8,y===9?d.vien:d.quan,2.6,Math.round(gio*t*t*1.6),0);}
 if(d.duoi==='choang')for(let y=3;y<=26;y++){const t=(26-y)/23;ta.cot(y,y,5.8+t*2.4,3.9+t*2,d.ao,3,Math.round(gio*t*t*1.2),0);}
 if(d.duoi==='choangNgan')for(let y=13;y<=27;y++){const t=(27-y)/14;ta.cot(y,y,5.8+t*2.2,3.9+t*1.8,y===13?d.vien:d.ao,3);}
 if(ta.m.size){const m=ta.ra({rung:.03});m.userData.duoi=1;G.add(m);}if(d.themDuoi){const m=d.themDuoi(e);m.userData.duoi=1;G.add(m);}
 const chanDa=d.duoi==='xoe'||d.chanTran;for(const[i,s]of[[0,-1],[1,1]]){const r=d.rong||2.5,dinh=d.duoi.startsWith('choang')?-9:2;const ve=(q,y0,y1)=>{if(chanDa)q.cot(Math.max(-23,y0),Math.min(-12,y1),1.75,1.75,B.da,4);else q.cot(Math.max(-23,y0),Math.min(dinh,y1),y=>d.duoi==='ta'?(y>-4?2.6:2.55+(-4-y)*.045):r,y=>2.7+(d.duoi==='ta'&&y<-4?(-4-y)*.03:0),d.quan,4);if(d.ung&&y0<-13)q.cot(-23,-13,r+.35,2.9,(x,y)=>y===-13?'#ffd9b0':d.ung,4);};
  const g=new K();const goi=d.duoi==='ta'||d.duoi==='xoe';if(goi){g.hop(-1,1,-25,-24,-1,4,d.giay).hop(-1,1,-24,-24,5,5,d.giay).hop(0,0,-25,-24,-2,-2,'#d9c6a4').set(0,-23,3,'#fff');}else g.hop(-2,2,-25,-25,-2,4,'#f3ede2').hop(-2,2,-24,-23,-2,3,d.giay).hop(-1,1,-24,-24,4,4,d.giay);
  const L=chanGoi(G,s,2.9,ve,g.ra({rung:.02}));L.rotation.x=e.chan[i];L.rotation.z=(e.dang||[0,0])[i];}
 // tay
 const m0=typeof d.ao==='function'?(x,y)=>{const q=d.ao(7,35+((y%3)+3)%3,-1);return (x*2+y+90)%7===0?q:d.ao(6,34,-1);}:d.ao;
 for(const[t,s]of[[e.tayP,-1],[e.tayT,1]]){const u=new K();u.cot(-10,1,y=>y>0?1.6:2.05,2.05,m0,4);const f=new K();f.cot(-8,0,1.9,1.9,(x,y)=>y===-8?d.vien:m0(x,y),4);const h=new K();const xoe=e.xoe&&s>0;
  if(xoe){const q=new K();q.hop(-3,3,-6,0,-1,1,B.da);for(const[x,l]of[[-3,4],[-1,5],[1,5],[3,4]])q.hop(x,x,-6-l,-7,-1,0,B.da);q.hop(-5,-4,-5,-4,-1,0,B.da).hop(-5,-5,-6,-6,-1,0,B.da);h.tay=q.ra({s:.5,rung:.012});h.tay.position.y=-9*U;}else{h.hop(-1,1,-11,-9,-1,1,B.da);h.hop(-1,1,-12,-12,0,1,B.da);h.set(-s*2,-10,1,B.da);}
  const vong=new K();if(s<0)vong.cot(-9,-9,2.1,2.1,'#5fb88a',4);const E=nh([0,-10,0],f.ra({rung:.03}),xoe?h.tay:h.ra({rung:.012}),vong.ra());E.rotation.set(...(t[4]||[-t[3],0,0]));
  if(s<0){const v=CAM(pk);if(v){v.rotation.x=t[3]-(pk.includes('tui')?0:0);v.position.y=-11*U;E.add(v);}}
  const A=nh([s*7.6,40.6,0],u.ra({rung:.03}),E);A.rotation.set(t[0],t[1],t[2]);G.add(A);const T0=s<0?'P':'T';Object.assign(G.userData.khop,{['vai'+T0]:A,['khuyu'+T0]:E});for(const m of pkM)if(m.gan==='tay'+T0){const v=m.dung(e);v.position.y-=10*U;E.add(v);}}
 // tóc dài sau lưng
 if(e.toc==='dai'||e.toc==='nua'||e.toc.dai){const td=new K();for(let y=20;y<=50;y++){const t=(50-y)/30,w=6.6-(t>.75?(t-.75)*9:0),dx=e.bay?-t*t*7:-t*t*1.2,dz=e.bay?-t*4:-Math.sin(t*3)*.9;for(let x=-7;x<=7;x++)if(Math.abs(x)<=w)for(let z=-7;z<=-4;z++)if(!(y>46&&z>-5))td.set(x+dx,y,z+dz,(x*3+90)%7<1?B.tocS:B.toc);}G.add(td.ra({rung:.018,nham:.38}));}
 // khăn sông: lúc nào cũng có, mỗi bộ đồ quàng một kiểu
 const k=new K();const day=(ps,w)=>{const cv=new THREE.CatmullRomCurve3(ps.map(p=>V(...p)));for(let i=0;i<=90;i++){const t=i/90,p=cv.getPoint(t);const so=(t>.70&&t<.77)||(t>.85&&t<.92);for(let j=-w;j<=w;j++)k.set(p.x+(e.bay?0:j),p.y+(e.bay?j:0),p.z,so?B.khanS:B.khan);}};
 const kieu=e.bay&&d.khan!=='choang'?'quang':d.khan;const vongCo=()=>k.cot(43,45,4.3,3.9,(x,y,z)=>Math.abs(x)<2.4&&Math.abs(z)<2.2?undefined:B.khan,4);
 if(kieu==='quang'){vongCo();if(e.bay){day([[-3,44,-3],[-10,47,-6],[-17,44,-7],[-25,50,-8],[-33,48,-9]],1);day([[-3,43,-3],[-10,41,-6],[-16,37,-7],[-23,41,-9],[-29,38,-10]],1);}else day([[3,44,3.6],[4,40,4.4],[4,34,4.4],[4,29,4.4]],1);}
 if(kieu==='no'){k.cot(43,44,3.4,3.1,(x,y,z)=>Math.abs(x)<2.4&&Math.abs(z)<2.2?undefined:B.khan,4);k.hop(-3,3,41,42,3,4,B.khan).hop(-4,-3,40,43,3,4,B.khan).hop(3,4,40,43,3,4,B.khan).hop(0,0,41,42,5,5,B.khanS).hop(-2,-1,37,40,4,4,B.khan).hop(1,2,36,40,4,4,B.khan).hop(1,2,37,37,4,4,B.khanS);}
 if(kieu==='dai'){k.hop(-1,1,27,29,4,5,B.khan);k.hop(-2,-1,18,27,5,5,(x,y)=>y===20||y===22?B.khanS:B.khan).hop(1,2,16,27,5,5,(x,y)=>y===18||y===20?B.khanS:B.khan);}
 if(kieu==='choang'){k.cot(42,44,5,4,(x,y,z)=>Math.abs(x)<2.4&&Math.abs(z)<2.2?undefined:B.khan,4);for(let y=8;y<=43;y++){const t=(43-y)/35,w=5.6+t*4,z=-5-t*4-Math.sin(t*5)*.8;for(let x=-10;x<=10;x++)if(Math.abs(x)<=w)k.set(x+gio*t*t*3,y,z-(Math.abs(x)/w)**2*-1.4,y===10||y===12?B.khanS:(x*2+y+90)%9===0?'#1eaaa6':B.khan);}}
 if(k.m.size)G.add(k.ra({rung:.03}));
 THAN(pk,G);if(d.themTren)G.add(d.themTren(e));for(const m of pkM)if(m.gan==='than')G.add(m.dung(e));
 const H=nh([0,45.6,.2],dauTH(e));DAU(pk,H,d);if(d.khan==='toc'){const b=new K();b.cot(12,14,7.5,7.2,(x,y)=>y===13?B.khanS:B.khan,4);b.hop(6,8,14,16,2,4,B.khan).hop(8,10,16,18,3,4,B.khan).hop(8,10,13,14,3,4,B.khan);H.add(b.ra({rung:.03}));}
 if(!pk.includes('khongLa')){const l=laKhoi(.62);l.position.set(6.6*U,11.4*U,5.2*U);if(d.khan==='toc')l.position.set(-6.6*U,9.2*U,5*U);l.rotation.set(-.1,.55,-.55);if(e.cx==='khoc'||e.cx==='so'){l.rotation.set(.35,.5,-2.5);l.position.y=11.6*U;}if(e.cx==='khi'){l.rotation.set(-.1,.3,.15);l.position.y=12.6*U;}H.add(l);}
 for(const m of pkM)if(m.gan==='dau')H.add(m.dung(e));H.rotation.set(...e.dau);G.add(H);G.userData.khop.dau=H;return gomTren(G);}
// ---------- phụ kiện ----------
function CAM(pk){const k=new K();if(pk.includes('tui')){k.hop(-4,4,-11,-5,-1,1,(x,y)=>y===-5?'#d8c79c':'#efe2c0').hop(-3,-3,-4,-1,0,0,'#c9a24a').hop(3,3,-4,-1,0,0,'#c9a24a').hop(-2,2,0,0,0,0,'#c9a24a').hop(-1,1,-7,-6,2,2,'#c9a24a');return k.ra({s:.8,rung:.02});}
 if(pk.includes('dua')){k.hop(0,0,-3,12,0,0,(x,y)=>y>10?'#fff3b0':'#7a4a26').hop(-1,1,12,12,0,0,'#ffe27a').hop(0,0,13,13,0,0,'#fff3b0').hop(0,0,12,12,-1,1,'#ffe27a');const m=k.ra({s:.8,rung:.03});return nh(null,(m.rotation.x=1.3,m));}
 if(pk.includes('choi')){k.hop(0,0,-16,26,0,0,'#b98246');k.cot(-26,-17,y=>1.4+(-17-y)*.32,1.6,(x,y)=>(x+20)%2?'#e6c25a':'#d3a83e',4);k.cot(-18,-17,1.8,1.8,B.khan,4);const m=k.ra({s:.8,rung:.04});return nh(null,m);}
 if(pk.includes('o')){k.hop(0,0,-3,30,0,0,'#8a5a34');for(let r=0;r<=12;r++){const y=Math.round(34-r*r*.05);for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++){const q=Math.hypot(x,z);if(q<=r+.4&&q>r-1)k.set(x,y,z,(Math.floor((Math.atan2(z,x)+3.15)/.785))%2?B.khan:B.khanS);}}const m=k.ra({s:.95,rung:.02});m.rotation.set(.95,0,.30);return nh(null,m);}return null;}
function THAN(pk,G){if(pk.includes('the')){const k=new K();k.hop(-2,2,-3,3,0,0,(x,y)=>y===3?'#159a97':(Math.abs(x)<=1&&y>=0&&y<=1)?'#f0b98f':y===-2&&Math.abs(x)<2?'#b8b0a2':'#ffffff').hop(0,0,4,5,0,0,'#c9a24a');const m=k.ra({s:.6,rung:0});m.position.set(3.4*U,34*U,4.2*U);G.add(m);}
 if(pk.includes('tapDe')){const k=new K();for(let y=11;y<=38;y++){const t=y<25?(25-y)/14:0,w=y>30?3.4:5+t*1.6;for(let x=-7;x<=7;x++)if(Math.abs(x)<=w)k.set(x,y,(y>30?4:4.4+t*3.6)-(Math.abs(x)/7)**3,y===11||(Math.abs(x)>w-1&&y<30)?'#ffd9b0':(y===22||y===21)&&Math.abs(x)<=3?(y===22?'#ffd9b0':'#fff3e0'):'#fffaf0');}k.hop(-6,6,27,28,-4,-4,'#fffaf0').hop(-2,2,24,30,-5,-5,'#fffaf0');G.add(k.ra({rung:.015}));}}
function DAU(pk,H,d){const k=new K();if(pk.includes('muNoi')){k.cot(14,14,7.4,7,'#e0d3b6',3,-1,0).cot(15,17,y=>[8.6,8.2,6][y-15],y=>[8.2,7.8,5.6][y-15],(x,y,z)=>(x+y+z+90)%7===0?'#e8dcc2':'#f3ead6',2.5,-2,0).hop(-2,-2,18,19,0,0,'#e0d3b6');}
 if(pk.includes('bangTran')){k.cot(11,11,7.4,6.6,(x,y,z)=>z>1||Math.abs(x)>6?'#e2652a':undefined,5).hop(-8,-7,9,11,-6,-5,'#e2652a').hop(-9,-8,5,9,-7,-6,'#e2652a');}
 if(pk.includes('muChop')){k.cot(13,14,10.4,10,(x,y)=>y===13?'#372c59':'#43366b',2.3);k.cot(15,16,6.8,6.4,'#e0b64a',2.6);for(let i=0;i<=13;i++){const t=i/13,r=6.4*(1-t)+.7;k.cot(17+i,17+i,r,r,(x,y,z)=>(x*5+y*3+z+90)%19===0?'#f2d877':(x+y+z+90)%7===0?'#4d3f78':'#43366b',2.5,-t*t*6,0);}}
 if(pk.includes('muMua')){k.cot(4,16,y=>y<13?8.2:[8.2,7.6,6.6,5][y-13],y=>y<13?7.6:[7.6,7,6,4.4][y-13],(x,y,z)=>(z>1&&y<13&&Math.abs(x)<7)||(z>-6&&Math.abs(x)<7.3&&y<14)?undefined:(x+y+z+90)%9===0?'#ffe07a':'#f6c83a',5);k.cot(13,13,8.6,9,(x,y,z)=>z>5?'#e0b02a':undefined,4);}
 if(k.m.size)H.add(k.ra({rung:.025}));}
// ---------- Mắm ----------
export function mamKhoi(){const c='#d2752a',b='#ffe6c4',s='#8a4316';const k=new K();k.cot(0,9,y=>y<2?5.4:6.4-(y-2)*.12,y=>y<2?4.4:5-(y-2)*.1,(x,y,z)=>z>2&&Math.abs(x)<4&&y<8?b:c,4);k.hop(-5,-2,0,1,4,7,b).hop(2,5,0,1,4,7,b).hop(-4,-3,3,6,4,5,c).hop(3,4,3,6,4,5,c).hop(-4,-3,2,2,5,6,b).hop(3,4,2,2,5,6,b);
 const du=new K();for(let i=0;i<14;i++){const t=i/13;du.hop(Math.round(t*4),Math.round(1+t*4),Math.round(t*12),Math.round(1+t*12),-1,0,t>.8?s:c);}
 const h=new K();h.cot(0,10,y=>y<1?5.6:y>9?5.8:7,y=>y<1?4:y>9?4.2:5.3,(x,y,z)=>Math.abs(x)>5&&(y===3||y===5)&&z>-2?s:c,5);for(const q of[-1,1])h.hop(q>0?3:-6,q>0?6:-3,11,11,-1,1,c).hop(q>0?4:-6,q>0?6:-4,12,12,-1,1,c).hop(q>0?5:-6,q>0?6:-5,13,13,-1,0,c).set(q*5,11,1,'#ff9c9c').set(q*5,12,1,'#ff9c9c');
 h.hop(-2,2,1,3,5,6,b).set(0,3,6,'#e8606a').set(0,1,6,'#8a4316').set(-1,1,7,b).set(1,1,7,b);for(const q of[-1,1]){for(const i of[3,4,5])h.set(q*i,6,5,'#3a1a0a');for(const i of[3,4,5])h.set(q*i,5,5,i===4?'#2a1a0a':'#a6d24a');h.set(q*4,4,5,'#a6d24a').set(q*3,4,5,'#a6d24a');}h.hop(-1,-1,9,10,5,5,s).hop(1,1,9,10,5,5,s);
 h.cot(11,13,3.2,3.2,(x,y,z,A)=>(Math.abs(x)+Math.abs(z))%2?'#c81f26':'#e23a3a',4);const D=nh([0,9.4,1],h.ra({rung:.04})),Q=nh([6,1,-2],du.ra({rung:.04})),g=nh(null,k.ra({rung:.04}),D,Q);g.userData.khop={dau:D,duoi:Q};for(const x of[D,Q])x.userData.goc0=[0,0,0];return g;}
export function khiKhoi(r=6.5){const k=new K();for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++){const d=Math.hypot(x,y,z);if(d<=3.6)k.set(x,y,z,'#f4fffd');}const v=new K();for(let i=0;i<170;i++){const a=hat(i)*6.283,b=Math.acos(2*hat(i+300)-1),R=4.6+hat(i+90)*4.2;v.set(R*Math.sin(b)*Math.cos(a),R*Math.cos(b),R*Math.sin(b)*Math.sin(a),['#22e0d0','#7ff5e6','#12b8c4','#c9fff6'][i%4]);}for(let i=0;i<60;i++){const a=i/60*6.283;v.set(Math.cos(a)*10,Math.sin(a)*3.4+Math.cos(a)*3,Math.sin(a)*10,'#b9fff4');}
 const G=nh(null,k.ra({phat:1,rung:0}),v.ra({phat:1,rung:0}));const L=new THREE.PointLight('#22d8cc',3.2,3,1.5);G.add(L);return G;}
export function san(w=30,d=20){const k=new K();for(let x=-w;x<=w;x++)for(let z=-d;z<=d;z++){if((Math.abs(x)/w)**6+(Math.abs(z)/d)**6>1)continue;const g=Math.floor((x+100)/5)+Math.floor((z+100)/5);const mach=(x+100)%5===0||(z+100)%5===0;k.set(x,-1,z,mach?'#c9a27c':g%2?'#e6c8a2':'#dfbd94');k.set(x,-2,z,'#b98d66');}return k.ra({rung:.04});}
