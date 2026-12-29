// ngã sấp: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT032',ten:'ngã sấp',dai:1.25,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u((t-.12)/.62),bn=t>.74?S((t-.74)/.26*P)*.05*(1-t):0;
return{hongP:[-.18*q,0,-.07],hongT:[-.1*q,0,.07],goiP:[.1+.22*q,0,0],goiT:[.1+.3*q,0,0],
vaiP:[-2.78*q,0,-.4*q],vaiT:[-2.78*q,0,.4*q],khuyuP:[-.22*q,0,0],khuyuT:[-.22*q,0,0],
tren:[.24*q,0,0],dau:[-.34*q,0,0],goc:{p:[0,-1.5*q+bn*8,0],r:[1.34*q+bn,0,0]}};}};
