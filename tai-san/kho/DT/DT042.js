// xoay người: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT042',ten:'xoay người',dai:1.4,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t),hop=S(q*3.1416);
return{hongP:[-.22*hop,0,-.14],hongT:[-.22*hop,0,.14],goiP:[.12+.42*hop,0,0],goiT:[.12+.42*hop,0,0],
vaiP:[-.35*hop,0,-.95*hop-.12],vaiT:[-.35*hop,0,.95*hop+.12],khuyuP:[-.4*hop,0,0],khuyuT:[-.4*hop,0,0],
tren:[.05*hop,0,.06*hop],dau:[0,0,.08*hop],goc:{p:[0,4.5*hop,0],r:[0,q*6.2832,0]}};}};
