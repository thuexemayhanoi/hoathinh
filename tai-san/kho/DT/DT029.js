// đẩy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT029',ten:'đẩy',dai:1.8,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=.5-.5*C(t*P*2);
return{hongP:[-.58,0,-.09],hongT:[.42,0,.09],goiP:[.72,0,0],goiT:[.3,0,0],
vaiP:[-1.38-.14*q,0,-.3],vaiT:[-1.38-.14*q,0,.3],khuyuP:[-.52+.34*q,0,0],khuyuT:[-.52+.34*q,0,0],
tren:[.36+.07*q,0,0],dau:[.12,0,0],goc:{p:[0,-2.2+.5*q,0],r:[0,0,0]}};}};
