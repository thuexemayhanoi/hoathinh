import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC100',ten:'đồ chơi nhọn',cam:[0,11,0],
 dung(){const k=new K();for(const[dx,dy,dz]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])
 for(let i=1;i<9;i++)k.set(dx*i,11+dy*i,dz*i,i>6?'#f3b83a':'#c93a2a');
 for(const[dx,dy,dz]of[[9,11,0],[-9,11,0],[0,20,0],[0,2,0],[0,11,9],[0,11,-9]])k.cot(dy-2,dy+2,2.4,2.4,'#2f7fa8',3,dx,dz);
 k.cot(9,13,3.2,3.2,'#f2621b',3,0,0);return nh(null,k.ra());}};
