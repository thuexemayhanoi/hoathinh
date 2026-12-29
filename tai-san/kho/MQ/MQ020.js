import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ020',ten:'chuyển bằng vệt lia',dai:0.7,che(t){const k=new K(),p=1-Math.abs(t*2-1);for(let x=-16;x<=16;x++)for(let y=-9;y<=9;y++){const d=(x+y*1.7+32)/64;
  if(Math.abs(d-.5)<=p*.52)k.set(x,y,0,(x-y+90)%6===0?'#ffffff':(x+90)%3===0?'#f2621b':'#f3b83a');}if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
