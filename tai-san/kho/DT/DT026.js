// ký giấy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT026',ten:'ký giấy',dai:2.4,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*3),b=C(t*P*3);
return{hongP:[-1.48,0,-.1],hongT:[-1.48,0,.1],goiP:[1.5,0,0],goiT:[1.5,0,0],
vaiP:[-.95+.06*a,0,-.18+.04*b],vaiT:[-1.0,0,.34],khuyuP:[-1.45+.09*b,0,0],khuyuT:[-1.35,0,0],
tren:[.24,.08,0],dau:[.38,.1,0],goc:{p:[0,-11,0],r:[0,0,0]}};}};
