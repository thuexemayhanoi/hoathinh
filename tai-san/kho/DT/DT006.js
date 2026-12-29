// nhảy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT006',ten:'nhảy',dai:1.05,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const up=e*e,cr=mx(0,S(t*P*2))*(1-e);
return{hongP:[-.25-.85*cr+.3*up,0,-.08],hongT:[-.25-.85*cr+.3*up,0,.08],
goiP:[.35+1.25*cr+.25*up,0,0],goiT:[.35+1.25*cr+.25*up,0,0],
vaiP:[.5-3.1*up,0,-.18-.35*up],vaiT:[.5-3.1*up,0,.18+.35*up],khuyuP:[-.25-.5*cr,0,0],khuyuT:[-.25-.5*cr,0,0],
tren:[.3*cr-.16*up,0,0],dau:[-.18*up+.12*cr,0,0],goc:{p:[0,-4.6*cr+15*up,0],r:[0,0,0]}};}};
