// chống nạnh: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT016',ten:'chống nạnh',dai:2.0,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P);
return{hongP:[-.04,0,-.14],hongT:[-.04,0,.14],goiP:[.08,0,0],goiT:[.08,0,0],
vaiP:[-.12,0,-.78],vaiT:[-.12,0,.78],khuyuP:[-1.95,0,0],khuyuT:[-1.95,0,0],
tren:[-.03,a*.06,.03*a],dau:[0,-a*.16,0],goc:{p:[0,.35,0],r:[0,0,0]}};}};
