// đọc giấy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT027',ten:'đọc giấy',dai:2.8,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=.5-.5*C(t*P);
return{hongP:[-.04,0,-.06],hongT:[-.04,0,.06],goiP:[.08,0,0],goiT:[.08,0,0],
vaiP:[-1.02-.3*q,0,-.34+.2*q],vaiT:[-1.02,0,.34],khuyuP:[-.95-.75*q,0,0],khuyuT:[-.95,0,0],
tren:[.14,0,0],dau:[.36,S(t*P*2)*.16,0],goc:{p:[0,.3,0],r:[0,0,0]}};}};
