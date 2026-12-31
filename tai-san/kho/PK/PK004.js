// trâm cài — phụ kiện Thu Hà 24 tuổi. trâm cài xiên qua búi tóc, đầu trâm hoa hồng sáu cánh nhụy vàng, chuỗi hạt xanh rủ.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK004',ten:'trâm cài',gan:'dau',
 dung(){const k=new K();for(let i=-11;i<=11;i++)k.set(i,15+Math.round(i*.28),0,i%4===0?'#e8b13a':'#8a5a2a');for(let a=0;a<6;a++){const t=a/6*6.283;k.cot(17,18,1.5,1.5,a%2?'#f2a9c0':'#e87a9a',3,Math.round(11+Math.cos(t)*2.4),Math.round(Math.sin(t)*2.4));}k.cot(18,19,1.3,1.3,'#ffe98a',3,11,0);for(let i=0;i<5;i++)k.set(11,16-i,2,i%2?'#a6efe4':'#159a97');return nh(null,k.ra());}};
