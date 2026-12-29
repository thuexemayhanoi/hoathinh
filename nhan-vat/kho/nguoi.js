// Khung thân chung và dàn nhân vật. Đơn vị: người cao khoảng 2, mặt nhìn về +z.
import {THREE,V,P,dau,huong,vl,M,nhom,dai,vo,cau,tron,mix} from './loi.js';
import {khuonMat} from './mat.js';
export const DA='#ffdcc2';
const D=Math.PI/180;const O=V(0,0,0);
const vaiSau=(m,k=.12)=>mix(m,'#2a1420',k);
// ---------- lá thu trên đầu Thu Hà ----------
export function laThu(size=.42,m1='#ee4a12',m2='#ff9a1f'){const s=new THREE.Shape();const n=[[.03,0],[.13,.13],[.40,.05],[.35,.24],[.70,.36],[.52,.50],[.60,.76],[.32,.70],[.20,.86],[0,1.18]];
 const pt=[...n,...n.slice(0,-1).reverse().map(([x,y])=>[-x,y])];s.moveTo(pt[0][0],pt[0][1]);for(let i=1;i<pt.length;i++){const a=pt[i-1],b=pt[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const lom=i%2?.0:.0;s.quadraticCurveTo(mx*(1-.06-lom),my*(1-.02),b[0],b[1]);}
 const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.045,bevelThickness:.045,bevelSegments:6,curveSegments:8,steps:1});g.translate(0,0,-.025);
 const p=g.attributes.position,c=[];const a=new THREE.Color(m1),b=new THREE.Color(m2);for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setZ(i,p.getZ(i)-.22*x*x+.10*y*y);const t=Math.max(0,Math.min(1,1-Math.hypot(x*.95,y-.42)/.62));const k=a.clone().lerp(b,t);c.push(k.r,k.g,k.b);}
 g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();const la=M(g,vl('#fff',{vertexColors:true,roughness:.38,clearcoat:.5}));
 const gan=vl('#c9431a',{roughness:.5});const G=nhom(la,...[[[0,.02],[0,1.0]],[[0,.24],[.46,.40]],[[0,.24],[-.46,.40]],[[0,.46],[.36,.66]],[[0,.46],[-.36,.66]]].map(([a,b])=>{const z=(x,y)=>-.22*x*x+.10*y*y+.075;return dai([V(a[0],a[1],z(...a)),V((a[0]+b[0])/2,(a[1]+b[1])/2+.01,z((a[0]+b[0])/2,(a[1]+b[1])/2)),V(b[0],b[1],z(...b))],[.018,.016,.004],gan,{th:.7,n:14,q:8});}));
 G.scale.setScalar(size);return G;}
function laTrenDau({kieu='vui',xoay=0}={}){const cuong=vl('#7a4a22');const K={vui:[V(.02,.58,0),V(.02,.72,-.01),V(.07,.80,0)],ru:[V(.02,.58,0),V(.03,.76,.02),V(.16,.80,.08),V(.24,.70,.12)],bay:[V(.02,.58,0),V(.0,.74,-.03),V(-.03,.84,-.06)]}[kieu];
 const l=laThu(kieu==='bay'?.36:.31);const e=K[K.length-1];l.position.copy(e);l.rotation.set(kieu==='ru'?.5:-.10,(kieu==='bay'?.5:-.12)+xoay,kieu==='ru'?-2.5:kieu==='bay'?.16:-.30);return nhom(dai(K,[.03,.024,.020],cuong,{th:1,n:20,q:10}),l);}
