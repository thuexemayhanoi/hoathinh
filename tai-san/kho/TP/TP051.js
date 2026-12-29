// đầm dạ hội dài tay — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). đầm dạ hội dài tay xanh cổ vịt, đai kim tuyến, hạt sáng rải thân và váy dài kín đáo.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP051',ten:'đầm dạ hội dài tay',
 do:{ten:'đầm dạ hội dài tay',ao:(x,y,z)=>y>28&&y<31?'#e8b13a':(x*5+y*2+90)%13===0?'#ffe9a8':'#1d5a5e',vien:'#e8b13a',duoi:'xoe',rong:3.3,quan:(x,y)=>(x*3-y+90)%11===0?'#ffe9a8':(x+90)%6===0?'#174a4e':'#1d5a5e',giay:'#e8b13a',khan:'quang'}};
