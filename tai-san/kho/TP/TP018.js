// áo dạ nâu dài — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo dạ nâu dài cổ lông nhạt, đai eo da đậm, hai hàng khuy gỗ; quần nhung nâu sẫm.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP018',ten:'áo dạ nâu dài',
 do:{ten:'áo dạ nâu dài',ao:(x,y,z)=>y>40?'#a67c52':y>26&&y<29?'#4a3220':z>2&&Math.abs(x)===2&&y%4===0?'#d9b98a':(x+90)%3===0?'#7d5a38':'#8a6540',vien:'#a67c52',duoi:'quan',rong:3.5,quan:(x,y)=>(x+90)%4===0?'#4f3a28':'#5d4630',giay:'#33241a',khan:'quang'}};
