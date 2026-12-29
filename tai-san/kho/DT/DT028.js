// xách đồ nặng: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT028',ten:'xách đồ nặng',dai:1.9,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P+3.1416);
return{hongP:[-.42-a*.36,0,-.1],hongT:[-.42-b*.36,0,.1],goiP:[.62+mx(0,a)*.42,0,0],goiT:[.62+mx(0,b)*.42,0,0],
vaiP:[.08,0,-.3],vaiT:[-.2+b*.3,0,.62],khuyuP:[-.1,0,0],khuyuT:[-.55,0,0],
tren:[.16,0,.24],dau:[.1,0,-.16],goc:{p:[0,-3.2+Math.abs(a)*.8,0],r:[0,0,.07]}};}};
