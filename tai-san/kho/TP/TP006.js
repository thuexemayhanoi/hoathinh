// áo khoác bay xanh: kin dao, khan song xanh ngoc quang co.
export default {ma:'TP006',ten:'áo khoác bay xanh',
 do:{ten:'áo khoác bay xanh',ao:(x,y,z)=>y<27?'#1e4a7a':(Math.abs(x)<2&&z>0?'#f2621b':(y>38?'#2e6fb7':'#2a5e96')),vien:'#f2621b',duoi:'quan',rong:2.9,
     quan:(x,y)=>(x+90)%5===0?'#26303c':'#33404f',giay:'#f4ead2',khan:'quang',toc:'dai'}};
