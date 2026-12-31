// đầm múa trắng dài — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đầm múa trắng dài tay, cổ cao kín đáo, đai hồng phấn, chân váy xòe dài chấm gót.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP025',ten:'đầm múa trắng dài',
 do:{ten:'đầm múa trắng dài',ao:(x,y,z)=>y>40?'#ffffff':y>28&&y<31?'#f2c9d4':(x*3+y+90)%12===0?'#f7e3ea':'#fdfaf6',vien:'#f2c9d4',duoi:'xoe',rong:3.4,quan:(x,y)=>(x+90)%4===0?'#f2dbe2':'#fdfaf6',giay:'#f2c9d4',khan:'quang'}};
