// Các bức ảnh mẫu. Thêm mục mới vào ANH rồi chạy nhan-vat/chup.py
import {THREE,V,nhom,cau,vl} from './loi.js';import {chup,VAI,khiCong} from './canh.js';import {thuHa,mam,laThu} from './nguoi.js';
const le=(c,X,Y,S)=>{for(const s of[-1,1]){const g=c.createLinearGradient(0,Y(-12),0,Y(-40));g.addColorStop(0,'rgba(120,205,255,.95)');g.addColorStop(1,'rgba(190,235,255,.75)');c.fillStyle=g;c.beginPath();c.roundRect(X(s*23.5)-3.4*S,Y(-11),6.8*S,27*S,3.4*S);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.fillRect(X(s*23.5)-1.6*S,Y(-14),1.3*S,20*S);}};
const moHoi=(c,X,Y,S)=>{for(const[a,b,k]of[[42,12,1],[46,2,.7]]){c.fillStyle='rgba(120,205,250,.95)';c.beginPath();c.moveTo(X(a),Y(b)-4*S*k);c.bezierCurveTo(X(a)+3.4*S*k,Y(b),X(a)+2.2*S*k,Y(b)+3*S*k,X(a),Y(b)+3*S*k);c.bezierCurveTo(X(a)-2.2*S*k,Y(b)+3*S*k,X(a)-3.4*S*k,Y(b),X(a),Y(b)-4*S*k);c.fill();}};
export const CAMXUC={
 vui:{mat:{mieng:'cuoiTo'},la:{kieu:'vui'}},
 titMat:{mat:{kieu:'cung',mieng:'cuoiTo',may:[16,0]},la:{kieu:'vui'}},
 vanCong:{mat:{mieng:'het',may:[11.5,1.25],dayMay:2,maA:.35},la:{kieu:'bay'}},
 doi:{mat:{mieng:'dai',may:[15.5,-.7],nhin:[0,.35]},la:{kieu:'vui'}},
 khoc:{mat:{kieu:'nham',mieng:'het',may:[15,-1.1],them:le},la:{kieu:'ru'}},
 so:{mat:{con:.62,mieng:'nghien',may:[16,-1],maA:.2,them:moHoi},la:{kieu:'ru'}},
 tuMan:{mat:{mo:.58,mieng:'meo',may:[13,.35]},la:{kieu:'vui'}},
};
const CHAO={tayT:[[.50,.70,.06],[.78,1.0,.16],'mo',[0,-.1,-.35]],tayP:[[-.42,.60,.02],[-.27,.46,.12],'nam',[0,0,0]],dau:[.02,-.10,.06]};
const CHUONG={tayT:[[.52,.74,.16],[.80,.80,.52],'mo',[-.10,.12,-.10]],tayP:[[-.46,.66,-.10],[-.40,.52,.16],'nam',[0,0,0]],chan:[[-.12,.12],[.14,-.10]],dau:[.04,-.12,.07],khan:{bay:-1}};
const la=(sc,ds)=>{for(const[x,y,z,s,a,b,c]of ds){const l=laThu(s);l.position.set(x,y,z);l.rotation.set(a,b,c);sc.add(l);}};
export const ANH={
 chao:async o=>chup({w:o.w||900,h:o.h||1180,mau:o.mau||6,cam:[0,1.34,7.4],nhin:[0,1.24,0],trong:!!o.trong,ve:async sc=>{const t=thuHa({...CHAO,...{mat:CAMXUC.vui.mat}});t.rotation.y=-.12;sc.add(t);}}),
 chuong:async o=>chup({w:o.w||1280,h:o.h||720,mau:o.mau||6,fov:o.fov||26,cam:o.cam||[.45,1.0,6.1],nhin:o.nhin||[.38,1.30,0],nen:['#ffd66b','#f0761f'],trong:!!o.trong,ve:async sc=>{const c=CAMXUC[o.cx||'vanCong'];const t=thuHa({...CHUONG,mat:{...c.mat,nhin:[.25,0]},tocO:{la:c.la}});t.rotation.y=-.10;sc.add(t);const k=khiCong('#22d8cc',.32);k.position.set(1.04,.90,.98);sc.add(k);
   la(sc,[[-1.15,1.75,-.3,.16,.4,.5,1.0],[1.35,1.75,-.4,.15,-.5,.3,-.8],[-1.45,.75,.2,.14,.8,-.4,2.2],[1.62,.62,.1,.12,.2,.9,-2.0],[-.85,.30,.9,.13,1.0,.2,.6]]);}}),
 mat:async o=>chup({w:o.w||520,h:o.h||560,mau:o.mau||5,fov:20,cam:[0,1.55,6.2],nhin:[0,1.58,0],trong:true,ve:async sc=>{const c=CAMXUC[o.cx];const t=thuHa({mat:c.mat,tocO:{la:c.la},khan:{bay:c.la.kieu==='bay'?-1:0}});t.rotation.y=-.16;sc.add(t);}}),
 dan:async o=>chup({w:o.w||1920,h:o.h||760,mau:o.mau||4,cam:[0,1.35,10.6],nhin:[0,1.17,0],fov:19,nen:['#fff3dc','#ffd9a6'],trong:!!o.trong,ve:async sc=>{const a=[['noiCom',-3.42],['ot',-1.76],['thuHa',-.06],['chanh',1.74]];for(const[n,x]of a){const t=VAI[n](n==='thuHa'?CHAO:{});t.position.x=x;t.rotation.y=-x*.09;sc.add(t);}const m=mam();m.position.set(3.32,0,.1);m.rotation.y=-.25;sc.add(m);}}),
 avatar:async o=>chup({w:800,h:800,mau:o.mau||16,fov:20,cam:[0,1.50,6.3],nhin:[.02,1.62,0],nen:['#7fe3d6','#1f9f98'],ve:async sc=>{const t=thuHa({...CHAO,tayT:[[.50,.72,.08],[.74,1.02,.20],'mo',[0,-.1,-.3]],mat:CAMXUC.vui.mat});t.rotation.y=-.14;sc.add(t);}}),
};
