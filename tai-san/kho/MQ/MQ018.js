import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ018',ten:'chuyển bằng khăn sông',dai:0.8,che(t){const k=new K(),p=1-Math.abs(t*2-1);for(let x=-16;x<=16;x++)for(let y=-9;y<=9;y++){const song=Math.sin(x*.55)*2.2;
  if(Math.abs(y-song)<=p*13)k.set(x,y,0,Math.round(y-song)%3===0?'#a6efe4':'#159a97');}
 for(let i=0;i<20;i++)k.set(-15+i*1.6,Math.sin(i)*5*p,1,'#ffffff');if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
