// vẫy tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT010',ten:'vẫy tay',dai:1.6,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*3);
return{hongP:[-.04,0,-.05],hongT:[-.04,0,.05],goiP:[.07,0,0],goiT:[.07,0,0],
vaiP:[-2.72,0,-.34],vaiT:[.06,0,.15],khuyuP:[-.42+a*.34,0,0],khuyuT:[-.3,0,0],
tren:[.02,0,-.06],dau:[-.05,.14,.09],goc:{p:[0,.4+Math.abs(S(t*P*1.5))*.5,0],r:[0,0,.02]}};}};
