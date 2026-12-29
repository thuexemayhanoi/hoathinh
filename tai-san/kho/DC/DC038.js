// khăn lạnh: khan lanh gap ba lop, hoi lanh tren mat
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC038',ten:'khăn lạnh',cam:[0,10,0],
 dung(){const G=nh(null);
  const khan1=new K();
  khan1.hop(-18,18,0,4,12,12,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#bfe8fa'.trim():'#8fd4f2'.trim());
  khan1.hop(-18,18,0,4,-12,-12,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#bfe8fa'.trim():'#8fd4f2'.trim());
  khan1.hop(-18,-18,0,4,-11,11,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#bfe8fa'.trim():'#8fd4f2'.trim());
  khan1.hop(18,18,0,4,-11,11,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#bfe8fa'.trim():'#8fd4f2'.trim());
  khan1.hop(-17,17,4,4,-11,11,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#bfe8fa'.trim():'#8fd4f2'.trim());
  khan1.hop(-16,16,5,9,11,11,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#ffffff'.trim():'#dff0fa'.trim());
  khan1.hop(-16,16,5,9,-11,-11,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#ffffff'.trim():'#dff0fa'.trim());
  khan1.hop(-16,-16,5,9,-10,10,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#ffffff'.trim():'#dff0fa'.trim());
  khan1.hop(16,16,5,9,-10,10,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#ffffff'.trim():'#dff0fa'.trim());
  khan1.hop(-15,15,9,9,-10,10,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#ffffff'.trim():'#dff0fa'.trim());
  khan1.hop(-14,14,10,14,10,10,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#a6efe4'.trim():'#7fd8c8'.trim());
  khan1.hop(-14,14,10,14,-10,-10,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#a6efe4'.trim():'#7fd8c8'.trim());
  khan1.hop(-14,-14,10,14,-9,9,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#a6efe4'.trim():'#7fd8c8'.trim());
  khan1.hop(14,14,10,14,-9,9,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#a6efe4'.trim():'#7fd8c8'.trim());
  khan1.hop(-13,13,14,14,-9,9,(i,j,k)=>(Math.floor((i+90)/6)%2)?'#a6efe4'.trim():'#7fd8c8'.trim());
  for(let i=0;i<7;i++){const cx=-15+i*5;khan1.cot(15,19+i%3,2.2,2.2,'#ffffff',2.6,cx,-6+(i%3)*6);}
  khan1.hop(-19,19,0,2,13,13,'#7fc4e8');
  khan1.hop(-19,19,0,2,-13,-13,'#7fc4e8');
  khan1.hop(-19,-19,0,2,-12,12,'#7fc4e8');
  khan1.hop(19,19,0,2,-12,12,'#7fc4e8');
  khan1.hop(-18,18,2,2,-12,12,'#7fc4e8');
  G.add(khan1.ra());
  return G;}};
