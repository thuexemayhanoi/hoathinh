import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ017',ten:'chuyển bằng lá thu',dai:0.8,che(t){const k=new K(),p=1-Math.abs(t*2-1);for(let x=-16;x<=16;x++)for(let y=-9;y<=9;y++){const d=Math.hypot(x/17,y/10);
  if(d<=p*1.06+.001)k.set(x,y,0,(x+y+90)%5===0?'#ffa02c':(x*2+y+90)%3===0?'#c94f1e':'#f2621b');}
 for(let i=0;i<26;i++){const a=r(i)*6.283,d=p*(6+r(i+9)*11);k.set(Math.cos(a)*d*.92,Math.sin(a)*d*.5,1,i%2?'#ffa02c':'#f6c98a');}if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
