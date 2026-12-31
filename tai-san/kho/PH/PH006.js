// Chưởng chèn quảng cáo: chưởng chưa ra thì màn hình bật khỏi lòng bàn tay. t: 0–0.18 bật ra, 0.18–0.9 chạy quảng cáo mì, cuối thì thu lại.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
const BAT=['.........v.v.v.........','.....vvvvvvvvvvvvv.....','...vvmvmvmvmvmvmvmvv...','..vmvmvmvmvmvmvmvmvmv..','ttttttttttttttttttttttt','.txxxxxxxxxxxxxxxxxxxt.','.txxoxxxoxxxoxxxoxxxxt.','..txxxxxxxxxxxxxxxxxt..','...txxxxxxxxxxxxxxxt...','.....ttttttttttttt.....'],M={v:'#ffe07a',m:'#f2a72e',t:'#ffffff',x:'#2f7fc4',o:'#ffffff'};
export default {ma:'PH006',ten:'chưởng chèn quảng cáo',dai:3,
 dung(t){const k=new K(),e=x=>{x=Math.min(1,Math.max(0,x));return 1+2.2*(x-1)**3+1.2*(x-1)**2;},p=t<.9?e(t/.18):1-(t-.9)/.1,W=Math.max(3,Math.round(34*p)),H=Math.max(2,Math.round(23*p)),cy=40,z=18,q=t*9;
  k.hop(-W,W,cy-H,cy+H,z,z,(x,y)=>{const a=Math.atan2(y-cy+2,x)+q*.35;return Math.floor((a+20)/.3927)%2?'#ffb02c':'#ff7a26';});
  for(const[a,b,c,d]of[[-W-2,W+2,cy+H+1,cy+H+2],[-W-2,W+2,cy-H-2,cy-H-1],[-W-2,-W-1,cy-H,cy+H],[W+1,W+2,cy-H,cy+H]])k.hop(a,b,c,d,z-1,z+1,'#26303c');
  if(p>.75){const n=Math.round(Math.sin(q*2)*1.4);BAT.forEach((h,j)=>[...h].forEach((c,i)=>{if(M[c])k.set(i-11,cy+5-j+n,z+1,M[c]);}));for(let i=0;i<3;i++)for(let j=0;j<5;j++)k.set(-6+i*6+Math.round(Math.sin(q*2+j*.9+i)*1.2),cy+8+j+n,z+1,'#ffffff');
   k.hop(-W+1,W-1,cy-H+1,cy-H+2,z+1,z+1,(x)=>x<-W+1+(2*W-2)*Math.min(1,t/.9)?'#e2392b':'#ffe9c4');k.hop(W-13,W-2,cy-H+5,cy-H+9,z+1,z+1,(x,y)=>x===W-13||x===W-2||y===cy-H+5||y===cy-H+9?'#ffffff':'#33404f');k.hop(W-10,W-8,cy-H+6,cy-H+8,z+2,z+2,'#ffffff').hop(W-6,W-5,cy-H+6,cy-H+8,z+2,z+2,'#ffffff');}
  for(let i=0;i<26;i++){const a=r(i)*6.283+q*.2,R=(W+7)*(.9+r(i+50)*.35)*(.7+.3*p);k.set(Math.cos(a)*R,cy+Math.sin(a)*R*.72,z-2+Math.round(r(i+90)*4),['#ffe27a','#ffffff','#22d8cc','#ff9a3c'][i%4]);}
  return nh(null,k.ra({phat:1,rung:0}));}};
