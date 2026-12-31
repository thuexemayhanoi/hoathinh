// bò dậy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT034',ten:'bò dậy',dai:2.2,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=u(t/.45),b=u((t-.45)/.55);
return{hongP:[-.2-.95*a*(1-b),0,-.08],hongT:[-.14-.8*a*(1-b),0,.08],
goiP:[.3+1.35*a*(1-b)+.08,0,0],goiT:[.36+1.2*a*(1-b)+.08,0,0],
vaiP:[-2.7+1.5*a+.9*b,0,-.4+.25*b],vaiT:[-2.7+1.5*a+.9*b,0,.4-.25*b],
khuyuP:[-.2-.8*a*(1-b),0,0],khuyuT:[-.2-.8*a*(1-b),0,0],
tren:[.22+.3*a*(1-b),0,0],dau:[-.3+.42*a-.12*b,0,0],
goc:{p:[0,-9.5*a*(1-b),0],r:[1.28*(1-a),0,0]}};}};
