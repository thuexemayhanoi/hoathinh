// tung chưởng một tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT036',ten:'tung chưởng một tay',dai:1.15,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const w=u(t/.34),s=u((t-.4)/.22),rc=u((t-.78)/.22),q=s*(1-rc);
return{hongP:[-.62*q-.3*w*(1-s),0,-.1],hongT:[.4*q,0,.1],goiP:[.15+.6*q,0,0],goiT:[.15+.24*q,0,0],
vaiP:[-1.58*q+.55*w*(1-s),0,-.14],vaiT:[-.7*w+.3*q,0,.6],khuyuP:[-1.55*w*(1-s)-.05*q,0,0],khuyuT:[-1.8*w,0,0],
tren:[.16*q,-.42*w+.66*q,0],dau:[0,-.3*w+.44*q,0],goc:{p:[0,-2.6*q,0],r:[0,0,0]}};}};
