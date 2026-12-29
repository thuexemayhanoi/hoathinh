// tết vòng — kiểu tóc Thu Hà 24 tuổi, gốc ở cằm, mau là hàm màu tóc. tết vòng: bím tóc tết vòng quanh đầu như vương miện, đuôi bím sau gáy, kẹp lá thu cam giữ đuôi.
const r=n=>{const s=Math.sin(n*91.7+7)*43758.5;return s-Math.floor(s);};
export default {ma:'TO011',ten:'tết vòng',
 toc:{dai:true,dung(T,mau){for(let i=0;i<28;i++){const g=i/28*6.283,x=Math.round(Math.cos(g)*6.9),z=Math.round(Math.sin(g)*6.3),y=13+Math.round(Math.sin(g*2)*1.2);T.cot(y,y+2,2.1,2.1,mau,3,x,z);if(i%2===0)T.set(x,y+3,z,mau(0,y+3,0));}for(let i=0;i<10;i++){const g=Math.PI*(.75+i*.05);T.cot(10-Math.round(i*.7),12-Math.round(i*.7),1.9,1.9,mau,3,Math.round(Math.cos(g)*6.6),Math.round(Math.sin(g)*6));}for(let i=0;i<6;i++)T.set(0,15+i,-7,mau(0,15+i,-7));T.cot(20,21,1.4,1.4,'#f2621b',3,0,-7);}}};
