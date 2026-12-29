// ôm bụng đói: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT019',ten:'ôm bụng đói',dai:2.4,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*2);
return{hongP:[-.34,0,-.08],hongT:[-.3,0,.08],goiP:[.5,0,0],goiT:[.46,0,0],
vaiP:[-.72,0,.44],vaiT:[-.72,0,-.44],khuyuP:[-1.62+.08*a,0,0],khuyuT:[-1.62-.08*a,0,0],
tren:[.46+.05*a,0,0],dau:[.34,0,.06*a],goc:{p:[0,-2.6+.3*a,0],r:[0,0,.03*a]}};}};
