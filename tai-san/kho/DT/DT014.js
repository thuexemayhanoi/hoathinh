// nhún vai: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT014',ten:'nhún vai',dai:1.6,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=.5-.5*C(t*P*2);
return{hongP:[-.04,0,-.06],hongT:[-.04,0,.06],goiP:[.08,0,0],goiT:[.08,0,0],
vaiP:[-.15,0,-.2-.62*q],vaiT:[-.15,0,.2+.62*q],khuyuP:[-.5-1.05*q,0,0],khuyuT:[-.5-1.05*q,0,0],
tren:[.03,0,0],dau:[.08,0,.14*q],goc:{p:[0,.5*q,0],r:[0,0,0]}};}};
