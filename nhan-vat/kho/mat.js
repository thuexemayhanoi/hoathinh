// Khuôn mặt vẽ trên canvas rồi ôm lên đầu. 16 điểm ảnh = 1 độ; khung 120 x 100 độ.
import {THREE,vo,mix} from './loi.js';
const S=16,W=120*S,H=100*S;const X=p=>W/2+p*S,Y=e=>H/2-e*S;
const net=(c,m,w)=>{c.strokeStyle=m;c.lineWidth=w*S;c.lineCap=c.lineJoin='round';c.beginPath();};
function mot(c,s,e){const cx=X(s*e.dx),cy=Y(e.cao);const rx=e.rong*S,ry=e.dai*S;c.save();
 if(e.kieu==='cung'||e.kieu==='nham'){net(c,e.vien,1.75);const d=e.kieu==='cung'?1:-1;c.moveTo(cx-rx*.95,cy+d*3.2*S);c.quadraticCurveTo(cx,cy-d*7.4*S,cx+rx*.95,cy+d*3.2*S);c.stroke();if(e.mi){net(c,e.vien,1.1);c.moveTo(cx+s*rx*.95,cy+d*3.2*S);c.lineTo(cx+s*(rx+2.4*S),cy+d*(e.kieu==='cung'?1.6:4.6)*S);c.stroke();}c.restore();return;}
 if(e.kieu==='xoan'){net(c,e.vien,1.25);for(let i=0;i<64;i++){const a=i*.3,r=.3*S+i*.135*S;c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}c.stroke();c.restore();return;}
 const mo=e.mo;c.save();c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.clip();if(mo<1){c.beginPath();c.rect(cx-rx*1.2,cy-ry+(1-mo)*ry*1.5,rx*2.4,ry*3);c.clip();}
 c.fillStyle='#fffaf4';c.fillRect(cx-rx,cy-ry,rx*2,ry*2);
 const ix=cx+e.nhin[0]*2.2*S-s*.5*S,iy=cy+e.nhin[1]*2.4*S+.5*S,irx=rx*.86*e.con,iry=ry*.89*e.con;let g=c.createLinearGradient(0,iy-iry,0,iy+iry);g.addColorStop(0,'#1c0a08');g.addColorStop(.42,mix(e.mau,'#1c0a08',.55));g.addColorStop(.78,e.mau);g.addColorStop(1,mix(e.mau,'#ffe08a',.55));c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,irx,iry,0,0,7);c.fill();
 c.fillStyle='rgba(14,5,5,.9)';c.beginPath();c.ellipse(ix,iy-.6*S,irx*.5,iry*.5,0,0,7);c.fill();
 g=c.createRadialGradient(ix,iy+iry*.62,0,ix,iy+iry*.62,irx*.95);g.addColorStop(0,'rgba(255,226,150,.75)');g.addColorStop(1,'rgba(255,226,150,0)');c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,irx,iry,0,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.ellipse(ix-2.4*S,iy-4.1*S,2.7*S,3.3*S,-.3,0,7);c.fill();c.beginPath();c.arc(ix+2.7*S,iy+3.6*S,1.25*S,0,7);c.fill();c.globalAlpha=.75;c.beginPath();c.arc(ix+3.1*S,iy-4.9*S,.8*S,0,7);c.fill();c.globalAlpha=1;
 g=c.createLinearGradient(0,cy-ry,0,cy-ry*.35);g.addColorStop(0,'rgba(60,20,20,.42)');g.addColorStop(1,'rgba(60,20,20,0)');c.fillStyle=g;c.fillRect(cx-rx,cy-ry,rx*2,ry);c.restore();
 // mí trên
 const ty=cy-ry+(1-mo)*ry*1.5;net(c,e.vien,1.7);if(mo<1){c.moveTo(cx-rx*.98,ty+.6*S);c.quadraticCurveTo(cx,ty-1.2*S,cx+rx*.98,ty+.6*S);}else c.ellipse(cx,cy,rx,ry,0,Math.PI*1.10,Math.PI*1.90);c.stroke();
 if(e.mi){net(c,e.vien,1.15);const k=mo<1?[[.98,ty+.6*S,2.9,-1.3]]:[[.95,cy-ry*.36,2.7,-1.7],[.80,cy-ry*.64,2.5,-2.6]];for(const[a,b,p,q]of k){c.moveTo(cx+s*rx*a,b);c.quadraticCurveTo(cx+s*(rx*a+p*.7*S),b+.1*S,cx+s*(rx*a+p*S),b+q*S);}c.stroke();}
 c.restore();}
