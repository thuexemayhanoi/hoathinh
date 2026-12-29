// Lõi dựng nhân vật tròn, mềm. Mọi thứ là hình học tự viết bằng three.js, không dùng mô hình hay ảnh có sẵn.
import * as THREE from 'three';
export {THREE};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const R=Math.PI/180;
export const huong=(phi,el)=>V(Math.sin(phi*R)*Math.cos(el*R),Math.sin(el*R),Math.cos(phi*R)*Math.cos(el*R));
// biến quả cầu thành cái đầu: má phúng phính, mặt hơi phẳng, cằm nhỏ
export function dau(v,k=1){const{x,y,z}=v;const ma=Math.exp(-((y+.36)**2)/.12);const cam=y<-.55?1-(-.55-y)*.22:1;
 const f=z>0?1-.07*z*z:1;return V(x*(.605+.042*ma)*cam*k,y*(y>0?.615:.585)*k,z*(.575+.03*ma)*f*cam*k);}
export const P=(phi,el,k=1)=>dau(huong(phi,el),k);
export const vl=(mau,o={})=>new THREE.MeshPhysicalMaterial({color:mau,roughness:.5,clearcoat:.22,clearcoatRoughness:.45,sheen:.35,sheenRoughness:.6,sheenColor:new THREE.Color(mau).lerp(new THREE.Color('#fff'),.5),...o});
export const M=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o;};
export const nhom=(...a)=>{const g=new THREE.Group();a.flat().forEach(i=>i&&g.add(i));return g;};
// quét một dải thuôn theo đường cong: tóc, khăn, tay, râu. ws là bề rộng dọc theo dải, th là độ dày so với bề rộng
export function dai(ps,ws,m,{th=.45,tam=null,n=40,q=18,goc=0,soc=null}={}){
 const c=new THREE.CatmullRomCurve3(ps,false,'centripetal');const pos=[],idx=[],col=[];const C0=soc&&new THREE.Color(m.color),mauO=t=>{for(const[a,b,k]of soc)if(t>=a&&t<=b)return new THREE.Color(k);return C0;};const wAt=t=>{const f=t*(ws.length-1),i=Math.min(ws.length-2,Math.floor(f)),u=f-i,s=u*u*(3-2*u);return ws[i]*(1-s)+ws[i+1]*s;};
 let N0=null;for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),T=c.getTangentAt(t);let N;
  if(tam)N=p.clone().sub(tam);else N=N0?N0.clone():(Math.abs(T.y)>.9?V(0,0,1):V(0,1,0));
  N.addScaledVector(T,-N.dot(T)).normalize();N0=N;const B=T.clone().cross(N);const cap=Math.min(1,Math.sqrt(Math.max(0,1-((Math.abs(t-.5)*2)**14))));const w=Math.max(.0005,wAt(t)*cap);
  for(let j=0;j<q;j++){const a=j/q*Math.PI*2+goc;const v=p.clone().addScaledVector(B,Math.cos(a)*w).addScaledVector(N,Math.sin(a)*w*th);pos.push(v.x,v.y,v.z);if(soc){const k=mauO(t);col.push(k.r,k.g,k.b);}}}
 for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*q+j,b=i*q+(j+1)%q,d=a+q,e=b+q;idx.push(a,b,d,b,e,d);}
 const s=pos.length/3;const p0=c.getPointAt(0),p1=c.getPointAt(1);pos.push(p0.x,p0.y,p0.z,p1.x,p1.y,p1.z);for(let j=0;j<q;j++){idx.push(s,(j+1)%q,j);idx.push(s+1,n*q+j,n*q+(j+1)%q);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);if(soc){for(const t of[0,1]){const k=mauO(t);col.push(k.r,k.g,k.b);}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));m=m.clone();m.vertexColors=true;m.color.set('#fff');}g.computeVertexNormals();const o=M(g,m);o.material.side=THREE.DoubleSide;return o;}
// mảnh vỏ ôm theo đầu, từ phi0..phi1, độ cao el0..el1
export function vo(phi0,phi1,el0,el1,k,m,uv=false,a=48,b=40){const pos=[],u=[],idx=[];for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){const f=phi0+(phi1-phi0)*i/a,e=el0+(el1-el0)*j/b;const v=P(f,e,typeof k==='function'?k(f,e):k);pos.push(v.x,v.y,v.z);u.push(i/a,j/b);}
 for(let j=0;j<b;j++)for(let i=0;i<a;i++){const s=j*(a+1)+i;idx.push(s,s+1,s+a+1,s+1,s+a+2,s+a+1);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(idx);g.computeVertexNormals();const o=M(g,m);return o;}
export const cau=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=M(new THREE.SphereGeometry(r,40,30),m,x,y,z);o.scale.set(sx,sy,sz);return o;};
export const tron=(pts,m,seg=56)=>M(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(p[0],p[1]))).getPoints(48),seg),m);
export const mix=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString();
