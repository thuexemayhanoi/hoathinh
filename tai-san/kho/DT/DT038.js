// đỡ đòn: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT038',ten:'đỡ đòn',dai:1.2,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.26)-u((t-.72)/.28),hit=S(u((t-.26)/.46)*P*2)*.06*q;
return{hongP:[-.55*q,0,-.1],hongT:[.38*q,0,.1],goiP:[.12+.62*q,0,0],goiT:[.12+.3*q,0,0],
vaiP:[-1.32*q+hit,0,.42*q],vaiT:[-1.26*q-hit,0,-.42*q],khuyuP:[-1.72*q,0,0],khuyuT:[-1.6*q,0,0],
tren:[-.18*q,.2*q,0],dau:[.14*q,.16*q,0],goc:{p:[0,-2.4*q,0],r:[0,0,0]}};}};