// ---------- tóc ----------
export const TOC={
 thuHa:(m,o={})=>{const G=nhom();const phong=(f,e)=>1.10+.07*Math.max(0,Math.min(1,(25-e)/60));G.add(vo(58,302,-52,89,phong,m),vo(-59,59,33,89,phong,m));
  for(const[f,e,w,k]of[[-53,-3,.150,-3],[-36,9,.185,-6],[-15,14,.195,-7],[6,17,.175,-6],[33,12,.195,6],[51,-2,.155,3]]){const g=15;G.add(dai([P(g+(f-g)*.10,83,1.09),P(g+(f-g)*.55,61,1.165),P(f,42,1.19),P(f+k*.5,(e+38)/2,1.185),P(f+k,e,1.12)],[.05,w*.9,w*1.02,w*.88,w*.36],m,{th:.40,tam:O}));}
  for(const s of[-1,1]){G.add(dai([P(s*54,72,1.10),P(s*66,40,1.18),P(s*68,4,1.20),P(s*66,-28,1.23),P(s*57,-52,1.20)],[.08,.17,.19,.175,.07],m,{th:.42,tam:O}));G.add(dai([P(s*70,60,1.10),P(s*84,20,1.19),P(s*86,-14,1.24),P(s*82,-42,1.30),P(s*70,-58,1.30)],[.08,.20,.21,.18,.06],m,{th:.42,tam:O}));}
  for(let f=104;f<=256;f+=19)G.add(dai([P(f,34,1.10),P(f,0,1.19),P(f,-32,1.27),P(f,-54,1.31),P(f,-66,1.20)],[.08,.20,.21,.18,.07],m,{th:.42,tam:O}));
  const toi=vl(m.color.clone().multiplyScalar(.55),{roughness:1,clearcoat:0,sheen:0});G.add(cau(.50,toi,0,-.30,-.20,1.12,.92,.80));G.add(laTrenDau(o.la||{}));return G;},
 ot:(m)=>{const G=nhom(vo(62,298,-22,89,1.085,m),vo(-63,63,34,89,1.085,m));const xanh=vl('#3f9a3a');
  for(const[f,e,w]of[[-50,14,.13],[-28,22,.14],[-6,17,.14],[18,23,.14],[42,15,.13]])G.add(dai([P(f*.3,80,1.08),P(f*.8,52,1.16),P(f,(e+40)/2,1.17),P(f*1.05,e,1.12)],[.05,w,w*.9,.01],m,{th:.45,tam:O}));
  for(const s of[-1,1])G.add(dai([P(s*66,60,1.09),P(s*72,20,1.15),P(s*70,-10,1.13)],[.06,.13,.01],m,{th:.45,tam:O}));
  for(let f=92;f<=268;f+=25)G.add(dai([P(f,30,1.08),P(f,-8,1.15),P(f,-32,1.22)],[.08,.17,.01],m,{th:.45,tam:O}));
  G.add(dai([V(0,.50,-.05),V(.0,.74,-.10),V(.08,.98,-.10),V(.26,1.13,-.04),V(.44,1.10,.02)],[.20,.22,.165,.085,.006],m,{th:.95,n:50,q:24}));
  G.add(M(new THREE.TorusGeometry(.215,.055,14,30),xanh,0,.66,-.075));G.children.at(-1).rotation.x=Math.PI/2-.2;for(let i=0;i<5;i++){const a=i/5*6.283;G.add(dai([V(Math.cos(a)*.18,.67,-.08+Math.sin(a)*.18),V(Math.cos(a)*.27,.66,-.08+Math.sin(a)*.27),V(Math.cos(a)*.33,.60,-.08+Math.sin(a)*.33)],[.05,.05,.006],xanh,{th:.5,n:12,q:10}));}return G;},
 chanh:(m)=>{const G=nhom(vo(60,300,-34,89,1.10,m),vo(-61,61,34,89,1.10,m));for(const[f,e,w]of[[-52,12,.15],[-31,21,.16],[-10,24,.16],[11,24,.16],[32,21,.16],[52,12,.15]])G.add(dai([P(f*.2,82,1.09),P(f*.8,56,1.17),P(f,36,1.18),P(f,e,1.13)],[.05,w,w,.055],m,{th:.4,tam:O}));
  for(const s of[-1,1])G.add(dai([P(s*60,66,1.09),P(s*70,26,1.17),P(s*70,-14,1.19),P(s*58,-38,1.15)],[.07,.16,.15,.02],m,{th:.42,tam:O}));for(let f=90;f<=270;f+=22)G.add(dai([P(f,30,1.10),P(f,-10,1.18),P(f,-34,1.19),P(f,-46,1.08)],[.08,.19,.17,.03],m,{th:.42,tam:O}));
  const b=cau(.25,m,0,.72,-.10,1,.88,1);G.add(b);const lat=nhom(M(new THREE.CylinderGeometry(.13,.13,.035,36),vl('#8fc93a')),M(new THREE.CylinderGeometry(.112,.112,.045,36),vl('#f4f9c4')));for(let i=0;i<8;i++){const a=i/8*6.283;const t=cau(.03,vl('#c5e35a'),Math.cos(a)*.066,.02,Math.sin(a)*.066,1.25,.3,.72);t.rotation.y=-a;lat.add(t);}lat.rotation.set(1.25,0,-.55);lat.position.copy(P(47,42,1.27));G.add(lat);return G;},
 noiCom:(m)=>{const G=nhom();for(const s of[-1,1])for(const[f,e,w]of[[74,14,.12],[92,4,.14],[112,-4,.15],[138,-8,.15],[165,-10,.15]])G.add(cau(w,m,...P(s*f,e,1.06).toArray(),1,1,.8));
  const nap=vl('#f6f6f2',{roughness:.25,clearcoat:.8}),vien=vl('#c8d2da',{roughness:.2,metalness:.5});const N=nhom(M(new THREE.TorusGeometry(.63,.05,18,60),vien,0,.27,-.02));N.children[0].rotation.x=Math.PI/2;N.add(tron([[.63,.25],[.635,.30],[.565,.48],[.41,.63],[.20,.705],[.001,.72]],nap));N.add(cau(.085,vl('#33363d',{roughness:.3}),0,.78,0,1.2,.75,1.2),M(new THREE.CylinderGeometry(.05,.06,.06,24),vien,0,.72,0));
  const den=cau(.045,vl('#ff5a2e',{emissive:'#ff3b10',emissiveIntensity:1.4}),0,.40,.585,1.3,1,.6);N.add(den);N.rotation.x=-.08;G.add(N);
  const kh=new THREE.MeshPhysicalMaterial({color:'#fff',transparent:true,opacity:.55,roughness:1});for(const[x,y,r]of[[.0,.98,.07],[.09,1.09,.09],[-.03,1.21,.075]])G.add(cau(r,kh,x,y,-.02));G.children.slice(-3).forEach(i=>i.castShadow=false);
  // râu bạc
  for(const[x,y,w,l]of[[-.20,-.40,.12,.30],[-.10,-.44,.13,.42],[0,-.46,.14,.50],[.10,-.44,.13,.42],[.20,-.40,.12,.30]])G.add(dai([V(x*.9,y+.10,.44),V(x*1.02,y-l*.35,.50),V(x*.7,y-l,.47)],[.05,w,.01],m,{th:.55,n:24}));
  for(const s of[-1,1])G.add(dai([V(0,-.215,.565),V(s*.13,-.20,.575),V(s*.29,-.28,.51),V(s*.36,-.38,.44)],[.035,.058,.045,.006],m,{th:.7,n:24}));return G;},
};
// ---------- bàn tay ----------
function banTay(kieu,m){const G=nhom();if(kieu==='nam'){G.add(cau(.105,m,0,0,.05,1,.92,1.0));for(let i=0;i<4;i++)G.add(cau(.036,m,-.055+i*.037,.012,.135,1,1.5,1));G.add(cau(.036,m,.085,-.01,.08,1,1,1.5));}
 else if(kieu==='mo'){G.add(cau(.105,m,0,.04,.03,1,1.08,.48));for(const[x,y,r]of[[-.078,.15,.30],[-.027,.185,.10],[.027,.185,-.10],[.076,.155,-.30]]){const f=M(new THREE.CapsuleGeometry(.031,.075,8,16),m,x,y,.03);f.rotation.z=r;G.add(f);}const t=M(new THREE.CapsuleGeometry(.034,.06,8,16),m,.125,.03,.035);t.rotation.z=-1.05;G.add(t);}
 else{G.add(cau(.10,m,0,0,.045,.9,1,1.05));G.add(cau(.036,m,.078,.02,.07,1,1,1.5));}return G;}
