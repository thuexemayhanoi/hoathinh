// ngã ngửa: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT033',ten:'ngã ngửa',dai:1.3,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u((t-.1)/.64),bn=t>.74?S((t-.74)/.26*P)*.05*(1-t):0;
return{hongP:[-.5*q,0,-.1],hongT:[-.42*q,0,.1],goiP:[.12+.55*q,0,0],goiT:[.12+.48*q,0,0],
vaiP:[-2.5*q,0,-.95*q],vaiT:[-2.5*q,0,.95*q],khuyuP:[-.4*q,0,0],khuyuT:[-.4*q,0,0],
tren:[-.2*q,0,.08*q],dau:[-.3*q,0,.1*q],goc:{p:[0,-1.2*q+bn*8,0],r:[-1.32*q-bn,0,.05*q]}};}};
