export default {ma:'TO012',ten:'búi khăn',
 toc:{dai:true,dung(T,mau){
  T.cot(13,19,y=>5.6-Math.abs(y-16)*.9,y=>5.2-Math.abs(y-16)*.85,mau,3,0,-3);
  T.cot(12,14,6.4,5.8,(x,y,z)=>(x+z+90)%3===0?'#a6efe4':'#159a97',3,0,-3);
  T.hop(-1,1,18,20,-8,-7,'#159a97');T.set(0,21,-7,'#a6efe4');
  for(let i=0;i<9;i++){T.set(6,12-i,-2,'#159a97');T.set(7,11-i,-2,i%2?'#a6efe4':'#159a97');}
  for(const s of[-1,1])for(let i=0;i<6;i++)T.set(s*(6+Math.round(Math.sin(i)*.8)),10-i,2,mau(s*6,10-i,2));
 }}};