// ---------- thân ----------
// tay: [khuỷu],[cổ tay],kiểu,[xoay bàn tay x,y,z] tính theo tọa độ người
export function nguoi(o){const e={da:DA,ao:'#fffaf2',quan:'#f0603f',giay:'#7a4424',tat:'#ffffff',mat:{},toc:'thuHa',mauToc:'#6d3a22',tocO:{},dau:[0,0,0],nga:0,tayP:[[-.40,.62,.06],[-.42,.40,.14],'tha',[0,0,0]],tayT:[[.40,.62,.06],[.42,.40,.14],'tha',[0,0,0]],chan:[[0,0],[0,0]],do:'yem',phu:null,...o};
 const da=vl(e.da,{roughness:.52,sheenColor:new THREE.Color('#ffb9a0'),sheen:.6}),ao=vl(e.ao,{roughness:.78,clearcoat:0}),quan=vl(e.quan,{roughness:.72,clearcoat:.05}),giay=vl(e.giay,{roughness:.4}),toc=vl(e.mauToc,{roughness:.36,clearcoat:.55,clearcoatRoughness:.3});
 const T=nhom();const than=nhom();
 than.add(tron([[.001,.34],[.22,.35],[.272,.45],[.258,.60],[.212,.735],[.13,.83],[.10,.86],[.001,.87]],ao));
 if(e.do==='yem'){than.add(tron([[.001,.275],[.19,.28],[.278,.325],[.30,.43],[.288,.545],[.276,.575],[.262,.572]],quan));
  const pr=new THREE.SplineCurve([[.285,.545],[.281,.62],[.262,.69],[.245,.745],[.228,.745]].map(p=>new THREE.Vector2(...p))).getPoints(20);const b=M(new THREE.LatheGeometry(pr,28,-.62,1.24),quan);b.material.side=THREE.DoubleSide;than.add(b);
  const khuy=vl('#ffd23f',{roughness:.2,metalness:.35,clearcoat:.8});for(const s of[-1,1]){than.add(dai([V(s*.125,.72,.215),V(s*.148,.80,.145),V(s*.14,.845,.02),V(s*.12,.78,-.14),V(s*.07,.58,-.262)],[.036,.038,.038,.038,.036],quan,{th:.42,n:30,q:12}));than.add(cau(.032,khuy,s*.128,.712,.236,1,1,.5));}
  const tui=vl(mix(e.quan,'#a8321f',.28),{roughness:.75});const p=dai([V(-.075,.60,.278),V(0,.598,.289),V(.075,.60,.278)],[.055,.06,.055],tui,{th:.16,tam:O,n:20});than.add(p);
  const song=vl('#bff3ee',{roughness:.4});for(const y of[.603])than.add(dai([V(-.060,y-.008,.303),V(-.030,y+.014,.309),V(0,y-.010,.312),V(.030,y+.014,.309),V(.060,y-.008,.303)],[.007,.012,.012,.012,.007],song,{th:.8,n:24,q:8}));}
 if(e.do==='vo'){const vien=vl(e.vien||'#fff',{roughness:.7});than.add(tron([[.001,.27],[.23,.275],[.30,.32],[.305,.45],[.272,.62],[.222,.745],[.135,.838],[.10,.86],[.001,.87]],quan));than.add(M(new THREE.TorusGeometry(.288,.036,14,48),vien,0,.50,0));than.children.at(-1).rotation.x=Math.PI/2;
  for(const s of[-1,1])than.add(dai([V(s*.115,.85,.075),V(s*.09,.76,.205),V(-s*.045,.60,.292),V(-s*.10,.515,.292)],[.026,.032,.032,.03],vien,{th:.42,n:26,q:12}));for(const s of[-1,1])than.add(dai([V(0,.50,.312),V(s*.05,.44,.33),V(s*.075,.34,.335)],[.022,.034,.03],vien,{th:.4,n:16,q:10}));than.add(cau(.036,vien,0,.50,.318));}
 if(e.do==='vest'){than.add(tron([[.001,.28],[.21,.285],[.288,.33],[.296,.45],[.274,.61],[.224,.742],[.15,.822],[.135,.80]],quan));for(const s of[-1,1])than.add(dai([V(s*.12,.83,.085),V(s*.125,.74,.20),V(s*.045,.63,.285),V(0,.58,.298)],[.022,.05,.04,.01],vl(mix(e.quan,'#ffffff',.35),{roughness:.7}),{th:.3,n:22,q:12}));than.add(dai([V(-.06,.81,.10),V(0,.72,.235),V(.06,.81,.10)],[.03,.055,.03],ao,{th:.3,n:14,q:10}));for(const y of[.52,.43])than.add(cau(.022,vl('#ffd23f',{metalness:.3,roughness:.25}),0,y,.302,1,1,.5));}
 than.scale.z=.90;T.add(than);
 // chân
 for(const[i,s]of[[0,-1],[1,1]]){const[dx,dz]=e.chan[i];const h=V(s*.135,.34,0),b=V(s*.145+dx,.085,dz);const mid=h.clone().lerp(b,.5);T.add(dai([h,h.clone().lerp(b,.28),h.clone().lerp(b,.42)],[.125,.135,.13],e.do==='vest'?vl('#5a4636'):quan,{th:1,n:18,q:24}));T.add(dai([h.clone().lerp(b,.3),mid,b],[.082,.08,.075],e.do==='yem'?da:(e.do==='vest'?da:quan),{th:1,n:18,q:20}));
  T.add(M(new THREE.TorusGeometry(.082,.030,12,28),vl(e.tat),b.x,b.y+.065,b.z));T.children.at(-1).rotation.x=Math.PI/2;T.add(cau(.125,giay,b.x+s*.006,b.y-.012,b.z+.045,.92,.70,1.32));T.add(cau(.125,vl(mix(e.giay,'#ffffff',.8)),b.x+s*.006,b.y-.062,b.z+.045,.97,.22,1.38));}
 // tay
 const tayAo=e.do==='vo'?quan:e.do==='vest'?quan:ao;
 for(const[t,s]of[[e.tayP,-1],[e.tayT,1]]){const vaiV=V(s*.185,.755,0),[k,c,kieu,r]=t;const kh=V(...k),co=V(...c);T.add(dai([vaiV,vaiV.clone().lerp(kh,.6).add(V(s*.02,.01,0)),kh,kh.clone().lerp(co,.86)],[.085,.092,.092,.09],tayAo,{th:1,n:34,q:24}));const dir=co.clone().sub(kh).normalize();const cu=M(new THREE.TorusGeometry(.078,.026,12,28),vl(mix(e.do==='yem'?e.ao:e.quan,'#ffffff',.25),{roughness:.8}),...kh.clone().lerp(co,.86).toArray());cu.quaternion.setFromUnitVectors(V(0,0,1),dir);T.add(cu);
  const bt=banTay(kieu,da);if(s<0)bt.scale.x=-1;const q=nhom(bt);bt.rotation.set(...r);if(kieu==='mo'){q.position.copy(co.clone().addScaledVector(dir,.02));}else{q.position.copy(co);q.quaternion.setFromUnitVectors(V(0,0,1),dir);}T.add(q);}
 // đầu
 const H=nhom();const so=new THREE.SphereGeometry(1,80,64);const p=so.attributes.position;for(let i=0;i<p.count;i++){const v=dau(V(p.getX(i),p.getY(i),p.getZ(i)));p.setXYZ(i,v.x,v.y,v.z);}so.computeVertexNormals();H.add(M(so,da));for(const s of[-1,1])if(e.tai!==false)H.add(cau(.095,da,...P(s*90,-10,1.0).toArray(),.55,1,.85));
 H.add(khuonMat(e.mat));if(TOC[e.toc])H.add(TOC[e.toc](toc,e.tocO));H.position.set(0,1.40,.02);H.rotation.set(...e.dau);T.add(H);T.userData.dau=H;
 T.add(M(new THREE.CylinderGeometry(.075,.09,.12,24),da,0,.86,0));if(e.phu)e.phu(T,{ao,quan,da});T.rotation.z=e.nga;return T;}
