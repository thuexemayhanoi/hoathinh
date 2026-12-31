// đầm phép thứ Hai — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đầm phép thứ Hai tím mận in ô lịch trắng trước ngực, đai vàng, váy dài sao nhỏ.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP041',ten:'đầm phép thứ Hai',
 do:{ten:'đầm phép thứ Hai',ao:(x,y,z)=>z>2&&x>-4&&x<4&&y>31&&y<39&&(x%2===0||y%2===0)?'#f4eef8':y>28&&y<31?'#e8b13a':'#6e4a8a',vien:'#e8b13a',duoi:'xoe',rong:3.3,quan:(x,y)=>((x+90)%9===4&&y%9===-4)?'#ffe98a':'#7d589a',giay:'#4a3260',khan:'quang'}};
