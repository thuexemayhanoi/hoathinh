// áo lụa hoàng gia vàng nhạt — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo lụa hoàng gia vàng nhạt: cổ viền kim tuyến, hoa văn gấm chìm, chân váy dài quét đất kín đáo.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP002',ten:'áo lụa hoàng gia vàng nhạt',
 do:{ten:'áo lụa hoàng gia vàng nhạt',ao:(x,y,z)=>y>40?'#c9972f':z>2&&Math.abs(x)<2&&y>33?'#fff3cf':(x*2+y+90)%11===0?'#d9a83e':(x-y+90)%13===0?'#f7e3a1':'#f2d98c',vien:'#c9972f',duoi:'xoe',rong:3.4,quan:(x,y)=>y>-4?'#c9972f':(x+90)%6===0?'#e8c96a':'#f0d488',giay:'#8a5a1e',khan:'quang'}};
