// chữ hiệu ứng: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU015',ten:'chữ hiệu ứng',dai:1.0,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*57.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const H=(...a)=>k.hop(...a);
const F={B:['##.','#.#','##.','#.#','##.'],U:['#.#','#.#','#.#','#.#','###'],P:['##.','#.#','##.','#..','#..'],'!':['#','#','#','.','#']};
const word=['B','U','P','!'],sc=2.6+Math.sin(Math.min(1,t*1.6)*3.1416)*1.5,y0=26+Math.sin(t*3.1416)*7;
let ox=-30;for(let wi=0;wi<4;wi++){const g=F[word[wi]];
 for(let row=0;row<5;row++)for(let col=0;col<g[row].length;col++)if(g[row][col]==='#')
  H(ox+col*sc,ox+col*sc+sc-1,y0+(4-row)*sc,y0+(4-row)*sc+sc-1,-1,1,(x,y,z)=>Math.abs(z)===1?'#c93a2a':'#ffd166');
 ox+=(g[0].length+1)*sc;}
for(let i=0;i<22;i++){const a=r(i)*6.283,d=26+t*22;S(Math.cos(a)*d*1.25,y0+8+Math.sin(a)*d*.62,2,i%2?'#ffa02c':'#ffffff');}
  return nh(null,k.ra({phat:1,rung:0}));}};
