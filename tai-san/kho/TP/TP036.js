// vest đen luật sư tập sự — Thu Hà 24 tuổi, kín đáo, khăn sông xanh luôn có (khan:'quang'). vest đen luật sư tập sự, sơ mi trắng bên trong, khăn túi đỏ nhỏ, quần âu đen.
// Thân áo y 24–43, phần dưới y -23–2; ao/quan nhận (x,y,z)/(x,y) khối trả màu.
export default {ma:'TP036',ten:'vest đen luật sư tập sự',
 do:{ten:'vest đen luật sư tập sự',ao:(x,y,z)=>z>2&&Math.abs(x)<(y-29)*.42&&y>30?'#f4f1ea':z>2&&x>2&&x<5&&y===39?'#c93a2a':(x+90)%6===0?'#26262e':'#2f2f38',vien:'#f4f1ea',duoi:'quan',rong:2.9,quan:(x,y)=>(x+90)%4===0?'#26262e':'#30303a',giay:'#17171c',khan:'quang'}};
