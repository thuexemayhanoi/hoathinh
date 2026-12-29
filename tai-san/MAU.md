# Mẫu cho từng nhóm

Các mẫu này đã chạy thật và đạt máy chấm. Chép nguyên vào đúng đường dẫn là tính xong món đó. Món khác thì viết hình mới, không sửa tên mẫu rồi nộp.

## Bối cảnh: tiệm phở

`tai-san/kho/BC/BC001.js`

```js
// Căn phòng mở mặt trước. Đơn vị là khối, Thu Hà cao 58 khối. Đồ to dùng s:2 (một khối bằng hai) để đỡ nặng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC001',ten:'tiệm phở',
 cho:{thuHa:[-18,14],vaiPhu:[18,14],mam:[44,20]},
 may:[{ten:'toàn cảnh',cam:[0,52,190],nhin:[0,34,0],fov:38},{ten:'bàn ăn',cam:[60,46,96],nhin:[-10,30,6],fov:34},{ten:'quầy bếp',cam:[-70,50,80],nhin:[20,34,-30],fov:36}],
 dung(){const G=nh(null);
  const san=new K();san.hop(-35,35,-1,-1,-25,20,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c98f63':'#e3b98c');G.add(san.ra({s:2}));
  const tuong=new K();tuong.hop(-35,35,0,42,-26,-26,(x,y)=>y<14?'#4f8f7a':y===14?'#f4ead2':(x*3+y+99)%13===0?'#f3dfb4':'#f7e8c6').hop(-36,-36,0,42,-26,4,(x,y)=>y<14?'#47836f':y===14?'#f4ead2':'#f0deb8');G.add(tuong.ra({s:2}));
  const quay=new K();quay.hop(6,32,0,13,-20,-13,(x,y)=>y===13?'#d9dde0':(x+y)%6===0?'#8a5a34':'#a56b3e');quay.cot(14,20,4.4,4.4,(x,y)=>y===20?'#f2c67a':'#b9c2c8',2.4,13,-16);quay.cot(14,18,3.4,3.4,'#aab4bb',2.4,24,-16);G.add(quay.ra({s:2}));
  const bien=new K();bien.hop(-20,20,33,40,-25,-25,(x,y)=>y===33||y===40||Math.abs(x)===20?'#f3b83a':'#c93a2a');G.add(bien.ra({s:2}));
  for(const[x,z]of[[-40,-14],[-52,16]]){const b=new K();b.hop(-13,13,22,23,-9,9,(i,j,k)=>(i+k+90)%5===0?'#c8d0d4':'#dfe5e8');for(const a of[-11,11])for(const c of[-7,7])b.hop(a,a,0,21,c,c,'#8d99a5');b.cot(24,28,2,2,'#c93a2a',3,-4,0);b.cot(24,27,1.6,1.6,'#efe6d2',3,3,2);const m=b.ra();m.position.copy(nh([x,0,z]).position);G.add(m);}
  return G;}};
```

## Khách mời: tên cướp lịch sự

`tai-san/kho/KM/KM001.js`

```js
// Người lớn: dùng sẵn hop (đầu), tay, chan. Nhớ gomTren(G) ở cuối để có đủ 10 khớp.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM001',ten:'tên cướp lịch sự',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y%4<2?'#2f3340':'#f1ece0';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.8],[33,5.6],[40,6.9],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#7a4a26':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b4152',giay:'#5a3a26',rong:2.7});tay(G,{da,ao,vien:'#2f3340',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const bit=new K();bit.cot(5,7,6.3,5.9,(x,y,z)=>z>3&&Math.abs(Math.abs(x)-3)<2&&y>=5?undefined:'#23262f',8);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),bit.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
```

## Đạo cụ riêng: con dấu

`tai-san/kho/DC/DC002.js`

