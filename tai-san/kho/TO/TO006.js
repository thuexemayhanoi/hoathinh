// Kiểu tóc đuôi ngựa thấp: vẽ thêm vào lưới tóc T, gốc ở cằm.
export default {ma:'TO006',ten:'đuôi ngựa thấp',
 toc:{dai:true,dung(T,mau){
  for(let i=0;i<=9;i++){const y=10-i*3.4;
   T.cot(Math.round(y),Math.round(y+3),3.4-i*.16,3-i*.14,mau,3,Math.round(Math.sin(i*.7)*1.6),-8-Math.round(i*.7));}
  T.cot(10,13,3.8,3.4,'#f2621b',3,0,-8);
  for(const s of[-1,1])for(let i=0;i<5;i++)
   T.cot(4-i*2,7-i*2,1.7,1.9,mau,3,s*7,2-i);}}};
