// đầm hoa nhí dài tay — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đầm hoa nhí dài tay nền kem, hoa hồng nhỏ rải đều, cổ tròn kín đáo, váy dài xòe nhẹ.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP030',ten:'đầm hoa nhí dài tay',
 do:{ten:'đầm hoa nhí dài tay',ao:(x,y,z)=>((x+90)%8===3&&y%8===3)||((x+90)%8===7&&y%8===7)?'#e87a9a':((x+90)%8===5&&y%8===5)?'#f2b13a':'#f7eef0',vien:'#e87a9a',duoi:'xoe',rong:3.3,quan:(x,y)=>((x+90)%7===2&&y%7===-3)?'#e87a9a':'#f3e2e6',giay:'#c95a7a',khan:'quang'}};
