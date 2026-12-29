"""python3 nhan-vat/bang.py  (thêm --ghep nếu chỉ sửa chữ, không chụp lại)"""
import pathlib,sys,json,subprocess
from playwright.sync_api import sync_playwright
G=pathlib.Path(__file__).resolve().parent;F=G/'tam';F.mkdir(exist_ok=True);N=G/'kho/node_modules/@fontsource'
# Chụp lớp ảnh nền trong rồi ghép chữ: bảng Thu Hà, tủ đồ, dàn nhân vật, thumbnail mẫu
CX=[('vui','Vui tít mắt'),('khi','Vận công'),('doi','Đói'),('khoc','Khóc'),('so','Sợ'),('dacY','Đắc ý')]
LOP=[('dung','dung',{'mau':16,'trong':1,'motMinh':1,'w':900,'h':1180,'cam':[.95,1.5,6.9],'nhin':[.10,1.10,0]}),('danh','danh',{'mau':16,'trong':1,'cam':[.5,1.25,5.2],'nhin':[.18,1.42,0]}),('dan','dan',{'mau':14,'trong':1}),('tuDo','tuDo',{'mau':14,'trong':1}),('avatar','avatar',{'mau':16})]+[('mat','m-'+k,{'cx':k,'mau':10}) for k,_ in CX]
if '--ghep' not in sys.argv:subprocess.run([sys.executable,str(G/'chup.py')]+[x for t,n,c in LOP for x in(t,str(F/(n+'.png')),json.dumps(c))],check=True)
def ff(): 
    r={'latin':'U+0000-00FF,U+2000-206F,U+2190-21FF','latin-ext':'U+0100-02AF','vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}
    o=''
    for w in(600,800):
        for k,v in r.items():o+=f"@font-face{{font-family:Baloo;font-weight:{w};src:url('file://{N}/baloo-2/files/baloo-2-{k}-{w}-normal.woff2');unicode-range:{v}}}"
    for w in(500,700):
        for k,v in r.items():o+=f"@font-face{{font-family:BVP;font-weight:{w};src:url('file://{N}/be-vietnam-pro/files/be-vietnam-pro-{k}-{w}-normal.woff2');unicode-range:{v}}}"
    return o
CSS=f"<meta charset=utf-8><style>{ff()}*{{box-sizing:border-box;margin:0}}body{{font-family:BVP;color:#4a2415}}h1{{font:800 96px/1 Baloo;color:#e2501b}}h2{{font:800 34px/1.1 Baloo}}</style>"
NEN='background:radial-gradient(circle at 40% 34%,#fff6df,#ffd9a0)';HOP='background:#fff;border-radius:26px;padding:24px 28px;box-shadow:0 8px 0 #f0b776'
def o(m,t,c):return f'<div style="{HOP}"><h2 style="color:{m}">{t}</h2><p style="font-size:24px;line-height:1.4;margin-top:8px">{c}</p></div>'
B1=CSS+f"""<body style="width:1200px;height:1600px;{NEN};position:relative;overflow:hidden">
<div style="position:absolute;left:60px;top:50px"><h1>Thu Hà</h1><div style="font:600 34px Baloo;color:#1f8f88;margin-top:4px">24 tuổi, nữ chính phố Vận Công</div></div>
<img src="file://{F}/dung.png" style="position:absolute;left:-40px;top:200px;width:800px">
<div style="position:absolute;left:730px;top:240px;width:420px;display:grid;gap:26px">{o('#e2501b','Thu: kẹp lá thu','Vui thì xòe, buồn thì rũ xuống, vận công thì dựng thẳng lên.')}{o('#1f8f88','Hà: khăn dòng sông','Bộ đồ nào cũng có. Lúc quàng cổ, lúc thắt lưng, lúc thành áo choàng.')}{o('#4a2415','Tính cách','Đi làm văn phòng, còn ở cùng bố mẹ. Lạc quan, hậu đậu, tốt bụng, lúc nào cũng hơi đói.')}{o('#4a2415','Tủ đồ','54 bộ đồ, 108 phụ kiện, 12 kiểu tóc cho 50 phim. Không bộ nào mặc lại ở hai phim.')}</div>
<div style="position:absolute;left:50px;right:50px;bottom:46px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px">{''.join(f'<div style="background:{"#d9f5f0" if i%2 else "#fff3dc"};border-radius:26px;text-align:center;overflow:hidden;height:250px;position:relative"><img src="file://{F}/m-{k}.png" style="width:212px;margin-left:-22px;margin-top:4px"><div style="position:absolute;bottom:0;left:0;right:0;background:#4a2415;color:#fff;font:600 25px/44px Baloo">{t}</div></div>' for i,(k,t) in enumerate(CX))}</div></body>"""
import math
X=lambda x:960+x/(math.tan(math.radians(7.75))*11)*430
ten=[('Sư phụ Nồi Cơm','70 tuổi, thầy dạy võ, thợ sửa nồi',-2.45),('Ớt','26 tuổi, đối thủ nóng tính',-1.22),('Thu Hà','24 tuổi, nữ chính',0),('Cô Chanh','45 tuổi, giữ quầy cấp phép',1.28),('Mắm','mèo tu luyện 300 năm',2.42)]
B2=CSS+f"""<body style="width:1920px;height:1200px;{NEN};position:relative;overflow:hidden"><div style="text-align:center;padding-top:34px"><h1 style="font-size:76px">Dàn nhân vật phố Vận Công</h1></div><img src="file://{F}/dan.png" style="position:absolute;left:0;top:128px;width:1920px">
{''.join(f'<div style="position:absolute;left:{X(x)-190}px;width:380px;top:1004px;text-align:center"><div style="font:800 42px/1.1 Baloo;color:#e2501b">{a}</div><div style="font-size:23px;font-weight:500;margin-top:6px">{b}</div></div>' for a,b,x in ten)}</body>"""
DO=['Áo dài sen','Công sở','Dạo phố','Võ phục','Phép thuật','Việc nhà','Siêu anh hùng','Ngày mưa']
B4=CSS+f"""<body style="width:1840px;height:1900px;{NEN};position:relative;overflow:hidden"><div style="text-align:center;padding-top:36px"><h1 style="font-size:84px">Tủ đồ của Thu Hà</h1><div style="font:600 34px Baloo;color:#1f8f88;margin-top:6px">8 bộ đã dựng trong 54 bộ của 50 phim</div></div>
<div style="position:absolute;left:0;top:190px;width:1840px;height:676px;overflow:hidden"><img src="file://{F}/tuDo.png" style="position:absolute;left:0;top:0;width:1840px"></div>
<div style="position:absolute;left:0;top:960px;width:1840px;height:820px;overflow:hidden"><img src="file://{F}/tuDo.png" style="position:absolute;left:0;top:-680px;width:1840px"></div>
{''.join(f'<div style="position:absolute;left:{(270,705,1145,1580)[i%4]-160}px;width:320px;top:{880 if i<4 else 1770}px;text-align:center;font:800 38px/1 Baloo;color:#e2501b">{n}</div>' for i,n in enumerate(DO))}</body>"""
def tx(s,z,m,r,x,y):return f'<div style="position:absolute;left:{x}px;top:{y}px;transform:rotate({r}deg);font:800 {z}px/1 Baloo;color:{m};-webkit-text-stroke:26px #3a1408;paint-order:stroke fill;filter:drop-shadow(0 9px 0 #3a1408)">{s}</div>'
B3=CSS+f"""<body style="width:1280px;height:720px;background:#ffb52e;position:relative;overflow:hidden"><div style="position:absolute;inset:-400px;background:repeating-conic-gradient(from 4deg at 60% 55%,#ffd24a 0 9deg,#ff9a2a 9deg 18deg)"></div><img src="file://{F}/danh.png" style="position:absolute;left:-20px;top:-46px;height:960px;clip-path:inset(0 0 0 262px)">{tx('ĐÓI',200,'#ffffff',-5,44,70)}{tx('= VÔ',150,'#ffe14a',-5,44,290)}{tx('ĐỊCH',170,'#ffe14a',-5,44,460)}</body>"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n,h,w,z in(('bang-thu-ha',B1,1200,1600),('dan-nhan-vat',B2,1920,1200),('tu-do',B4,1840,1900),('thumbnail-mau',B3,1280,720)):
        q=F/(n+'.html');q.write_text(h,encoding='utf-8');g=b.new_page(viewport={'width':w,'height':z});g.goto(q.as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(600);g.screenshot(path=str(G/'anh'/(n+'.jpg')),type='jpeg',quality=91)
    b.close()
from PIL import Image
Image.open(F/'avatar.png').convert('RGB').save(G/'anh/avatar.png')
