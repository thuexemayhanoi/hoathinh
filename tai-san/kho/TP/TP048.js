// áo len sọc quần nhung — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo len sọc ngang bốn màu ấm, cổ tròn, quần nhung tăm nâu.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP048',ten:'áo len sọc quần nhung',
 do:{ten:'áo len sọc quần nhung',ao:(x,y,z)=>['#c95a4a','#e8a13a','#7d9664','#5a7a9a'][Math.floor((y-24)/3)%4],vien:'#e8dcc0',duoi:'quan',rong:3.2,quan:(x,y)=>(x+90)%3===0?'#5d4630':'#6e5540',giay:'#4a3220',khan:'quang'}};
