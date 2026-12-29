#!/usr/bin/env python3
"""Xem hình món đã nộp: python3 tai-san/xem.py ra.jpg BC001 DC TP005 ...  (cần Google Chrome, playwright, pillow). Ảnh chỉ để xem, không đưa lên repo."""
import sys,io,json,base64,threading,functools,http.server,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
R=pathlib.Path(__file__).resolve().parent.parent;ra=sys.argv[1];A=[x.upper() for x in sys.argv[2:]];T={x['ma']:x['ten'] for x in json.loads((R/'tai-san/tai-san.json').read_text(encoding='utf-8'))}
F=[f.stem for f in sorted((R/'tai-san/kho').glob('*/*.js')) if not A or any(f.stem.startswith(a) for a in A)]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(R)));threading.Thread(target=s.serve_forever,daemon=True).start()
W,HH=360,300;hang=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel=None,executable_path='/usr/bin/google-chrome' if pathlib.Path('/usr/bin/google-chrome').exists() else None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda e:print('LỖI',str(e)[:300]));g.goto(f'http://127.0.0.1:{s.server_port}/tai-san/xem.html');g.wait_for_function('window.san===true',timeout=60000)
    for m in F:
        try:hang.append((m,[Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA') for d in g.evaluate('([m,w,h])=>window.xem(m,w,h,2)',[m,W,HH])]))
        except Exception as e:print('LỖI',m,str(e)[:300])
    b.close()
c=2;r=-(-len(hang)//c);o=Image.new('RGB',(c*(W*4+16),r*(HH+34)),'#fff0d6');d=ImageDraw.Draw(o)
try:f=ImageFont.truetype('DejaVuSans-Bold.ttf',20)
except OSError:f=ImageFont.load_default()
for i,(m,a) in enumerate(hang):
    x0,y0=i%c*(W*4+16),i//c*(HH+34);d.text((x0+8,y0+5),f'{m} {T.get(m,"")}',fill='#4a2415',font=f)
    for k,z in enumerate(a[:4]):o.paste(z,(x0+k*W,y0+32),z)
o.save(ra,quality=88);print(ra,len(hang),'món')
