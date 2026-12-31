// ngủ gật: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT048',ten:'ngủ gật',dai:3.0,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const droop=kf(t,[[0,.08],[.3,.62],[.42,.1],[.72,.68],[.84,.12],[1,.08]]);
return{hongP:[-1.48,0,-.1],hongT:[-1.48,0,.1],goiP:[1.5,0,0],goiT:[1.5,0,0],
vaiP:[-.4,0,-.16],vaiT:[-.4,0,.16],khuyuP:[-.6,0,0],khuyuT:[-.6,0,0],
tren:[.08+.2*droop,0,.05*S(t*P)],dau:[droop,0,.1*droop],goc:{p:[0,-11,0],r:[0,0,0]}};}};
