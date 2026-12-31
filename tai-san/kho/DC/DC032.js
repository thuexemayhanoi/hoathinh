// O banh mi dep vet de giay o giua, vun xung quanh: dao cu dung tren mat dat, day o y=0.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC032',ten:'bánh mì bị giẫm',cam:[0, 5, 0],
 dung(){const k=new K();k.cot(0,5,20,8,(x,y,z)=>(y<=1||y>=4||(x/20)**2+(z/8)**2>.62)?'#d8a878':undefined,2.4,0,0);k.cot(5,8,17,7,'#e8bc8c',2.4,0,0);k.hop(-8,8,8,10,-4,5,'#5a4a3a');k.hop(-6,-5,10,11,-4,5,'#3a2f24');k.hop(-3,-2,10,11,-4,5,'#3a2f24');k.hop(0,1,10,11,-4,5,'#3a2f24');k.hop(3,4,10,11,-4,5,'#3a2f24');k.hop(6,7,10,11,-4,5,'#3a2f24');k.cot(0,3,3,2.4,'#c98f63',2.6,-16,6);k.cot(0,3,3,2.4,'#c98f63',2.6,14,-7);k.cot(0,3,3,2.4,'#c98f63',2.6,18,5);k.hop(-12,12,3,5,7,8,'#7ab86b');return nh(null,k.ra());}};
