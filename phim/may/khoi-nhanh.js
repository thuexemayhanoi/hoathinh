// Lưới khối dựng nhanh: thay K.ra() lúc quay phim. Chỉ giữ mặt lộ, cạnh vát và khe khối vẽ trong shader nên nhẹ hơn khoảng 100 lần
// so với hộp bo góc thật, có thêm bóng khuất ở góc (AO). Không phải sửa một file tài sản nào.
import {THREE} from '../../nhan-vat/kho/loi.js';import {K,U} from '../../nhan-vat/kho/khoi.js';
export const VEC=(...a)=>new THREE.Vector3(...a);
const hat=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s);};
// ---------- ánh sáng dùng chung cho cả cảnh ----------
export const SANG={uNang:{value:VEC(.45,.72,.53).normalize()},uNangM:{value:new THREE.Color(2.6,2.25,1.8)},uTroi:{value:new THREE.Color(.62,.74,.95)},uDat:{value:new THREE.Color(.62,.46,.36)},uVien:{value:new THREE.Color(.5,.62,.8)},uSuong:{value:new THREE.Vector4(1,.9,.75,0)},
 uBongT:{value:null},uBongM:{value:new THREE.Matrix4()},uBongK:{value:1},uDenP:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector4(0,-99,0,1))},uDenM:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector3())},uGio:{value:0}};
const VS=`attribute vec3 mau;attribute vec2 o;attribute float khuat;uniform vec4 uMem;uniform vec4 uNeo;uniform float uGio;uniform mat4 uBongM;
varying vec3 vN,vT,vB,vC,vP;varying vec2 vO;varying float vA;varying vec4 vS;
void main(){vec3 p=position;
 if(uNeo.w>0.){float s=max(0.,uNeo.y-p.y),L=uNeo.w,t=s/L;vec2 b=uMem.xy;float A=length(b);vec2 d=A>1e-4?b/A:vec2(0.);float k=A/L,c=cos(k*s),n=sin(k*s);float tr=dot(p.xz-uNeo.xz,d);
  if(A>1e-3&&s>0.){p.y=uNeo.y-n/k+tr*n;p.xz+=d*((1.-c)/k+tr*(c-1.));}
  float w=uMem.z*t*t;p.x+=w*sin(uGio*7.-s*uMem.w)*.7;p.z+=w*cos(uGio*6.1-s*uMem.w*.8);p.y+=w*.35*sin(uGio*8.3-s*uMem.w*1.3);}
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;mat3 m=mat3(modelMatrix);vN=m*normal;vec3 t1=abs(normal.y)>.5?vec3(1.,0.,0.):vec3(-normal.z*0.+(abs(normal.x)>.5?0.:1.),0.,abs(normal.x)>.5?1.:0.);vec3 t2=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);vT=m*t1;vB=m*t2;
 vC=mau;vO=o;vA=khuat;vS=uBongM*(w+vec4(normalize(vN)*.03,0.));gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;precision highp sampler2D;varying vec3 vN,vT,vB,vC,vP;varying vec2 vO;varying float vA;varying vec4 vS;
uniform vec3 uNang,uNangM,uTroi,uDat,uVien;uniform vec4 uSuong;uniform sampler2D uBongT;uniform float uBongK,uPhat,uBong,uMo;uniform vec4 uDenP[6];uniform vec3 uDenM[6];uniform vec3 uNhuom;uniform float uNhuomK;
float bong(){vec3 q=vS.xyz/vS.w*.5+.5;if(q.x<.002||q.x>.998||q.y<.002||q.y>.998||q.z>1.)return 1.;float r=0.,e=1./2048.;for(int i=0;i<9;i++){vec2 d=vec2(float(i%3)-1.,float(i/3)-1.)*1.35*e;r+=step(q.z-.0011,texture2D(uBongT,q.xy+d).r);}return r/9.;}
void main(){vec3 c=pow(vC,vec3(2.2));c=mix(c,uNhuom,uNhuomK);
 vec2 f=fwidth(vO);float g=max(f.x,f.y),k=1.-smoothstep(.10,.42,g);vec2 a=smoothstep(vec2(.82),vec2(1.),vO)-smoothstep(vec2(.82),vec2(1.),1.-vO);
 vec3 n0=normalize(vN),N=normalize(n0+(normalize(vT)*a.x+normalize(vB)*a.y)*.75*k),V=normalize(cameraPosition-vP);
 vec2 e=min(vO,1.-vO);float khe=1.-k*.34*(1.-smoothstep(.0,.075,min(e.x,e.y)));float ao=mix(.42,1.,vA)*khe;
 if(uPhat>1.5||uPhat<0.){gl_FragColor=vec4(c*abs(uPhat),uMo);return;}
 float nl=dot(N,uNang),sh=mix(1.,bong(),uBongK)*smoothstep(-.02,.12,dot(n0,uNang));float df=clamp(nl*.82+.18,0.,1.);
 vec3 L=mix(uDat,uTroi,N.y*.5+.5)*ao;L+=uNangM*df*sh*mix(.75,1.,ao);L+=uNangM*vec3(.20,.07,.03)*(1.-abs(nl))*sh;
 vec3 H=normalize(uNang+V);float sp=pow(max(dot(N,H),0.),36.)*uBong*sh*(.25+.75*smoothstep(.02,.25,dot(c,vec3(.33))));vec3 S=uNangM*sp*.35;
 for(int i=0;i<6;i++){vec3 d=uDenP[i].xyz-vP;float r=length(d),q=max(0.,1.-r/uDenP[i].w);if(q<=0.)continue;d/=r;L+=uDenM[i]*q*q*(max(dot(N,d),0.)*.85+.15);S+=uDenM[i]*q*q*pow(max(dot(N,normalize(d+V)),0.),30.)*.25*uBong;}
 float fr=pow(1.-max(dot(N,V),0.),3.);vec3 R=uVien*fr*(.35+.65*max(0.,dot(N,normalize(vec3(-uNang.x,.6,-uNang.z)))))*ao;
 vec3 o=c*L+S+R*(.12+c*.9)+c*uPhat;float d=length(cameraPosition-vP);o=mix(o,uSuong.rgb,1.-exp(-pow(d*uSuong.w,1.6)));gl_FragColor=vec4(o,uMo);}`;
