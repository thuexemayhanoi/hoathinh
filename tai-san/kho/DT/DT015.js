// khoanh tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT015',ten:'khoanh tay',dai:2.2,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P);
return{hongP:[-.05,0,-.09],hongT:[-.02,0,.09],goiP:[.09,0,0],goiT:[.06,0,0],
vaiP:[-.62,0,.52],vaiT:[-.58,0,-.52],khuyuP:[-2.05,0,0],khuyuT:[-1.92,0,0],
tren:[-.04,a*.05,0],dau:[-.03,-a*.14,0],goc:{p:[0,.3,0],r:[0,0,.015*a]}};}};
