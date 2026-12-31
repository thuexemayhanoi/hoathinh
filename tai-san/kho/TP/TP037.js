// áo da bay nâu — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo da bay nâu khóa kéo chéo bạc, cổ bẻ lớn, bo gấu chun; quần vải nâu sẫm.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP037',ten:'áo da bay nâu',
 do:{ten:'áo da bay nâu',ao:(x,y,z)=>z>2&&x+y===64?'#d9d9d9':y>40?'#4f3520':y<27?'#5d3f24':'#75502e',vien:'#d9d9d9',duoi:'quan',rong:3.2,quan:(x,y)=>(x+90)%5===0?'#3d3428':'#4a4032',giay:'#2e2118',khan:'quang'}};
