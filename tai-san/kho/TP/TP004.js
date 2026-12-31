// bộ ngủ dài chấm sao — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). bộ ngủ dài tay dài quần chấm sao vàng trên nền chàm nhạt, cổ tròn cao kín đáo.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP004',ten:'bộ ngủ dài chấm sao',
 do:{ten:'bộ ngủ dài chấm sao',ao:(x,y,z)=>((x+90)%10===5&&y%10===5)||((x+90)%10===0&&y%10===0)?'#ffe98a':y>41?'#5a6fc0':y<26?'#5a6fc0':'#7d90d8',vien:'#ffe98a',duoi:'quan',rong:3.2,quan:(x,y)=>((x+90)%9===4&&y%9===-4)?'#ffe98a':(x+90)%5===0?'#6d80c8':'#7d90d8',giay:'#a6efe4',khan:'quang'}};
