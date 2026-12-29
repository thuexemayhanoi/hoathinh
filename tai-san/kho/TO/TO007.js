// Kiểu tóc dài uốn sóng: vẽ thêm vào lưới tóc T, gốc ở cằm.
export default {ma:'TO007',ten:'dài uốn sóng',
 toc:{dai:true,dung(T,mau){for(const s of[-1,1])for(let i=0;i<=22;i++){const x=s*(7.2+Math.sin(i*.75)*1.3),y=8-i;T.cot(Math.round(y),Math.round(y),1.5,1.7,mau,3,Math.round(x),Math.round(1+Math.cos(i*.6)));}}}};
