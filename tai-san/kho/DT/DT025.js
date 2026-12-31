// nghe điện thoại: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT025',ten:'nghe điện thoại',dai:2.6,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P);
return{hongP:[-a*.3,0,-.05],hongT:[a*.3,0,.05],goiP:[.12+mx(0,a)*.4,0,0],goiT:[.12+mx(0,-a)*.4,0,0],
vaiP:[-.42,0,-.92],vaiT:[-.1,0,.72],khuyuP:[-2.38,0,0],khuyuT:[-1.85,0,0],
tren:[.05,a*.07,.1],dau:[.08,.18,.2],goc:{p:[0,.4+Math.abs(a)*.5,0],r:[0,0,.02*a]}};}};
