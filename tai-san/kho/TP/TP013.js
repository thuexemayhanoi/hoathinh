// sơ mi xanh nhạt váy bút chì — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). sơ mi xanh nhạt cổ đức hàng khuy trắng túi ngực, váy bút chì dài qua gối màu navy.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP013',ten:'sơ mi xanh nhạt váy bút chì',
 do:{ten:'sơ mi xanh nhạt váy bút chì',ao:(x,y,z)=>y>41?'#bcd9f2':z>2&&x===0&&y%3===0?'#ffffff':z>2&&x>2&&x<5&&y>36&&y<39?'#dceefb':(x+90)%7===0?'#a8cbe8':'#bcd9f2',vien:'#ffffff',duoi:'xoe',rong:2.8,quan:(x,y)=>y>-3?'#33415e':(x+90)%3===0?'#2c3850':'#374763',giay:'#2c3850',khan:'quang'}};
