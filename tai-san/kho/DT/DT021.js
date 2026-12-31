// vỗ tay: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT021',ten:'vỗ tay',dai:1.3,lap:true,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const a=S(t*P*3);
return{hongP:[-.05,0,-.07],hongT:[-.05,0,.07],goiP:[.09+.05*Math.abs(a),0,0],goiT:[.09+.05*Math.abs(a),0,0],
vaiP:[-1.22,0,.3+a*.24],vaiT:[-1.22,0,-.3-a*.24],khuyuP:[-.72,0,0],khuyuT:[-.72,0,0],
tren:[.05,0,.04*a],dau:[-.04,0,.05*a],goc:{p:[0,.5+Math.abs(a)*.6,0],r:[0,0,0]}};}};
