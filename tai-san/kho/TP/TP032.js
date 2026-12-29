// áo choàng học phép xanh than — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo choàng học phép xanh than viền kim tuyến dọc vạt, sao vàng thêu, mặc kín đáo phủ dài.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP032',ten:'áo choàng học phép xanh than',
 do:{ten:'áo choàng học phép xanh than',ao:(x,y,z)=>y>40?'#e8b13a':z>2&&x===0?'#e8b13a':((x+90)%9===4&&y%9===4)?'#ffe98a':'#26355e',vien:'#e8b13a',duoi:'xoe',rong:3.6,quan:(x,y)=>((x+90)%8===3&&y%8===-4)?'#ffe98a':'#2c3d6e',giay:'#1d2947',khan:'quang'}};
