// đổi trang phục trong một vòng xoay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT050',ten:'đổi trang phục trong một vòng xoay',dai:1.5,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t),hop=S(q*3.1416),arm=S(Math.min(1,mx(0,q-.12)/.76)*3.1416);
return{hongP:[-.3*hop,0,-.2*hop],hongT:[-.3*hop,0,.2*hop],goiP:[.12+.55*hop,0,0],goiT:[.12+.55*hop,0,0],
vaiP:[-2.75*arm,0,-.25-1.05*hop],vaiT:[-2.75*arm,0,.25+1.05*hop],khuyuP:[-.3*arm,0,0],khuyuT:[-.3*arm,0,0],
tren:[.06*hop,0,.08*hop],dau:[-.14*arm,0,.1*hop],goc:{p:[0,6.5*hop,0],r:[0,q*6.2832,0]}};}};
