export default {ma:'MQ011',ten:'góc thấp',dai:4,may(t,c){const[x,y,z]=c.doiTuong,R=c.cao*2;return{cam:[x+Math.sin(-.4+t*.8)*R,y-c.cao*.52,z+Math.cos(-.4+t*.8)*R],nhin:[x,y+c.cao*.42,z],fov:36};}};
