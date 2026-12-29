// ôm: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT045',ten:'ôm',dai:2.0,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.36)-u((t-.74)/.26);
return{hongP:[-.16*q,0,-.07],hongT:[-.16*q,0,.07],goiP:[.1+.2*q,0,0],goiT:[.1+.2*q,0,0],
vaiP:[-1.28*q,0,.5*q],vaiT:[-1.28*q,0,-.5*q],khuyuP:[-1.15*q,0,0],khuyuT:[-1.15*q,0,0],
tren:[.2*q,0,.07*q],dau:[.16*q,.24*q,.18*q],goc:{p:[0,-.9*q,0],r:[0,0,0]}};}};
