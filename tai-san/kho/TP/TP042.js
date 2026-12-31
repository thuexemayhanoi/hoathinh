// tạp dề thợ da — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). tạp dề thợ da nâu phủ trước áo xám xanh dài tay, túi bụng đựng dụng cụ, dây quàng cổ.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP042',ten:'tạp dề thợ da',
 do:{ten:'tạp dề thợ da',ao:(x,y,z)=>z>2&&Math.abs(x)<4&&y<40?'#a67c52':z>2&&Math.abs(x)<3&&y>27&&y<31?'#8a6540':y>40?'#5a6e7a':'#6d8291',vien:'#a67c52',duoi:'quan',rong:3.2,quan:(x,y)=>(x+90)%5===0?'#4a3a2a':'#5a4836',giay:'#33261a',khan:'quang'}};
