// đứng dậy: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT009',ten:'đứng dậy',dai:1.5,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t),lean=S(q*3.1416);
return{hongP:[-1.48*(1-q),0,-.1*(1-q)],hongT:[-1.48*(1-q),0,.1*(1-q)],
goiP:[1.5*(1-q)+.08,0,0],goiT:[1.5*(1-q)+.08,0,0],
vaiP:[-.45-.75*lean,0,-.2],vaiT:[-.45-.75*lean,0,.2],khuyuP:[-.5,0,0],khuyuT:[-.5,0,0],
tren:[.42*lean,0,0],dau:[.1*lean,0,0],goc:{p:[0,-11*(1-q)+.6*lean,0],r:[0,0,0]}};}};
