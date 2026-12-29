// Sân khấu chụp ảnh: ánh sáng, bóng mềm, khử răng cưa bằng cách chồng nhiều lần chụp
import {THREE} from './loi.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export async function chup({ve,w,h,nen=['#ffe3b8','#ffb978'],san=null,cam=[0,1.28,6.4],nhin=[0,1.06,0],fov=24,mau=20,sang=1,trong=false}){
 const re=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});re.setSize(w,h,false);re.shadowMap.enabled=true;re.shadowMap.type=THREE.PCFSoftShadowMap;re.toneMapping=THREE.NeutralToneMapping;re.toneMappingExposure=1.05*sang;
 const sc=new THREE.Scene();sc.environment=new THREE.PMREMGenerator(re).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.50;sc.add(new THREE.HemisphereLight('#ffffff','#ffcfae',1.05));
 const c=new THREE.PerspectiveCamera(fov,w/h,.1,60);c.position.set(...cam);c.lookAt(...nhin);
 const key=new THREE.DirectionalLight('#fff1de',2.0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-1.6,near:.5,far:16});key.shadow.bias=-.0006;key.shadow.normalBias=.018;sc.add(key,key.target);key.target.position.set(0,.9,0);
 const rim=new THREE.DirectionalLight('#ffffff',1.7);rim.position.set(-3.4,3.2,-4.2);sc.add(rim);const fill=new THREE.DirectionalLight('#bfe6ff',.55);fill.position.set(-4,1.6,4);sc.add(fill);
 if(!trong){const s=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.24,color:'#6b2a12'}));s.rotation.x=-Math.PI/2;s.receiveShadow=true;sc.add(s);}
 await ve(sc,c);const acc=new Float32Array(w*h*4),px=new Uint8Array(w*h*4),gl=re.getContext();const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b);}return r;};
 for(let i=0;i<mau;i++){c.setViewOffset(w,h,hal(i+1,2)-.5,hal(i+1,3)-.5,w,h);const a=hal(i+1,5)*6.283,q=Math.sqrt(hal(i+1,7))*.8;key.position.set(2.6+Math.cos(a)*q,4.0+Math.sin(a)*q*.6,5.2+Math.sin(a)*q);re.render(sc,c);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);for(let k=0;k<acc.length;k++)acc[k]+=px[k];}
 const o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');const im=x.createImageData(w,h);for(let y=0;y<h;y++)for(let q=0;q<w;q++){const a=((h-1-y)*w+q)*4,b=(y*w+q)*4;const A=acc[a+3]/mau;im.data[b+3]=A;const k=A>0?255/A:0;for(let j=0;j<3;j++)im.data[b+j]=Math.min(255,acc[a+j]/mau*k);}
 const l=document.createElement('canvas');l.width=w;l.height=h;l.getContext('2d').putImageData(im,0,0);if(!trong&&nen){const g=x.createRadialGradient(w/2,h*.42,h*.05,w/2,h*.5,Math.max(w,h)*.75);g.addColorStop(0,nen[0]);g.addColorStop(1,nen[1]);x.fillStyle=g;x.fillRect(0,0,w,h);}else x.clearRect(0,0,w,h);x.drawImage(l,0,0);re.dispose();re.forceContextLoss();return o;}
