// chạy lướt: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT004',ten:'chạy lướt',dai:0.8,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P+3.1416);
return{hongP:[-a*1.12,0,-.04],hongT:[-b*1.12,0,.04],goiP:[.18+mx(0,S(t*P+2.3))*1.7,0,0],goiT:[.18+mx(0,S(t*P+5.44))*1.7,0,0],
vaiP:[.72+a*.22,0,-.3],vaiT:[.72+b*.22,0,.3],khuyuP:[-.3,0,0],khuyuT:[-.3,0,0],
tren:[.42,a*.07,.05],dau:[-.14,-a*.05,0],goc:{p:[0,2.6+Math.abs(S(t*P))*3.4,0],r:[.06,0,S(t*P)*.05]}};}};
