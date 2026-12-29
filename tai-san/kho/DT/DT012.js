// gật đầu: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT012',ten:'gật đầu',dai:1.4,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*2);
return{hongP:[-.03,0,-.05],hongT:[-.03,0,.05],goiP:[.07,0,0],goiT:[.07,0,0],
vaiP:[.03,0,-.14],vaiT:[.03,0,.14],khuyuP:[-.3,0,0],khuyuT:[-.3,0,0],
tren:[.04+.05*a,0,0],dau:[.3+.3*a,0,0],goc:{p:[0,.25,0],r:[0,0,0]}};}};
