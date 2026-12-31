// đứng thở: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT001',ten:'đứng thở',dai:3.2,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P-.5);
return{hongP:[-.03,0,-.04],hongT:[-.03,0,.04],goiP:[.06,0,0],goiT:[.06,0,0],
vaiP:[.04*a,0,-.16-.07*a],vaiT:[.04*a,0,.16+.07*a],khuyuP:[-.22-.06*b,0,0],khuyuT:[-.22-.06*b,0,0],
tren:[-.02+.035*a,0,0],dau:[.03*b,0,.015*a],goc:{p:[0,.35+.35*a,0],r:[0,0,0]}};}};
