// bay lên: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT040',ten:'bay lên',dai:1.6,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const cr=u(t/.26)*(1-u((t-.26)/.2)),up=u((t-.3)/.62);
return{hongP:[-.8*cr+.38*up,0,-.1],hongT:[-.8*cr+.3*up,0,.1],
goiP:[.12+1.3*cr+.5*up,0,0],goiT:[.12+1.3*cr+.62*up,0,0],
vaiP:[.55*cr-2.72*up,0,-.2-.5*up],vaiT:[.55*cr-2.72*up,0,.2+.5*up],
khuyuP:[-.3-.4*cr,0,0],khuyuT:[-.3-.4*cr,0,0],
tren:[.34*cr-.18*up,0,0],dau:[-.2*up+.14*cr,0,0],goc:{p:[0,-4.8*cr+36*up,0],r:[-.08*up,0,0]}};}};
