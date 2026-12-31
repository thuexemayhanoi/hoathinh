// áo chống nắng quần jean — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo chống nắng cam có mũ trùm sau cổ, khóa kéo giữa, dải nắng vàng ngang ngực; quần jean xanh đậm.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP010',ten:'áo chống nắng quần jean',
 do:{ten:'áo chống nắng quần jean',ao:(x,y,z)=>y>41?'#f2a03d':z>2&&x===0?'#333a44':y>34&&y<37?'#ffd23e':Math.abs(x)>5?'#f7b955':'#f9c86e',vien:'#f2a03d',duoi:'quan',rong:3.1,quan:(x,y)=>y>0?'#2f4d7a':(x+90)%6===0?'#3d6296':'#35567f',giay:'#f4f1ea',khan:'quang'}};
