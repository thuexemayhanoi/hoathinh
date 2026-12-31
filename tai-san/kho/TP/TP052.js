// áo bà ba xanh nhạt — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo bà ba xanh nhạt cổ tròn hàng khuy bấm, túi dưới phải, quần đen ống rộng truyền thống.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP052',ten:'áo bà ba xanh nhạt',
 do:{ten:'áo bà ba xanh nhạt',ao:(x,y,z)=>z>2&&x===0&&y%3===0?'#ffffff':z>2&&x>2&&x<5&&y>27&&y<30?'#a8cbe8':'#bcd9ee',vien:'#ffffff',duoi:'quan',rong:3.1,quan:(x,y)=>(x+90)%4===0?'#2c2c34':'#36363f',giay:'#5a4632',khan:'quang'}};
