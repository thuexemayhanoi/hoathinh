// đi bộ: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT002',ten:'đi bộ',dai:0.92,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P+3.1416);
return{hongP:[-a*.5,0,-.05],hongT:[-b*.5,0,.05],goiP:[mx(0,S(t*P+1.9))*.8,0,0],goiT:[mx(0,S(t*P+5.04))*.8,0,0],
vaiP:[a*.42,0,-.11],vaiT:[b*.42,0,.11],khuyuP:[-.38-.12*b,0,0],khuyuT:[-.38-.12*a,0,0],
tren:[.06,a*.08,0],dau:[0,-a*.06,S(t*P*2)*.02],goc:{p:[0,Math.abs(S(t*P))*.75,0],r:[0,0,S(t*P)*.03]}};}};
