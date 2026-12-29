// áo khoác xám: kin dao, khan song xanh ngoc quang co.
export default {ma:'TP031',ten:'áo khoác xám',
 do:{ten:'áo khoác xám',ao:(x,y,z)=>y<26?'#6e7a86':(Math.abs(x)<2&&z>0?'#4a5866':'#8d99a5'),vien:'#4a5866',duoi:'quan',rong:3.0,
     quan:(x,y)=>(x+90)%5===0?'#26303c':'#33404f',giay:'#f4ead2',khan:'quang',toc:'dai'}};
