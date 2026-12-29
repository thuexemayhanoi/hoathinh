#!/usr/bin/env python3
"""Chụp ảnh nhân vật: python3 nhan-vat/chup.py TEN ra.png ['{"mau":20}']  (chạy npm install trong nhan-vat/kho trước)"""
import sys,json,base64,threading,functools,http.server,pathlib
from playwright.sync_api import sync_playwright
K=pathlib.Path(__file__).resolve().parent/'kho'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(K)));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('console',lambda m:print('trang:',m.text[:300]) if m.type=='error' else None);g.on('pageerror',lambda e:print('LỖI',str(e)[:500]))
    g.goto(f'http://127.0.0.1:{s.server_port}/ve.html');g.wait_for_function('window.san===true',timeout=60000)
    for t,o in zip(sys.argv[1::3],sys.argv[2::3]):
        i=sys.argv.index(o);c=json.loads(sys.argv[i+1]) if i+1<len(sys.argv) and sys.argv[i+1].startswith('{') else {}
        d=g.evaluate('([t,c])=>window.ve(t,c)',[t,c]);pathlib.Path(o).write_bytes(base64.b64decode(d.split(',')[1]));print(o)
    b.close()
