// áo phông rộng quần vải — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo phông rộng kem in ô lưới lá thu cam giữa ngực, quần vải xanh cỏ nhạt ống rộng.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP023',ten:'áo phông rộng quần vải',
 do:{ten:'áo phông rộng quần vải',ao:(x,y,z)=>z>2&&Math.abs(x)<4&&y>31&&y<38&&((x+90)%3===0||y%3===0)?'#f2621b':y<26?'#d8cfc0':'#efe7d8',vien:'#f2621b',duoi:'quan',rong:3.7,quan:(x,y)=>(x+90)%6===0?'#8a9a7a':'#9aab8a',giay:'#c96a3a',khan:'quang'}};