export const MIENG={
 cuoiTo:(c,e)=>{const y=Y(e.mc);c.save();c.beginPath();c.moveTo(X(-7.6),y-1.6*S);c.quadraticCurveTo(X(0),y+.4*S,X(7.6),y-1.6*S);c.quadraticCurveTo(X(6.6),y+8.4*S,X(0),y+8.6*S);c.quadraticCurveTo(X(-6.6),y+8.4*S,X(-7.6),y-1.6*S);c.closePath();c.fillStyle='#7c1f24';c.fill();c.clip();c.fillStyle='#fff';c.beginPath();c.moveTo(X(-7),y-3*S);c.lineTo(X(7),y-3*S);c.lineTo(X(6),y+1.2*S);c.quadraticCurveTo(X(0),y+2.6*S,X(-6),y+1.2*S);c.fill();c.fillStyle='#ff7f86';c.beginPath();c.ellipse(X(0),y+8.6*S,5*S,3.5*S,0,0,7);c.fill();c.restore();net(c,'#5a1a18',.75);c.moveTo(X(-8.2),y-2*S);c.quadraticCurveTo(X(0),y+.4*S,X(8.2),y-2*S);c.stroke();},
 cuoi:(c,e)=>{const y=Y(e.mc);net(c,'#5a1a18',1.05);c.moveTo(X(-4.8),y);c.quadraticCurveTo(X(0),y+4.6*S,X(4.8),y);c.stroke();},
 meo:(c,e)=>{const y=Y(e.mc);net(c,'#5a1a18',1);c.moveTo(X(-4.4),y-.4*S);c.quadraticCurveTo(X(-2.2),y+3*S,X(0),y);c.quadraticCurveTo(X(2.2),y+3*S,X(4.4),y-.4*S);c.stroke();},
 o:(c,e)=>{const y=Y(e.mc);c.fillStyle='#7c1f24';c.beginPath();c.ellipse(X(0),y+2*S,3*S,4*S,0,0,7);c.fill();c.fillStyle='#ff7f86';c.beginPath();c.ellipse(X(0),y+4.6*S,1.9*S,1.2*S,0,0,7);c.fill();},
 nghien:(c,e)=>{const y=Y(e.mc);c.fillStyle='#fff';c.beginPath();c.roundRect(X(-6),y-1.4*S,12*S,4.8*S,2*S);c.fill();net(c,'#5a1a18',.8);c.roundRect(X(-6),y-1.4*S,12*S,4.8*S,2*S);c.moveTo(X(-6),y+1*S);c.lineTo(X(6),y+1*S);for(const i of[-3,0,3]){c.moveTo(X(i),y-1.4*S);c.lineTo(X(i),y+3.4*S);}c.stroke();},
 het:(c,e)=>{const y=Y(e.mc);c.save();c.beginPath();c.roundRect(X(-8.6),y-4*S,17.2*S,14.6*S,[3*S,3*S,7.6*S,7.6*S]);c.fillStyle='#7c1f24';c.fill();c.clip();c.fillStyle='#fff';c.fillRect(X(-7.6),y-4.4*S,15.2*S,3.4*S);c.fillStyle='#ff7f86';c.beginPath();c.ellipse(X(0),y+10.8*S,6.4*S,4.6*S,0,0,7);c.fill();c.restore();net(c,'#5a1a18',.85);c.roundRect(X(-8.6),y-4*S,17.2*S,14.6*S,[3*S,3*S,7.6*S,7.6*S]);c.stroke();},
 buon:(c,e)=>{const y=Y(e.mc);net(c,'#5a1a18',1.05);c.moveTo(X(-4.4),y+2.6*S);c.quadraticCurveTo(X(0),y-2*S,X(4.4),y+2.6*S);c.stroke();},
 dai:(c,e)=>{MIENG.cuoiTo(c,e);const y=Y(e.mc);c.fillStyle='rgba(140,215,245,.95)';c.beginPath();c.moveTo(X(5.6),y+3*S);c.bezierCurveTo(X(9.4),y+8*S,X(9),y+12*S,X(6.8),y+12*S);c.bezierCurveTo(X(4.4),y+12*S,X(4.6),y+8*S,X(5.6),y+3*S);c.fill();},
 xeo:(c,e)=>{const y=Y(e.mc);net(c,'#5a1a18',1.05);c.moveTo(X(-3.6),y+1.6*S);c.quadraticCurveTo(X(2),y+3*S,X(5.4),y-1.8*S);c.stroke();},
 khong:()=>{}};
export function khuonMat(o={}){const e={dx:23.5,cao:-7.5,rong:11.4,dai:15.2,mo:1,con:1,nhin:[0,0],mau:'#c4652a',vien:'#3a1612',mi:true,kieu:'thuong',may:[14,0],mauMay:'#6b3a22',dayMay:1.5,mieng:'cuoiTo',mc:-27,ma:'255,112,112',maA:.55,mui:true,kinh:null,them:null,...o};
 const c0=document.createElement('canvas');c0.width=W;c0.height=H;const c=c0.getContext('2d');
 for(const s of[-1,1]){const g=c.createRadialGradient(X(s*38),Y(-21.5),0,X(s*38),Y(-21.5),9*S);g.addColorStop(0,`rgba(${e.ma},${e.maA})`);g.addColorStop(.5,`rgba(${e.ma},${e.maA*.62})`);g.addColorStop(1,`rgba(${e.ma},0)`);c.fillStyle=g;c.fillRect(X(s*38)-10*S,Y(-11.5),20*S,20*S);
  if(e.maA>.3){net(c,'rgba(226,80,84,.55)',.55);for(const i of[-1.7,.6]){c.moveTo(X(s*38+i),Y(-23));c.lineTo(X(s*38+i+1.5),Y(-20));}c.stroke();}
  mot(c,s,e);const[a,b]=e.may;net(c,e.mauMay,e.dayMay);c.moveTo(X(s*(e.dx-6)),Y(a-b*3.4));c.quadraticCurveTo(X(s*(e.dx+.6)),Y(a+2.6),X(s*(e.dx+7)),Y(a+b*2.6-.8));c.stroke();}
 if(e.mui){c.fillStyle='rgba(222,112,84,.55)';c.beginPath();c.ellipse(X(0),Y(-16.4),1.5*S,.95*S,0,0,7);c.fill();}
 MIENG[e.mieng](c,e);if(e.them)e.them(c,X,Y,S,net);
 const t=new THREE.CanvasTexture(c0);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const o2=vo(-60,60,-50,50,1.006,new THREE.MeshPhysicalMaterial({map:t,transparent:true,roughness:.55,clearcoat:.06,clearcoatRoughness:.5,polygonOffset:true,polygonOffsetFactor:-2}),true,60,50);o2.castShadow=false;return o2;}
