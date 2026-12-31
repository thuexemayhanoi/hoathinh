// Bầu trời trên phố: nhìn từ trên cao xuống. Phố nhỏ dưới xa, sông xanh chạy qua, mây xốp quanh người, mặt trời và đàn chim.
// o.may:0 bỏ đám mây làm chỗ đứng (cảnh bay). Đơn vị khối, Thu Hà cao 58, phố nằm thấp hơn chân 140 khối.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*127.7+3.1)*43758.5;return s-Math.floor(s);};
const dat=(G,k,p,o)=>{const m=k.ra(o);m.position.copy(nh(p).position);G.add(m);return m;};
const may=(G,x,y,z,c,n,s=4)=>{const k=new K(),B=[];for(let i=0;i<5;i++)B.push([(i-2)*c*.62+r(n+i)*2,r(n+i+20)*c*.3,(r(n+i+40)-.5)*c*.5,c*(.95-Math.abs(i-2)*.2)]);for(const[a,b,d,R]of B)for(let i=-Math.ceil(R);i<=R;i++)for(let j=-Math.ceil(R*.62);j<=R*.75;j++)for(let q=-Math.ceil(R*.8);q<=R*.8;q++){const l=(i/R)**2+(j/(R*(j<0?.62:.75)))**2+(q/(R*.8))**2;if(l<=1&&l>.45)k.set(a+i,b+j,d+q,b+j<-R*.25?'#dbe6f6':(i*3+j+q*5+90)%13===0?'#f1f6fd':'#ffffff');}dat(G,k,[x,y,z],{s,rung:.02});};
export default {ma:'BC011',ten:'bầu trời trên phố',
 cho:{thuHa:[-18,10],vaiPhu:[20,12]},
 may:[{ten:'toàn cảnh',cam:[0,74,215],nhin:[0,14,-30],fov:44},{ten:'nhìn xuống phố',cam:[-70,96,110],nhin:[6,-10,-40],fov:42},{ten:'ngang tầm bay',cam:[74,40,112],nhin:[-6,26,-10],fov:38}],
 dung(o={}){const G=nh(null),Y=-140;
  const nen=new K();nen.hop(-43,43,-1,-1,-36,34,(x,y,z)=>{const s=Math.round(6+Math.sin(z*.13)*9);if(Math.abs(x-s)<4)return (x+z*2+200)%7===0?'#a6efe4':'#159a97';if(Math.abs(x-s)<5)return '#efe0bf';if((x+200)%11===0||(z+200)%10===0)return (x+z+200)%5===0?'#f4ead2':'#8b93a0';return (x*3+z*7+400)%9===0?'#8cc672':'#a5d487';});dat(G,nen,[0,Y,0],{s:4});
  const T=['#f7dfa4','#f2c9b8','#fbf1dc','#cfe6cf','#f5d08c','#e9d5f0'],M=['#c9472f','#b5623a','#8a4a3a','#d9683c','#46688a'];let n=0;
  for(let i=-6;i<=6;i++)for(let j=-5;j<=4;j++){n++;const x=i*26+4,z=j*28-4;const s0=Math.round(6+Math.sin(z/4*.13)*9)*4;if(Math.abs(x-s0)<30)continue;if(r(n)<.14){const c=new K();c.hop(0,0,0,2,0,0,'#7a5230');for(let a=-2;a<=2;a++)for(let b=0;b<=3;b++)for(let d=-2;d<=2;d++)if(a*a+(b-1.5)**2+d*d<6)c.set(a,3+b,d,(a+b+d+9)%3?'#4fae55':'#6cc463');dat(G,c,[x,Y,z],{s:3});continue;}
   const h=new K(),w=2+Math.floor(r(n+7)*2),d=2,H=3+Math.floor(r(n+3)*6),t=T[n%6],m=M[(n*3)%5];h.hop(-w,w,0,H,-d,d,(a,b,c)=>b===0?'#c9b48c':c===d&&b%3===2&&(a+w)%2===1?(r(n+a*3+b)<.25?'#ffe28a':'#6fb3d8'):t);for(let q=0;q<=d+1;q++)h.hop(-w-1,w+1,H+1+q,H+1+q,-(d+1-q),d+1-q,(a)=>(a+9)%3===0?'#00000':m);
   for(const v of h.m.values())if(v[3]==='#00000')v[3]=M[(n*3+1)%5];dat(G,h,[x,Y,z],{s:4});}
  const tr=new K();for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++){const d=Math.hypot(x,y);if(d<=6.4)tr.set(x,y,0,d>5.2?'#ffc02e':'#ffe07a');}for(let i=0;i<12;i++){const a=i*Math.PI/6;for(const d of[8,9,10])tr.set(Math.cos(a)*d,Math.sin(a)*d,0,'#ffa02c');}dat(G,tr,[-92,84,-138],{s:4});
  may(G,-104,28,-96,6.4,3);may(G,100,52,-112,7.2,9);may(G,24,86,-130,5.6,14);may(G,-46,-34,-70,5.2,21);may(G,78,-22,-40,5.4,27);may(G,-120,-10,10,5,33);
  if(o.may!==0){may(G,-20,-13,8,5.2,41,3);may(G,24,-13,10,5.2,47,3);}
  const c=new K();for(const[x,y,z]of[[-40,64,-60],[-24,72,-66],[-54,74,-70],[36,30,-50]]){c.hop(x-1,x+1,y,y,z,z,'#39465a');for(const s of[-1,1])c.hop(Math.min(x+s*2,x+s*5),Math.max(x+s*2,x+s*5),y+1,y+1,z,z,'#4c5c74').set(x+s*6,y+2,z,'#39465a');}G.add(c.ra());
  return G;}};
