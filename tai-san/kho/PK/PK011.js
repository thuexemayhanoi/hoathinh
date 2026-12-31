// Kính bay đẩy lên trán: hai tròng tròn viền da nâu, kính xanh có vệt sáng, dây da ôm quanh tóc. Không che mắt, không che kẹp lá.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK011',ten:'kính bay',gan:'dau',
 dung(){const G=nh(null),d=new K();d.cot(13,14,8.1,7.7,(x,y,z)=>Math.abs(x)<6.4&&Math.abs(z)<6?undefined:(x+z+90)%4===0?'#5a3520':'#7a4a2c',5);d.hop(6,8,12,15,-6,-5,'#c9a24a');G.add(d.ra({rung:.03}));
  const k=new K();for(const s of[-1,1])for(let x=-6;x<=6;x++)for(let y=-5;y<=5;y++){const e=Math.hypot(x/6.2,y/5.2);if(e>1)continue;const vien=e>.72;k.set(s*7+x,28+y,vien?17:16,vien?(e>.88?'#7a4a2c':'#b9793f'):x+y>1&&x+y<5?'#f2fdff':x+y<-3?'#1f8fb4':'#49c3e6');if(vien)k.set(s*7+x,28+y,16,'#5a3520');}k.hop(-1,0,27,29,16,17,'#c9a24a');G.add(k.ra({s:.5,rung:.02,nham:.3}));return G;}};
