// áo thun xám quần thể thao — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo thun xám rộng logo lá sông xanh nhỏ ngực trái, quần thể thao than sọc cam dọc ống.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP049',ten:'áo thun xám quần thể thao',
 do:{ten:'áo thun xám quần thể thao',ao:(x,y,z)=>z>2&&x>1&&x<4&&y>36&&y<39?'#159a97':y<26?'#8d9199':'#a8adb5',vien:'#159a97',duoi:'quan',rong:3.3,quan:(x,y)=>Math.abs(x)>3?'#f2621b':'#3d4450',giay:'#f4f1ea',khan:'quang'}};