const VSB=`uniform vec4 uMem;uniform vec4 uNeo;uniform float uGio;
void main(){vec3 p=position;if(uNeo.w>0.){float s=max(0.,uNeo.y-p.y),L=uNeo.w,t=s/L;vec2 b=uMem.xy;float A=length(b);vec2 d=A>1e-4?b/A:vec2(0.);float k=A/L,c=cos(k*s),n=sin(k*s);float tr=dot(p.xz-uNeo.xz,d);if(A>1e-3&&s>0.){p.y=uNeo.y-n/k+tr*n;p.xz+=d*((1.-c)/k+tr*(c-1.));}float w=uMem.z*t*t;p.x+=w*sin(uGio*7.-s*uMem.w)*.7;p.z+=w*cos(uGio*6.1-s*uMem.w*.8);}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
export function vatLieu({phat=0,bong=.5,mo=1}={}){const u={uMem:{value:new THREE.Vector4()},uNeo:{value:new THREE.Vector4()},uPhat:{value:phat},uBong:{value:bong},uMo:{value:mo},uNhuom:{value:new THREE.Color(1,1,1)},uNhuomK:{value:0}};
 const m=new THREE.ShaderMaterial({uniforms:{...SANG,...u},vertexShader:VS,fragmentShader:FS,transparent:mo<1});m.bongDo=new THREE.ShaderMaterial({uniforms:{uGio:SANG.uGio,uMem:u.uMem,uNeo:u.uNeo},vertexShader:VSB,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',side:THREE.DoubleSide});return m;}
// ---------- dựng lưới ----------
const MAT=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],BM={};
const rgb=h=>BM[h]||(BM[h]=(()=>{const c=new THREE.Color();c.set(h);c.convertLinearToSRGB();return[c.r,c.g,c.b];})());
export function luoi(ds,{rung=.05,s=1}={}){const key=(x,y,z)=>((x+600)*1201+(y+600))*1201+(z+600),S=new Set(ds.map(v=>key(v[0],v[1],v[2])));const P=[],N=[],C=[],O=[],A=[],I=[];const u=U*s;let n=0;
 for(const[x,y,z,h]of ds){let c=null;for(let f=0;f<6;f++){const[a,b,d]=MAT[f];if(S.has(key(x+a,y+b,z+d)))continue;
   if(!c){const j=rung?(hat(x*3.1+y*7.7+z*13.3)-.5)*rung*1.1:0;c=rgb(h).map(v=>Math.max(0,Math.min(255,Math.round((v+j)*255))));}
   const t1=b?[1,0,0]:a?[0,0,1]:[1,0,0],t2=b?[0,0,1]:[0,1,0],X=x+a,Y=y+b,Z=z+d;const q=[];
   for(const[i,j]of[[0,0],[1,0],[1,1],[0,1]]){const p=i*2-1,r=j*2-1;const s1=S.has(key(X+t1[0]*p,Y+t1[1]*p,Z+t1[2]*p)),s2=S.has(key(X+t2[0]*r,Y+t2[1]*r,Z+t2[2]*r)),s3=S.has(key(X+t1[0]*p+t2[0]*r,Y+t1[1]*p+t2[1]*r,Z+t1[2]*p+t2[2]*r));const ao=s1&&s2?0:3-(s1+s2+s3);q.push(ao);
    P.push((x+a*.5+t1[0]*p*.5+t2[0]*r*.5)*u,(y+b*.5+t1[1]*p*.5+t2[1]*r*.5)*u,(z+d*.5+t1[2]*p*.5+t2[2]*r*.5)*u);N.push(a*127,b*127,d*127,0);C.push(c[0],c[1],c[2],255);O.push(i*255,j*255);A.push(ao*85);}
   const lat=(a?a<0:b?b>0:d<0);const m=q[0]+q[2]>q[1]+q[3]?[0,1,2,0,2,3]:[1,2,3,1,3,0];if(!lat===!(a||b)){}const nx=[t1[1]*t2[2]-t1[2]*t2[1],t1[2]*t2[0]-t1[0]*t2[2],t1[0]*t2[1]-t1[1]*t2[0]],xuoi=nx[0]*a+nx[1]*b+nx[2]*d>0;for(let k=0;k<6;k+=3)xuoi?I.push(n+m[k],n+m[k+1],n+m[k+2]):I.push(n+m[k],n+m[k+2],n+m[k+1]);n+=4;}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(N),4,true));g.setAttribute('mau',new THREE.BufferAttribute(new Uint8Array(C),4,true));g.setAttribute('o',new THREE.BufferAttribute(new Uint8Array(O),2,true));g.setAttribute('khuat',new THREE.BufferAttribute(new Uint8Array(A),1,true));g.setIndex(n>65535?new THREE.BufferAttribute(new Uint32Array(I),1):new THREE.BufferAttribute(new Uint16Array(I),1));return g;}
const VL={};export const vlChung=(phat,bong)=>VL[phat+'/'+bong]||(VL[phat+'/'+bong]=vatLieu({phat:phat?2.1:0,bong}));
K.prototype.ra=function({rung=.05,s=1,phat=0,nham=.62}={}){const L=[...this.m.values()],g=luoi(L,{rung,s}),m=new THREE.Mesh(g,vlChung(phat,nham<.36?1.1:.45));m.castShadow=m.receiveShadow=!phat;m.userData.khoi=L.length;m.userData.mau=new Set(L.map(v=>v[3]));m.userData.khung=[Math.min(...L.slice(0,9000).map(v=>v[1])),Math.max(...L.slice(0,9000).map(v=>v[1]))].map(v=>v*U*s);return m;};
export const rieng=(m,o)=>{const phat=m.material.uniforms.uPhat.value,bong=m.material.uniforms.uBong.value;m.material=vatLieu({phat,bong,...o});return m.material.uniforms;};
