// chạy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT003',ten:'chạy',dai:0.62,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P+3.1416);
return{hongP:[-a*.95,0,-.05],hongT:[-b*.95,0,.05],goiP:[.25+mx(0,S(t*P+2.1))*1.55,0,0],goiT:[.25+mx(0,S(t*P+5.24))*1.55,0,0],
vaiP:[-.25+a*.85,0,-.16],vaiT:[-.25+b*.85,0,.16],khuyuP:[-1.15-.3*b,0,0],khuyuT:[-1.15-.3*a,0,0],
tren:[.2,a*.13,0],dau:[-.06,-a*.08,0],goc:{p:[0,1.4+Math.abs(S(t*P))*2.1,0],r:[0,0,S(t*P)*.045]}};}};
