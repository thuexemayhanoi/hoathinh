// chỉ tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT017',ten:'chỉ tay',dai:1.7,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.3)-u((t-.7)/.3),jab=S(u((t-.3)/.4)*P*2)*.07*q;
return{hongP:[-.3*q,0,-.08],hongT:[.18*q,0,.08],goiP:[.1+.3*q,0,0],goiT:[.1+.12*q,0,0],
vaiP:[-1.58*q+jab,0,-.12*q],vaiT:[-.12*q,0,.78*q],khuyuP:[-.06,0,0],khuyuT:[-1.9*q,0,0],
tren:[.06*q,.24*q,0],dau:[0,.2*q,0],goc:{p:[0,-.8*q,0],r:[0,0,0]}};}};