```js
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC002',ten:'con dấu',cam:[0,9,0],
 dung(){const k=new K();k.cot(0,1,3.4,3.4,'#b3202a',4).cot(2,2,2.7,2.7,'#8a1820',4).cot(3,8,1.4,1.4,(x,y)=>y%3===0?'#8f5430':'#7a4424',3).cot(9,11,2.2,2.2,'#a4633a',2.6);return nh(null,k.ra());}};
```

## Bộ đồ Thu Hà: áo len cổ lọ quần ống rộng

`tai-san/kho/TP/TP005.js`

```js
// Chỉ cần một bảng màu. ao và quan nhận (x,y,z) khối, trả về màu. Thân áo ở y 24–43, quần ở y -23–2.
export default {ma:'TP005',ten:'áo len cổ lọ quần ống rộng',
 do:{ten:'áo len cổ lọ quần ống rộng',ao:(x,y,z)=>y<26?'#d9c7a6':(x+90)%3===0?'#e2d3b6':'#efe3cb',vien:'#efe3cb',duoi:'quan',rong:3.1,quan:(x,y)=>(x+90)%4===0?'#6a5140':'#7a5f4b',giay:'#3f2f26',khan:'quang',toc:'dai'}};
```

## Phụ kiện Thu Hà: mũ rộng vành

`tai-san/kho/PK/PK043.js`

```js
// gan:'dau' thì gốc tọa độ ở cằm, đỉnh đầu ở y 16. gan:'than' gốc ở sàn. gan:'tayP','tayT' gốc ở lòng bàn tay.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK043',ten:'mũ rộng vành',gan:'dau',
 dung(){const k=new K();k.cot(14,14,12.5,12,(x,y,z)=>(Math.round(Math.hypot(x,z))%3===0)?'#d8b877':'#e8cd92',2.2).cot(15,19,y=>7.2-(y-15)*.35,y=>6.9-(y-15)*.35,(x,y)=>y===15?'#159a97':(x+y+90)%4===0?'#d8b877':'#e8cd92',2.6);return nh(null,k.ra());}};
```

## Kiểu tóc Thu Hà: dài uốn sóng

`tai-san/kho/TO/TO007.js`

```js
// dai:true giữ phần tóc dài có sẵn sau lưng. dung vẽ thêm vào lưới T, gốc ở cằm. mau là hàm màu tóc.
export default {ma:'TO007',ten:'dài uốn sóng',
 toc:{dai:true,dung(T,mau){for(const s of[-1,1])for(let i=0;i<=22;i++){const x=s*(7.2+Math.sin(i*.75)*1.3),y=8-i;T.cot(Math.round(y),Math.round(y),1.5,1.7,mau,3,Math.round(x),Math.round(1+Math.cos(i*.6)));}}}};
```

## Phép riêng: chưởng tắt đèn

`tai-san/kho/PH/PH001.js`

```js
// t chạy từ 0 đến 1. Muốn ngẫu nhiên thì dùng công thức cố định như hàm r, không dùng Math.random.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH001',ten:'chưởng tắt đèn',dai:1.6,
 dung(t){const k=new K(),R=4+t*26;for(let i=0;i<260;i++){const a=r(i)*6.283,b=Math.acos(2*r(i+500)-1),d=R*(.75+r(i+900)*.3);if(r(i+40)<t*t)continue;k.set(d*Math.sin(b)*Math.cos(a),30+d*Math.cos(b),d*Math.sin(b)*Math.sin(a),['#1c2350','#33408a','#6f7fd8','#c9d2ff'][i%4]);}
  const l=new K();if(t<.8)l.cot(28,32,3*(1-t)+.6,3*(1-t)+.6,'#eef1ff',2);return nh(null,k.ra({phat:1,rung:0}),l.m.size?l.ra({phat:1,rung:0}):nh(null));}};
```

## Động tác: đi bộ

`tai-san/kho/DT/DT002.js`

