// đồng phục kẻ ác đen tím — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đồng phục kẻ ác đen tím cổ cao, huy hiệu thoi tím giữa ngực, gấu quần viền tím (trang phục kín đáo).
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP017',ten:'đồng phục kẻ ác đen tím',
 do:{ten:'đồng phục kẻ ác đen tím',ao:(x,y,z)=>y>40?'#4a2a6e':z>2&&Math.abs(x)+Math.abs(y-35)<3?'#9b59d0':(x-y+90)%8===0?'#3a2a52':'#241f31',vien:'#9b59d0',duoi:'quan',rong:3.0,quan:(x,y)=>y<-18?'#4a2a6e':(x+90)%6===0?'#332a44':'#282233',giay:'#17131f',khan:'quang'}};
