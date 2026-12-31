// Gói mì Sấm Sét: túi phồng hai đầu ép răng cưa, mặt trước có bát mì bốc khói, đôi đũa và tia sét.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
const BAT=['....h...h...h....','...h...h...h.....','....h...h...h....','.d...............','..d..vvvvvvv.....','...dvmvmvmvmv....','...vmvmvmvmvmv...','.tttttttttttttt..','.txxxxxxxxxxxxt..','..txxoxxoxxoxt...','...txxxxxxxxt....','....tttttttt.....'],MAU={h:'#fff6e0',d:'#8a4a26',v:'#ffd65a',m:'#f2a72e',t:'#ffffff',x:'#2f7fc4',o:'#ffffff'};
const SET=['...##','..##.','.##..','#####','..##.','.##..','##...','#....'];
export default {ma:'DC026',ten:'gói mì',cam:[0,4,0],
 dung(){const k=new K();for(let x=-14;x<=14;x++)for(let y=4;y<=36;y++){const u=x/14.6,v=(y-20)/17.4,d=5.2*Math.pow(Math.max(0,1-Math.abs(u)**4),.5)*Math.pow(Math.max(0,1-Math.abs(v)**4),.5);if(d<.5)continue;const D=Math.round(d);for(let z=-D;z<=D;z++){if(Math.abs(z)<D-1&&Math.abs(x)<13)continue;const tia=Math.floor((Math.atan2(y-15,x)+3.15)/.3925)%2;k.set(x,y,z,z<0?((x+y+90)%6===0?'#c9321f':'#e2452a'):y>28?'#d42a1c':tia?'#ff8a2a':'#ffa53c');}}
  for(const[a,b]of[[1,3],[37,39]])k.hop(-14,14,a,b,0,0,(x,y)=>(a===1?y===a:y===b)&&(x+90)%2?undefined:y===(a===1?2:38)?'#b3202a':'#f2543a');
  const ve=(R,x0,y0,m)=>R.forEach((r,j)=>[...r].forEach((q,i)=>{const c=m[q];if(c){const x=x0+i,y=y0-j;let z=7;while(z>0&&!k.co(x,y,z))z--;k.set(x,y,z+1,c);}}));ve(BAT,-8,21,MAU);ve(SET,-11,35,{'#':'#ffe14a'});ve(['####.####.##.','#..#.#..#.##.','#..#.####.##.'],-4,34,{'#':'#ffffff'});
  return nh(null,k.ra({rung:.03,nham:.35}));}};
