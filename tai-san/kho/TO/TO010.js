// Kiểu tóc búi cài bút: vẽ thêm vào lưới tóc T, gốc ở cằm.
export default {ma:'TO010',ten:'búi cài bút',
 toc:{dai:true,dung(T,mau){
  T.cot(13,19,y=>5.2-(y-13)*.42,y=>4.9-(y-13)*.4,mau,2.8,0,-3);
  T.hop(-11,11,16,17,-4,-3,'#b3202a');
  T.hop(11,14,16,18,-4,-3,'#ffd23e');
  T.hop(-14,-11,16,17,-4,-3,'#333a45');
  for(const s of[-1,1])for(let i=0;i<6;i++)
   T.cot(2-i*2,5-i*2,1.6,1.8,mau,3,s*7,1-i);}}};
