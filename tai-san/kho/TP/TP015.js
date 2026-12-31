// áo gió vàng — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo gió vàng nắng khóa kéo chéo, dải trắng ngang thân, cổ cao chắn gió; quần vải xám than.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP015',ten:'áo gió vàng',
 do:{ten:'áo gió vàng',ao:(x,y,z)=>y>40?'#e8a812':z>2&&x+y===62?'#3a3f47':y>31&&y<34?'#f7f3e8':'#f5c51e',vien:'#3a3f47',duoi:'quan',rong:3.3,quan:(x,y)=>(x+90)%5===0?'#3d4450':'#4a5260',giay:'#f2621b',khan:'quang'}};
