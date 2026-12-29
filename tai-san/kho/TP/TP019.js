// đồ bệnh nhân kẻ sọc — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đồ bệnh nhân dài tay kẻ sọc ngang xanh nhạt trắng, cổ tròn kín đáo, quần dài cùng bộ.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP019',ten:'đồ bệnh nhân kẻ sọc',
 do:{ten:'đồ bệnh nhân kẻ sọc',ao:(x,y,z)=>y%4<2?'#cfe3ee':'#f2f7fa',vien:'#7fb3c8',duoi:'quan',rong:3.2,quan:(x,y)=>y%4<2?'#c3d9e8':'#e8f2f8',giay:'#a6efe4',khan:'quang'}};
