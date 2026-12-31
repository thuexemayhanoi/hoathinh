// vest trên quần ngủ dưới — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). trên vest navy họp online chỉn chu, dưới quần ngủ chàm chấm sao vàng — hài hước kín đáo.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP054',ten:'vest trên quần ngủ dưới',
 do:{ten:'vest trên quần ngủ dưới',ao:(x,y,z)=>z>2&&Math.abs(x)<(y-30)*.42&&y>31?'#f4f1ea':z>2&&x>2&&x<5&&y===39?'#159a97':(x+90)%5===0?'#33415e':'#3d4d6e',vien:'#f4f1ea',duoi:'quan',rong:3.0,quan:(x,y)=>((x+90)%9===4&&y%9===-4)?'#ffe98a':y%4<2?'#7d90d8':'#8fa3e0',giay:'#a6efe4',khan:'quang'}};
