// gõ máy tính: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT024',ten:'gõ máy tính',dai:1.8,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*8),b=S(t*P*8+3.1416);
return{hongP:[-1.48,0,-.1],hongT:[-1.48,0,.1],goiP:[1.5,0,0],goiT:[1.5,0,0],
vaiP:[-.78+.05*a,0,-.22],vaiT:[-.78+.05*b,0,.22],khuyuP:[-1.32+.07*b,0,0],khuyuT:[-1.32+.07*a,0,0],
tren:[.16,0,0],dau:[.3,S(t*P)*.1,0],goc:{p:[0,-11,0],r:[0,0,0]}};}};
