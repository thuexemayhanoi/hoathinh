// trượt chân: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT031',ten:'trượt chân',dai:1.3,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.3)-u((t-.66)/.34),fl=S(u(t/.66)*P*2)*q;
return{hongP:[-1.22*q,0,-.12],hongT:[.34*q,0,.1],goiP:[.08+.5*(1-q),0,0],goiT:[.1+.85*q,0,0],
vaiP:[-2.3*q,0,-.85*q],vaiT:[-1.7*q,0,.95*q],khuyuP:[-.25-.45*Math.abs(fl),0,0],khuyuT:[-.25-.35*Math.abs(fl),0,0],
tren:[-.42*q,.14*q,.16*q],dau:[-.3*q,0,.14*q],goc:{p:[0,-6.2*q,0],r:[-.12*q,0,.1*q]}};}};