```js
// Góc tính bằng radian. Chân, tay: x âm là đưa ra trước. Gối: x dương là gập ra sau. Khuỷu: x âm là gập ra trước.
const S=Math.sin,P=Math.PI*2;
export default {ma:'DT002',ten:'đi bộ',dai:.96,lap:true,
 tu(t){const a=S(t*P),b=S(t*P+Math.PI);return{hongP:[-a*.52,0,0],hongT:[-b*.52,0,0],goiP:[Math.max(0,S(t*P+Math.PI*.62))*.85,0,0],goiT:[Math.max(0,S(t*P+Math.PI*1.62))*.85,0,0],
  vaiP:[a*.46,0,-.10],vaiT:[b*.46,0,.10],khuyuP:[-.35-.14*a,0,0],khuyuT:[-.35-.14*b,0,0],tren:[.05,a*.07,0],dau:[0,-a*.05,S(t*P*2)*.02],goc:{p:[0,Math.abs(S(t*P))*.8,0],r:[0,0,0]}};}};
```

## Động tác Mắm: vẫy đuôi

`tai-san/kho/DM/DM007.js`

```js
export default {ma:'DM007',ten:'vẫy đuôi',dai:1.4,lap:true,tu(t){const a=Math.sin(t*Math.PI*2);return{duoi:[0,a*.5,a*.35],dau:[0,0,a*.04]};}};
```

## Nét mặt Thu Hà: ngạc nhiên

`tai-san/kho/NM/NM008.js`

```js
// Lưới nửa cỡ, i từ -11 đến 10, j từ 0 (cằm) đến 21 (chân tóc). mat và may vẽ một bên, bên kia tự lật.
// mat: [hàng trên cùng, ...các hàng chữ] với # viền, d tròng đậm, b tròng, c sáng, w lòng trắng, . trống. Cột đầu là i=3.
export default {ma:'NM008',ten:'ngạc nhiên',
 cx:{mat:[17,'.#####.','#wwwww#','#wdddw#','#wdbdw#','#wdcdw#','#wwwww#','.#####.'],may:[[3,20],[4,21],[5,21],[6,21],[7,21],[8,20]],mieng:[[-2,6,'#93343c'],[-1,6,'#93343c'],[0,6,'#93343c'],[1,6,'#93343c'],[-3,5,'#93343c'],[2,5,'#93343c'],[-3,4,'#93343c'],[2,4,'#93343c'],[-3,3,'#93343c'],[2,3,'#93343c'],[-2,2,'#cf5a60'],[-1,2,'#cf5a60'],[0,2,'#cf5a60'],[1,2,'#cf5a60'],...[-2,-1,0,1].flatMap(i=>[3,4,5].map(j=>[i,j,'#7c1f28']))]}};
```

## Giờ và thời tiết: gió lá bay

`tai-san/kho/TG/TG009.js`

```js
import {nh,laKhoi,U} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*77.7)*9999;return s-Math.floor(s);};
export default {ma:'TG009',ten:'gió lá bay',nen:['#bfe3f2','#ffe2b0'],nang:{mau:'#ffe6bd',manh:1.8,huong:[-3,4,5]},moi:{tren:'#ffffff',duoi:'#ffcfa0',manh:1},
 roi(t){const G=nh(null);for(let i=0;i<22;i++){const p=(r(i)+t)%1,l=laKhoi(.4+r(i+9)*.35);l.position.set((-90+p*180)*U,(70*r(i+5)+8+Math.sin(p*9+i)*5)*U,(-50+100*r(i+3))*U);l.rotation.set(p*7+i,i,p*5);G.add(l);}return G;}};
```

## Máy quay và chuyển cảnh: quay vòng quanh

`tai-san/kho/MQ/MQ007.js`

```js
// c.doiTuong là tâm nhân vật, c.cao là chiều cao, đều tính bằng khối.
export default {ma:'MQ007',ten:'quay vòng quanh',dai:4,may(t,c){const a=-.7+t*1.4,[x,y,z]=c.doiTuong,R=c.cao*2.1;return{cam:[x+Math.sin(a)*R,y+c.cao*.12,z+Math.cos(a)*R],nhin:[x,y,z],fov:30};}};
```

