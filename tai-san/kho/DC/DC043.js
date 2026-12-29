// Ghe nhua do tua nan ngang: dao cu dung tren mat dat, day o y=0.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC043',ten:'ghế nhựa đỏ',
 dung(){const k=new K();k.hop(-10,-8,0,17,-8,-6,'#b3202a');k.hop(-10,-8,0,17,6,8,'#b3202a');k.hop(8,10,0,17,-8,-6,'#b3202a');k.hop(8,10,0,17,6,8,'#b3202a');k.hop(-11,11,17,19,-9,9,'#d8342a');k.hop(-11,-9,17,36,-9,-7,'#d8342a');k.hop(9,11,17,36,-9,-7,'#d8342a');k.hop(-11,11,23,25,-9,-7,'#d8342a');k.hop(-11,11,29,31,-9,-7,'#d8342a');k.hop(-11,11,35,37,-9,-7,'#d8342a');k.hop(-8,8,24,26,-6,-5,'#f4a6a0');k.hop(-8,8,30,32,-6,-5,'#f4a6a0');k.hop(-8,8,18,19,-6,7,'#e85a4a');return nh(null,k.ra());}};
