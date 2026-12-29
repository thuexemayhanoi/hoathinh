// múa võ: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT043',ten:'múa võ',dai:3.2,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P*2),c=S(t*P+3.1416);
return{hongP:[-.55-a*.5,0,-.3],hongT:[-.55-c*.5,0,.3],
goiP:[.75+mx(0,a)*.55,0,0],goiT:[.75+mx(0,c)*.55,0,0],
vaiP:[-1.05-a*.62,0,-.3+.34*b],vaiT:[-1.05-c*.62,0,.3-.34*b],
khuyuP:[-.85+.75*a,0,0],khuyuT:[-.85+.75*c,0,0],
tren:[.14,a*.34,.05*b],dau:[.02,-a*.24,0],goc:{p:[0,-3.6+Math.abs(b)*1.3,0],r:[0,a*.3,0]}};}};
