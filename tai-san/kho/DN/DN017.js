// biển hiệu tiệm: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN017',ten:'biển hiệu tiệm',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#c93a2a', '#f2c14e', '#fff3d6', '#2e7d46', '#8a5a34', '#ffd98a'], ['#159a97', '#ffa02c', '#e8fbf6', '#b23c1e', '#6b4a2f', '#fff3c4'], ['#2a5078', '#ffd166', '#e3eef8', '#d92b2b', '#7a4a26', '#ffe3a3']][v];const r=n=>{const s=Math.sin(n*60.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(const s of[-1,1]){H(s*34-1,s*34+1,0,64,-1,1,c5);k.cot(0,3,5,5,c5,3,s*34,0);}
H(-42,42,42,68,-2,2,(x,y,z)=>Math.abs(z)===2?(y===42||y===68||Math.abs(x)===42?c2:c1):(y===42||y===68||Math.abs(x)===42?c2:undefined));
for(let i=0;i<6;i++){const x=-34+i*13;H(x,x+8,54,62,4,4,c3);H(x+2,x+6,50,53,4,4,c3);}
for(let i=0;i<5;i++)H(-30+i*14,-22+i*14,45,47,4,4,c4);
for(let x=-40;x<=40;x+=5){S(x,70,3,c6);S(x,40,3,c6);}
for(let y=45;y<=65;y+=5){S(-44,y,3,c6);S(44,y,3,c6);}
L(42,58,56,58,0,c5,2);H(50,64,48,58,-2,2,c2);H(54,60,51,55,3,3,c1);S(57,44,0,c6);L(57,48,57,45,0,c5,1);
  return nh(null,k.ra());}};
