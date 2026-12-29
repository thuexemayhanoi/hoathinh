// cười lăn: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT047',ten:'cười lăn',dai:2.2,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*2),b=S(t*P);
return{hongP:[-.48-.24*a,0,-.16],hongT:[-.48+.24*a,0,.16],goiP:[.72+.3*mx(0,a),0,0],goiT:[.72+.3*mx(0,-a),0,0],
vaiP:[-.8,0,.42],vaiT:[-.8,0,-.42],khuyuP:[-1.7+.16*a,0,0],khuyuT:[-1.7-.16*a,0,0],
tren:[.3+.34*a,0,.3*b],dau:[-.28+.5*a,0,.16*b],goc:{p:[0,-3.4+Math.abs(a)*1.2,0],r:[0,0,.34*b]}};}};