## Máy quay và chuyển cảnh: chuyển bằng khối vỡ

`tai-san/kho/MQ/MQ019.js`

```js
// che(t): ở t=0.5 phải phủ kín mặt phẳng rộng 128, cao 72 khối quanh gốc.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*51.3)*7777;return s-Math.floor(s);};
export default {ma:'MQ019',ten:'chuyển bằng khối vỡ',dai:.7,che(t){const k=new K(),p=1-Math.abs(t*2-1);for(let x=-16;x<=16;x++)for(let y=-9;y<=9;y++)if(r(x*31+y*7)<=p*1.02+.001)k.set(x,y,0,['#159a97','#a6efe4','#f2621b','#ffa02c'][Math.floor(r(x+y*17)*4)]);if(!k.m.size)k.set(0,0,0,'#159a97');return nh(null,k.ra({s:4,phat:1}));}};
```

## Tiếng riêng: tiếng đóng dấu

`tai-san/kho/TR/TR001.py`

```python
import numpy as np
MA='TR001';TEN='tiếng đóng dấu'
def tao(sr):
    t=np.arange(int(sr*.7))/sr;r=np.random.default_rng(1)
    coc=np.sin(2*np.pi*(95*t+22*(1-np.exp(-t*40))/40*8))*np.exp(-t*17)
    go=np.convolve(r.standard_normal(len(t)),np.ones(9)/9,'same')*np.exp(-t*60)
    a=coc*.8+go*.6;a*=np.minimum(1,(t[-1]-t)/.05)
    return a/abs(a).max()*.85
```

## Tiếng nền nơi chốn: biển

`tai-san/kho/TN/TN009.py`

```python
import numpy as np
MA='TN009';TEN='biển'
def tao(sr):
    n=sr*24;r=np.random.default_rng(3);f=np.fft.rfftfreq(n,1/sr);kenh=[]
    for c in range(2):  # nhiễu tạo trong miền tần số nên tự nối đầu đuôi
        S=(r.standard_normal(len(f))+1j*r.standard_normal(len(f)))/np.maximum(f,40)**.9*(f<7000);kenh.append(np.fft.irfft(S,n))
    a=np.stack(kenh,1);t=np.arange(n)/n
    a*=(.35+.65*(.5-.5*np.cos(2*np.pi*3*t))**1.6)[:,None]
    return a/abs(a).max()*.6
```

## Nhạc nền: đời thường vui

`tai-san/kho/NH/NH002.py`

```python
import numpy as np
MA='NH002';TEN='đời thường vui'
def tao(sr):
    bpm=104;b=60/bpm;n=int(sr*b*4*24);a=np.zeros(n+sr*3)          # 24 ô nhịp, đuôi âm được cuộn về đầu
    def not_(t0,midi,dai,to,cung=3.2):
        f=440*2**((midi-69)/12);t=np.arange(int(sr*dai))/sr;w=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*6)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*cung)*np.minimum(1,t/.004)*np.minimum(1,(dai-t)/.03)
        i=int(t0*sr);a[i:i+len(w)]+=w*to
    hop=[(60,64,67),(57,60,64),(65,69,72),(67,71,74)];g=[0,2,4,7,9,12]
    for o in range(24):
        h=hop[o%4];T=o*4*b;not_(T,h[0]-24,b*1.8,.5,2);not_(T+2*b,h[0]-17,b*1.8,.42,2)
        for k in range(4):
            for x in h:not_(T+(k+.5)*b,x,b*.5,.12,7)
        for k in range(8):
            if (o*5+k*3)%7 in(0,2,3,5):not_(T+k*b/2,72+g[(o*2+k*k+o//4)%6],b*.9,.26,4)
    a[:len(a)-n]+=a[n:];a=a[:n];return a/abs(a).max()*.8
```
