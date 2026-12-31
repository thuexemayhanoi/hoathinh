// che mặt ngượng: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT020',ten:'che mặt ngượng',dai:2.0,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.28)-u((t-.72)/.28);
return{hongP:[-.1*q,0,-.06],hongT:[-.1*q,0,.06],goiP:[.08+.16*q,0,0],goiT:[.08+.16*q,0,0],
vaiP:[-1.18*q,0,.3*q],vaiT:[-1.18*q,0,-.3*q],khuyuP:[-2.24*q,0,0],khuyuT:[-2.24*q,0,0],
tren:[.3*q,0,.08*q],dau:[.42*q,0,.12*q],goc:{p:[0,-.7*q,0],r:[0,0,0]}};}};
