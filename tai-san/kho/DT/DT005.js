// rón rén: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT005',ten:'rón rén',dai:1.7,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P),b=S(t*P+3.1416);
return{hongP:[-.72-a*.34,0,-.09],hongT:[-.72-b*.34,0,.09],goiP:[1.02+mx(0,a)*.4,0,0],goiT:[1.02+mx(0,b)*.4,0,0],
vaiP:[-.95+a*.28,0,-.42],vaiT:[-.95+b*.28,0,.42],khuyuP:[-1.35,0,0],khuyuT:[-1.35,0,0],
tren:[.34,a*.16,0],dau:[-.12,-a*.3,0],goc:{p:[0,-5.4+Math.abs(S(t*P))*.9,0],r:[0,0,S(t*P)*.05]}};}};
