// hạ xuống: góc radian, gối luôn dương, khuỷu âm là gập.
const S=Math.sin,C=Math.cos,P=Math.PI*2,mx=Math.max;
const u=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const kf=(t,pts)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const[a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*u((t-a)/(b-a));}}return pts[pts.length-1][1];};
export default {ma:'DT041',ten:'hạ xuống',dai:1.7,lap:false,
 tu(t){t=Math.min(1,Math.max(0,t));const e=S(t*Math.PI);
const dn=u(t/.62),ld=u((t-.62)/.24),rc=u((t-.86)/.14);
return{hongP:[.38*(1-dn)-.85*ld*(1-rc),0,-.12],hongT:[.3*(1-dn)-.85*ld*(1-rc),0,.12],
goiP:[.55*(1-dn)+.12+1.35*ld*(1-rc),0,0],goiT:[.62*(1-dn)+.12+1.35*ld*(1-rc),0,0],
vaiP:[-2.4*(1-dn)-.5*ld+ .5*rc,0,-.72*(1-dn)-.2],vaiT:[-2.4*(1-dn)-.5*ld+.5*rc,0,.72*(1-dn)+.2],
khuyuP:[-.35,0,0],khuyuT:[-.35,0,0],tren:[-.14*(1-dn)+.36*ld*(1-rc),0,0],dau:[-.12*(1-dn)+.16*ld,0,0],
goc:{p:[0,36*(1-dn)-5*ld*(1-rc),0],r:[-.06*(1-dn),0,0]}};}};