// ---------- khăn sông của Thu Hà ----------
export function khan(T,{bay=0,m='#1fa7a0'}={}){const v=vl(m,{roughness:.62,clearcoat:.08}),v2=vl('#a9efe6',{roughness:.6});const vong=M(new THREE.TorusGeometry(.150,.078,20,54),v,0,.868,.012);vong.rotation.x=Math.PI/2+.12;vong.scale.set(1.12,1,.95);T.add(vong);T.add(cau(.088,v,.13,.845,.155,1.05,.9,.85));
 const duoi=bay?[[[.12,.85,.10],[.34,.98,-.12],[.62,.92,-.26],[.92,1.12,-.34],[1.20,1.06,-.40]],[[.10,.84,.08],[.32,.80,-.16],[.58,.70,-.28],[.84,.84,-.40],[1.06,.72,-.46]]]:[[[.12,.83,.17],[.165,.72,.29],[.155,.60,.33],[.175,.46,.345]],[[.15,.83,.14],[.25,.74,.24],[.275,.64,.262],[.31,.55,.27]]];
 for(const d of duoi){const q=d.map(([x,y,z])=>V(bay<0?-x:x,y,z));T.add(dai(q,bay?[.06,.10,.115,.115,.10]:[.05,.078,.085,.082],v,{th:.24,n:120,q:18,soc:[[.66,.74,'#b9f2ea'],[.82,.90,'#b9f2ea']]}));}return T;}
