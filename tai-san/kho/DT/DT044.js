// bị đẩy lùi: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT044',ten:'bị đẩy lùi',dai:1.5,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const q=u(t/.22)*(1-u((t-.55)/.45)),st=S(u(t/.85)*P*3)*q;
return{hongP:[-.5*q+st*.34,0,-.1],hongT:[.42*q-st*.34,0,.1],
goiP:[.12+.6*q+mx(0,st)*.4,0,0],goiT:[.12+.42*q+mx(0,-st)*.4,0,0],
vaiP:[-1.9*q+st*.5,0,-.8*q],vaiT:[-1.9*q-st*.5,0,.8*q],khuyuP:[-.7*q,0,0],khuyuT:[-.7*q,0,0],
tren:[-.34*q,.12*st,.1*q],dau:[-.26*q,0,.12*q],goc:{p:[0,-2.8*q+Math.abs(st)*1.1,0],r:[-.1*q,0,.06*q]}};}};
