// gi-lê phản quang — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). gi-lê phản quang vàng chanh hai dải bạc ngang và dọc trên áo dài tay bên trong, quần vải xám xanh.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP028',ten:'gi-lê phản quang',
 do:{ten:'gi-lê phản quang',ao:(x,y,z)=>y>33&&y<36||y>27&&y<30?'#e8ecee':z>2&&Math.abs(x)===3?'#e8ecee':'#c8e021',vien:'#e8ecee',duoi:'quan',rong:3.4,quan:(x,y)=>(x+90)%5===0?'#3a4a5a':'#46586a',giay:'#2e2a26',khan:'quang'}};
