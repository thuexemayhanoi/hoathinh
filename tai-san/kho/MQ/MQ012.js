export default {ma:'MQ012',ten:'góc cao',dai:4,may(t,c){const[x,y,z]=c.doiTuong,R=c.cao*1.65;return{cam:[x+Math.sin(.5-t*.9)*R,y+c.cao*1.45,z+Math.cos(.5-t*.9)*R],nhin:[x,y-c.cao*.25,z],fov:35};}};
