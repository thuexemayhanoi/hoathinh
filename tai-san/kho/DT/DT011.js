// cúi chào: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT011',ten:'cúi chào',dai:1.8,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.38)-u((t-.62)/.38);
return{hongP:[-.12*q,0,-.05],hongT:[-.12*q,0,.05],goiP:[.08+.14*q,0,0],goiT:[.08+.14*q,0,0],
vaiP:[.22*q,0,-.13],vaiT:[.22*q,0,.13],khuyuP:[-.18,0,0],khuyuT:[-.18,0,0],
tren:[.78*q,0,0],dau:[.3*q,0,0],goc:{p:[0,-1.2*q,0],r:[0,0,0]}};}};
