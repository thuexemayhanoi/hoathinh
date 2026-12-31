// Sân khấu quay phim: bóng đổ, ánh sáng HDR, quầng sáng, xóa phông theo độ sâu, chỉnh màu. Chạy trên CPU (SwiftShader).
import {THREE} from '../../nhan-vat/kho/loi.js';import {SANG} from './khoi-nhanh.js';
const QV='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const qm=(f,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:QV,fragmentShader:'precision highp float;varying vec2 v;'+f,depthTest:false,depthWrite:false});
export class SanKhau{
 constructor(w,h,{ms=4}={}){const re=this.re=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});re.setPixelRatio(1);re.setSize(w,h,false);re.autoClear=true;re.outputColorSpace=THREE.LinearSRGBColorSpace;re.toneMapping=THREE.NoToneMapping;this.w=w;this.h=h;
  const hf={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};this.a=new THREE.WebGLRenderTarget(w,h,{...hf,samples:ms});this.a.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
  const r=(k)=>new THREE.WebGLRenderTarget(Math.ceil(w/k),Math.ceil(h/k),{...hf,depthBuffer:false});this.b=[r(4),r(4),r(8),r(8),r(16),r(16),r(3),r(3)];
  this.bo=new THREE.WebGLRenderTarget(2048,2048,{depthTexture:new THREE.DepthTexture(2048,2048,THREE.UnsignedIntType)});this.bc=new THREE.OrthographicCamera(-4,4,4,-4,.1,40);
  this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.qs=new THREE.Scene();this.qs.add(this.q);this.qc=new THREE.Camera();
  this.mL=qm('uniform sampler2D t;uniform float n;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(texture2D(t,v+(vec2(float(i%2),float(i/2))-.5)*p).rgb,vec3(14.))*.25;if(n>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(n,n*1.9,l);}gl_FragColor=vec4(c,1.);}',{t:{value:null},n:{value:0},p:{value:new THREE.Vector2()}});
  this.mM=qm('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);c+=texture2D(t,v+d*float(i)).rgb*k;w+=k;}gl_FragColor=vec4(c/w,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
  this.mC=qm(`uniform sampler2D t,z,b0,b1,b2,m;uniform vec4 net;uniform vec2 cz;uniform vec3 nang,ha;uniform float quang,toi,dam,sac,hat_,gio,trang,den,xam;
   float dz(vec2 u){float d=texture2D(z,u).r;return cz.x*cz.y/(cz.y-d*(cz.y-cz.x));}
   vec3 fil(vec3 x){x*=1.02;return clamp((x*(2.2*x+.12))/(x*(2.15*x+.62)+.13),0.,1.);}
   void main(){vec3 c=texture2D(t,v).rgb;if(net.y>0.){float d=dz(v);float k=clamp((abs(d-net.x)-net.z)/max(.05,net.x)*net.y,0.,1.);if(d<net.x)k*=.7;c=mix(c,texture2D(m,v).rgb,smoothstep(.0,1.,k));}
    c+=(texture2D(b0,v).rgb*.5+texture2D(b1,v).rgb*.35+texture2D(b2,v).rgb*.3)*quang;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,sac)*nang+ha*.06;c=fil(c);c=mix(c,smoothstep(0.,1.,c),dam);c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(1.02,1.,.97),xam);
    vec2 q=(v-.5)*vec2(.82,1.);c*=1.-toi*smoothstep(.28,.86,length(q));c+=(fract(sin(dot(gl_FragCoord.xy+gio*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*hat_;c=mix(c,vec3(1.),trang);c*=1.-den;gl_FragColor=vec4(c,1.);}`,
   {t:{value:null},z:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},m:{value:null},net:{value:new THREE.Vector4()},cz:{value:new THREE.Vector2()},nang:{value:new THREE.Color(1,1,1)},ha:{value:new THREE.Color(0,0,0)},quang:{value:.5},toi:{value:.35},dam:{value:.18},sac:{value:1.08},hat_:{value:.018},gio:{value:0},trang:{value:0},den:{value:0},xam:{value:0}});
  this.cam=new THREE.PerspectiveCamera(36,w/h,.05,120);this.bongO={tam:new THREE.Vector3(),r:3.2};}
 pass(m,to){this.q.material=m;this.re.setRenderTarget(to);this.re.render(this.qs,this.qc);}
 bong(sc){const c=this.bc,{tam,r}=this.bongO,n=SANG.uNang.value;c.left=c.bottom=-r;c.right=c.top=r;c.near=.1;c.far=r*6;c.position.copy(tam).addScaledVector(n,r*3);c.up.set(0,1,0);c.lookAt(tam);c.updateProjectionMatrix();c.updateMatrixWorld();
  SANG.uBongM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);SANG.uBongT.value=null;const doi=[];sc.traverse(o=>{if(!o.isMesh)return;if(!o.castShadow||!o.material.bongDo){if(o.visible){o.visible=false;doi.push([o,null]);}}else{doi.push([o,o.material]);o.material=o.material.bongDo;}});
  const nen=sc.background;sc.background=null;this.re.setRenderTarget(this.bo);this.re.clear();this.re.render(sc,c);sc.background=nen;for(const[o,m]of doi)if(m)o.material=m;else o.visible=true;SANG.uBongT.value=this.bo.depthTexture;}
 ve(sc,{net=0,mo=0,sau=.2,quang=.5,toi=.24,dam=.2,sac=1.2,hat:h=.018,gio=0,nang=[1,1,1],ha=[0,0,0],trang=0,den=0,xam=0,bong=true,nguong=1.15}={}){const re=this.re,B=this.b,c=this.cam;c.updateProjectionMatrix();c.updateMatrixWorld();if(bong)this.bong(sc);re.setRenderTarget(this.a);re.render(sc,c);
  const L=this.mL.uniforms,M=this.mM.uniforms,T=(s,d,n=0)=>{L.t.value=s.texture;L.n.value=n;L.p.value.set(2/s.width,2/s.height);this.pass(this.mL,d);},G=(s,d)=>{M.t.value=s.texture;M.d.value.set(1/s.width,0);this.pass(this.mM,d);M.t.value=d.texture;M.d.value.set(0,1/s.height);this.pass(this.mM,s);};
  T(this.a,B[0],nguong);G(B[0],B[1]);T(B[0],B[2]);G(B[2],B[3]);T(B[2],B[4]);G(B[4],B[5]);if(mo>0){T(this.a,B[6]);G(B[6],B[7]);}
  const C=this.mC.uniforms;C.t.value=this.a.texture;C.z.value=this.a.depthTexture;C.b0.value=B[0].texture;C.b1.value=B[2].texture;C.b2.value=B[4].texture;C.m.value=B[6].texture;C.net.value.set(net,mo,sau,0);C.cz.value.set(c.near,c.far);Object.assign(C.quang,{value:quang});C.toi.value=toi;C.dam.value=dam;C.sac.value=sac;C.hat_.value=h;C.gio.value=gio;C.nang.value.setRGB(...nang);C.ha.value.setRGB(...ha);C.trang.value=trang;C.den.value=den;C.xam.value=xam;this.pass(this.mC,null);}
}
