// tung chưởng hai tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT037',ten:'tung chưởng hai tay',dai:1.25,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const w=u(t/.36),s=u((t-.42)/.2),rc=u((t-.8)/.2),q=s*(1-rc);
return{hongP:[-.7*q,0,-.34],hongT:[-.7*q,0,.34],goiP:[.15+.72*q,0,0],goiT:[.15+.72*q,0,0],
vaiP:[-1.56*q+.5*w*(1-s),0,-.3],vaiT:[-1.56*q+.5*w*(1-s),0,.3],
khuyuP:[-1.6*w*(1-s)-.06*q,0,0],khuyuT:[-1.6*w*(1-s)-.06*q,0,0],
tren:[.2*q,0,0],dau:[-.05*q,0,0],goc:{p:[0,-3.2*q,0],r:[0,0,0]}};}};
