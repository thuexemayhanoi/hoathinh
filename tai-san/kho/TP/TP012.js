// vest xanh lá — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). vest xanh lá ve nhọn, cài một khuy, ghim lá thu cam ở ngực trái, quần âu xanh rêu đậm.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP012',ten:'vest xanh lá',
 do:{ten:'vest xanh lá',ao:(x,y,z)=>z>2&&Math.abs(x)<(y-30)*.4&&y>32?'#eef5e4':z>2&&x===-3&&y===38?'#f2621b':(x+y+90)%9===0?'#2f7a4d':'#37915c',vien:'#eef5e4',duoi:'quan',rong:3.0,quan:(x,y)=>(x+90)%4===0?'#274036':'#2f4d40',giay:'#4a3220',khan:'quang'}};
