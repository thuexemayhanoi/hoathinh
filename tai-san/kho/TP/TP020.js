// võ phục xanh ngọc — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). võ phục xanh ngọc vạt chéo viền trắng, đai vàng ngang eo, ống quần bo viền vàng.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP020',ten:'võ phục xanh ngọc',
 do:{ten:'võ phục xanh ngọc',ao:(x,y,z)=>z>2&&Math.abs(x-(43-y)*.55)<1?'#e8f6f2':y>27&&y<30?'#e8b13a':(x+y+90)%10===0?'#1d8a76':'#23a58c',vien:'#e8f6f2',duoi:'quan',rong:3.1,quan:(x,y)=>y<-19?'#e8b13a':'#1f9680',giay:'#f4f1ea',khan:'quang'}};
