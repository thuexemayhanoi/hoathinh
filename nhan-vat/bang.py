"""python3 nhan-vat/bang.py  (thêm --ghep nếu chỉ sửa chữ, không chụp lại)"""
import pathlib,sys,json,subprocess
from playwright.sync_api import sync_playwright
G=pathlib.Path(__file__).resolve().parent;F=G/'tam';F.mkdir(exist_ok=True);N=G/'kho/node_modules/@fontsource'
# Chụp lớp ảnh nền trong rồi ghép chữ: bảng Thu Hà, dàn nhân vật, thumbnail mẫu
LOP=[('chao','chao',{'mau':16,'trong':1,'w':900,'h':1180}),('chuong','chuong',{'mau':16,'trong':1,'w':1280,'h':720,'cam':[.35,1.05,5.5],'nhin':[.40,1.40,0]}),('dan','dan',{'mau':12,'trong':1,'w':1920,'h':760}),('avatar','avatar',{'mau':16})]+[('mat','m-'+k,{'cx':k,'mau':10}) for k in('titMat','vanCong','doi','khoc','so','tuMan')]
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
cx=[('titMat','Vui tít mắt'),('vanCong','Vận công'),('doi','Đói'),('khoc','Khóc'),('so','Sợ'),('tuMan','Đắc ý')]
B1=CSS+f"""<body style="width:1200px;height:1600px;background:radial-gradient(circle at 34% 34%,#fff6df,#ffd9a0);position:relative;overflow:hidden">
<div style="position:absolute;left:60px;top:50px"><h1>Thu Hà</h1><div style="font:600 34px Baloo;color:#1f8f88;margin-top:4px">Nữ chính phố Vận Công</div></div>
<img src="file://{F}/chao.png" style="position:absolute;left:-60px;top:170px;width:820px">
<div style="position:absolute;left:730px;top:330px;width:420px;display:grid;gap:26px">
<div style="background:#fff;border-radius:28px;padding:26px 28px;box-shadow:0 8px 0 #f0b776"><h2 style="color:#e2501b">Thu: lá thu trên đầu</h2><p style="font-size:24px;line-height:1.4;margin-top:8px">Vui thì đứng thẳng, buồn thì rũ xuống, vận công thì dựng lên và xoay tít.</p></div>
<div style="background:#fff;border-radius:28px;padding:26px 28px;box-shadow:0 8px 0 #f0b776"><h2 style="color:#1f8f88">Hà: khăn dòng sông</h2><p style="font-size:24px;line-height:1.4;margin-top:8px">Bình thường quàng cổ. Tung chưởng là bay lên, phát sáng xanh.</p></div>
<div style="background:#fff;border-radius:28px;padding:26px 28px;box-shadow:0 8px 0 #f0b776"><h2>Tính cách</h2><p style="font-size:24px;line-height:1.4;margin-top:8px">Lạc quan, hậu đậu, tốt bụng. Lúc nào cũng hơi đói.</p></div></div>
<div style="position:absolute;left:50px;right:50px;bottom:46px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px">{''.join(f'<div style="background:{"#d9f5f0" if i%2 else "#fff3dc"};border-radius:26px;text-align:center;overflow:hidden;padding-top:6px;height:262px;position:relative"><img src="file://{F}/m-{k}.png" style="width:184px;margin-left:-6px;margin-top:26px"><div style="position:absolute;bottom:0;left:0;right:0;background:#4a2415;color:#fff;font:600 25px/44px Baloo">{t}</div></div>' for i,(k,t) in enumerate(cx))}</div></body>"""
import math
X=[960+x/(math.tan(math.radians(9.5))*10.6)*380 for x in(-3.42,-1.76,-.06,1.74,3.32)]
ten=[('Sư phụ Nồi Cơm','thầy dạy võ, thợ sửa nồi',X[0]),('Ớt','đối thủ nóng tính',X[1]),('Thu Hà','nữ chính',X[2]),('Cô Chanh','quầy cấp phép tung chưởng',X[3]),('Mắm','mèo tu luyện 300 năm',X[4])]
B2=CSS+f"""<body style="width:1920px;height:1080px;background:radial-gradient(circle at 50% 40%,#fff6df,#ffd093);position:relative;overflow:hidden"><div style="text-align:center;padding-top:34px"><h1 style="font-size:76px">Dàn nhân vật phố Vận Công</h1></div><img src="file://{F}/dan.png" style="position:absolute;left:0;top:130px;width:1920px">
{''.join(f'<div style="position:absolute;left:{x-165}px;width:330px;top:880px;text-align:center"><div style="font:800 40px/1.1 Baloo;color:#e2501b">{a}</div><div style="font-size:23px;font-weight:500;margin-top:6px">{b}</div></div>' for a,b,x in ten)}</body>"""
def tx(s,z,m,r,x,y):return f'<div style="position:absolute;left:{x}px;top:{y}px;transform:rotate({r}deg);font:800 {z}px/1 Baloo;color:{m};-webkit-text-stroke:26px #3a1408;paint-order:stroke fill;filter:drop-shadow(0 9px 0 #3a1408)">{s}</div>'
B3=CSS+f"""<body style="width:1280px;height:720px;background:#ffb52e;position:relative;overflow:hidden"><div style="position:absolute;inset:-400px;background:repeating-conic-gradient(from 4deg at 60% 55%,#ffd24a 0 9deg,#ff9a2a 9deg 18deg)"></div><img src="file://{F}/chuong.png" style="position:absolute;left:215px;top:0;height:720px;clip-path:inset(0 0 0 162px)">{tx('ĐÓI',200,'#ffffff',-5,44,70)}{tx('= VÔ',150,'#ffe14a',-5,44,290)}{tx('ĐỊCH',170,'#ffe14a',-5,44,460)}</body>"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n,h,w,z in(('bang-thu-ha',B1,1200,1600),('dan-nhan-vat',B2,1920,1080),('thumbnail-mau',B3,1280,720)):
        q=F/(n+'.html');q.write_text(h,encoding='utf-8');g=b.new_page(viewport={'width':w,'height':z});g.goto(q.as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(600);g.screenshot(path=str(G/'anh'/(n+'.jpg')),type='jpeg',quality=91)
    b.close()
from PIL import Image
Image.open(F/'avatar.png').convert('RGB').save(G/'anh/avatar.png')
