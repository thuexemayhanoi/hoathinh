// né đòn: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT039',ten:'né đòn',dai:1.1,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.3)-u((t-.64)/.36);
return{hongP:[-.72*q,0,-.3*q],hongT:[-.34*q,0,.42*q],goiP:[.12+.95*q,0,0],goiT:[.12+.55*q,0,0],
vaiP:[-1.15*q,0,-.7*q],vaiT:[-.9*q,0,.3*q],khuyuP:[-1.5*q,0,0],khuyuT:[-1.85*q,0,0],
tren:[.22*q,-.18*q,.56*q],dau:[.1*q,-.3*q,-.3*q],goc:{p:[0,-7*q,0],r:[0,0,.14*q]}};}};
