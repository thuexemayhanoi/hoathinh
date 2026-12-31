// áo len xanh rêu váy dài — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). áo len xanh rêu cổ lọ đan mũi chữ V, chân váy dài nâu đất xếp ly.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP029',ten:'áo len xanh rêu váy dài',
 do:{ten:'áo len xanh rêu váy dài',ao:(x,y,z)=>y>40?'#5a6e46':(y+(x+90)%4)%6<2?'#6d8454':'#7d9664',vien:'#e8dcc0',duoi:'xoe',rong:3.2,quan:(x,y)=>(x+90)%5===0?'#8a5a3a':'#9a6a46',giay:'#4a3220',khan:'quang'}};
