// khóc nấc: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT046',ten:'khóc nấc',dai:2.6,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const sob=S(t*P*2),sh=S(t*P*7)*.028;
return{hongP:[-.3,0,-.08],hongT:[-.3,0,.08],goiP:[.45,0,0],goiT:[.45,0,0],
vaiP:[-1.05,0,-.28+sh],vaiT:[-1.05,0,.28-sh],khuyuP:[-2.05,0,0],khuyuT:[-2.05,0,0],
tren:[.4+.06*sob,0,.04*sob],dau:[.46+.1*sob,0,.07*sob],goc:{p:[0,-2.2+.35*sob,0],r:[0,0,.02*sob]}};}};
