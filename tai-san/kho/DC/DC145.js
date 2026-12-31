// con sóng: con song xanh bot trang tren dinh
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC145',ten:'con sóng',
 dung(){const G=nh(null);
  const song1=new K();
  for(let i=-20;i<=20;i++){const hh=Math.round(13+9*Math.sin((i+20)/40*Math.PI));song1.hop(i,i,0,hh,5,7,(Math.sin(i*.8)>0.6)?'#7fd4f2':'#2e9fd8');song1.hop(i,i,hh,hh,-7,7,'#3ab0e0');song1.hop(i,i,0,hh,-7,-5,'#1e7ab8');}
  for(let i=-18;i<=18;i+=2){const hh=Math.round(13+9*Math.sin((i+20)/40*Math.PI));song1.cot(hh+1,hh+2,1.8,4,'#ffffff',2.6,i,0);}
  song1.hop(-21,21,0,2,9,9,'#1e7ab8');
  song1.hop(-21,21,0,2,-9,-9,'#1e7ab8');
  song1.hop(-21,-21,0,2,-8,8,'#1e7ab8');
  song1.hop(21,21,0,2,-8,8,'#1e7ab8');
  song1.hop(-20,20,2,2,-8,8,'#1e7ab8');
  G.add(song1.ra({s:2}));
  return G;}};
