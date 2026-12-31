// áo khoác phi công — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo khoác phi công nâu da lộn cổ lông, khóa kéo giữa, miếng vá đỏ ngực trái, bo gấu.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP024',ten:'áo khoác phi công',
 do:{ten:'áo khoác phi công',ao:(x,y,z)=>y>40?'#6e4a2a':z>2&&x===0?'#2e2a26':z>2&&x>2&&x<5&&y>35&&y<38?'#c93a2a':y<27?'#5d3f24':'#7d5636',vien:'#c93a2a',duoi:'quan',rong:3.3,quan:(x,y)=>(x+90)%5===0?'#4a4238':'#5a5044',giay:'#33261a',khan:'quang'}};
