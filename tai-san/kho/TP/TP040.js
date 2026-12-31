// hoodie xám — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). hoodie xám có mũ sau cổ, túi kangaroo trước bụng, dây rút trắng; quần jean xanh.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP040',ten:'hoodie xám',
 do:{ten:'hoodie xám',ao:(x,y,z)=>y>41?'#6d7078':z>2&&Math.abs(x)<4&&y>25&&y<30?'#7e828b':z>2&&Math.abs(x)===1&&y>36?'#f4f1ea':'#9a9ea6',vien:'#6d7078',duoi:'quan',rong:3.5,quan:(x,y)=>(x+90)%5===0?'#3d4a66':'#465473',giay:'#f4f1ea',khan:'quang'}};
