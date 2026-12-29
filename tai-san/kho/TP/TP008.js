// vest xám chân váy dài — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). vest xám kẻ dọc mảnh, ve áo mở chữ V thấy sơ mi trắng bên trong, chân váy dài qua gối.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP008',ten:'vest xám chân váy dài',
 do:{ten:'vest xám chân váy dài',ao:(x,y,z)=>z>2&&Math.abs(x)<(y-30)*.45&&y>31?'#f4f1ea':z>2&&Math.abs(x)<1&&y<34?'#2e3138':(x+90)%4===0?'#7c8089':'#8d9199',vien:'#f4f1ea',duoi:'xoe',rong:3.0,quan:(x,y)=>(x+90)%5===0?'#6d7078':'#7e828b',giay:'#2e3138',khan:'quang'}};
