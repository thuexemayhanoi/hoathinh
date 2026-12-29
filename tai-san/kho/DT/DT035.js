// vận công: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT035',ten:'vận công',dai:2.6,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=C(t*P);
return{hongP:[-.62,0,-.52],hongT:[-.62,0,.52],goiP:[.95,0,0],goiT:[.95,0,0],
vaiP:[-.95+.42*a,0,-.34+.3*b],vaiT:[-.95-.42*a,0,.34-.3*b],
khuyuP:[-1.25+.4*b,0,0],khuyuT:[-1.25-.4*b,0,0],
tren:[.1+.05*a,a*.12,0],dau:[.1,-a*.08,0],goc:{p:[0,-6+.7*a,0],r:[0,0,0]}};}};