export const thuHa=(o={})=>nguoi({mat:{},toc:'thuHa',mauToc:'#7a4126',...o,phu:(T,x)=>{khan(T,o.khan||{});o.phu&&o.phu(T,x);}});
// ---------- Mắm: mèo mập đội nắp chai ----------
export function mam(o={}){const e={mat:{},...o};const l=vl('#c26a24',{roughness:.6,sheen:.8,sheenColor:new THREE.Color('#ffd09a')}),b=vl('#ffe8c8',{roughness:.6}),s=vl('#7d3a12',{roughness:.6}),h=vl('#ff9c9c');const G=nhom();
 G.add(cau(.40,l,0,.36,-.03,1.06,.92,.98),cau(.31,b,0,.31,.135,.92,.88,.92));for(const x of[-1,1]){G.add(cau(.125,l,x*.19,.085,.26,1,.68,1.25),cau(.055,b,x*.19,.085,.385,1.1,.7,.6));G.add(dai([V(x*.31,.50,.12),V(x*.31,.36,.28),V(x*.20,.32,.375)],[.085,.09,.075],l,{th:1,n:20}));G.add(cau(.083,b,x*.185,.315,.385,1,.9,.9));}
 G.add(dai([V(.22,.18,-.32),V(.50,.16,-.34),V(.64,.36,-.26),V(.56,.58,-.20),V(.68,.70,-.18)],[.075,.085,.09,.085,.05],l,{th:1,n:40}));G.add(dai([V(.585,.605,-.195),V(.62,.655,-.19),V(.683,.703,-.18)],[.088,.08,.02],s,{th:1,n:14}));
 const H=nhom();const so=new THREE.SphereGeometry(1,70,54);const p=so.attributes.position;for(let i=0;i<p.count;i++){const v=dau(V(p.getX(i),p.getY(i),p.getZ(i)));p.setXYZ(i,v.x*1.08,v.y*.90,v.z);}so.computeVertexNormals();H.add(M(so,l));
 for(const x of[-1,1]){H.add(dai([V(x*.30,.34,-.02),V(x*.41,.54,-.03),V(x*.46,.70,-.02)],[.20,.14,.045],l,{th:.55,n:24}));H.add(dai([V(x*.31,.36,.075),V(x*.405,.52,.06),V(x*.445,.63,.04)],[.12,.085,.025],h,{th:.4,n:20}));for(const k of[0,1,2])H.add(dai([P(x*(58-k*2),-2-k*11,1.005).multiply(V(1.08,.90,1)),P(x*(70-k*2),-1-k*11,1.01).multiply(V(1.08,.90,1)),P(x*(84),1-k*12,1.0).multiply(V(1.08,.90,1))],[.006,.028,.03],s,{th:.5,tam:O,n:14,q:10}));}
 for(const[f,y]of[[-13,60],[0,56],[13,60]])H.add(dai([P(f,y+20,1.02).multiply(V(1.08,.90,1)),P(f,y,1.025).multiply(V(1.08,.90,1)),P(f*.9,y-17,1.015).multiply(V(1.08,.90,1))],[.02,.034,.006],s,{th:.5,tam:O,n:14,q:10}));
 const mo=nhom(cau(.125,b,-.075,-.155,.545,1,.8,.62),cau(.125,b,.075,-.155,.545,1,.8,.62),cau(.045,vl('#e8606a',{roughness:.25}),0,-.085,.628,1.25,.85,.7));H.add(mo);
 const f=khuonMat({dx:24,cao:-1,rong:9.4,dai:11.6,mau:'#6a9a2a',vien:'#3a1a0a',mi:false,may:[15,.25],mauMay:'#7d3a12',maA:0,mui:false,mieng:'khong',mo:.66,...e.mat});f.scale.set(1.08,.90,1);H.add(f);const net=vl('#5a2412');for(const x of[-1,1])H.add(dai([V(0,-.115,.645),V(x*.04,-.175,.655),V(x*.10,-.165,.632)],[.009,.012,.008],net,{th:1,n:14,q:8}));for(const x of[-1,1])for(const k of[0,1])H.add(dai([V(x*.17,-.15-k*.045,.60),V(x*.34,-.13-k*.075,.60),V(x*.50,-.10-k*.11,.52)],[.007,.006,.002],vl('#fff6e6'),{th:1,n:12,q:6}));
 const do_=vl('#d8262c',{roughness:.3,clearcoat:.8});const cap=nhom(M(new THREE.CylinderGeometry(.165,.18,.14,40),do_,0,0,0),M(new THREE.CylinderGeometry(.145,.165,.03,40),do_,0,.083,0));for(let i=0;i<26;i++){const a=i/26*6.283;cap.add(M(new THREE.CapsuleGeometry(.012,.10,4,8),do_,Math.cos(a)*.178,-.005,Math.sin(a)*.178));}cap.position.set(0,.605,.0);cap.rotation.set(-.08,0,.10);H.add(cap);H.position.set(0,.93,.05);H.scale.setScalar(.80);if(e.dau)H.rotation.set(...e.dau);G.add(H);return G;}
