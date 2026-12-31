// ngồi xếp bằng: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT008',ten:'ngồi xếp bằng',dai:3.0,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P);
return{hongP:[-1.35,0,-1.05],hongT:[-1.35,0,1.05],goiP:[1.85,0,0],goiT:[1.85,0,0],
vaiP:[-.5+.04*a,0,-.5],vaiT:[-.5+.04*a,0,.5],khuyuP:[-.42,0,0],khuyuT:[-.42,0,0],
tren:[-.02+.04*a,0,0],dau:[.05,0,.02*a],goc:{p:[0,-13.2,0],r:[0,0,0]}};}};
