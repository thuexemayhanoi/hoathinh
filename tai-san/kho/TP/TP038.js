// áo pha chế xanh lá: kin dao, khan song xanh ngoc quang co.
export default {ma:'TP038',ten:'áo pha chế xanh lá',
 do:{ten:'áo pha chế xanh lá',ao:(x,y,z)=>Math.abs(x)<6&&z>0&&y<38?'#2e5e3a':(y<26?'#2e7a3a':'#3f9e4d'),vien:'#f2c67a',duoi:'quan',rong:2.9,
     quan:(x,y)=>(x+90)%6===0?'#26303c':'#33404f',giay:'#26303c',khan:'quang',toc:'dai'}};
