#!/usr/bin/env python3
"""Bộ giao của từng phim, đặt trong giao/: SRT, JPG, JSON cùng một tên với file phim.
  python3 cong-cu/giao.py <MÃ> <thư mục có MÃ.srt, MÃ.jpg, MÃ.json>   chép vào giao/ rồi viết lại bảng
  python3 cong-cu/giao.py                                            chỉ viết lại bảng
Không chép MP4: phim nặng, không để trong git. Trạng thái lấy từ giao/trang-thai.json, chỉ ghi điều đã kiểm."""
import sys, json, os, re, shutil, unicodedata
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{G}/giao'
TT = f'{D}/trang-thai.json'; tt = json.load(open(TT, encoding='utf-8'))
def ten(ma):
    t = json.load(open(f'{G}/phim/{ma}/seo.json', encoding='utf-8'))['tieuDe'].split(' | ')[0]
    t = unicodedata.normalize('NFD', t.replace('Đ', 'D').replace('đ', 'd')); t = ''.join(c for c in t if not unicodedata.combining(c))
    return re.sub(r'[^A-Za-z0-9]+', '-', t).strip('-')
def thu_muc(ma): return f"{[p['ma'] for p in tt['phim']].index(ma) + 1:02d}-{ma}"
if len(sys.argv) > 2:
    ma, tu = sys.argv[1:3]; n = ten(ma); ra = f'{D}/{thu_muc(ma)}'; os.makedirs(ra, exist_ok=True)
    srt = open(f'{tu}/{ma}.srt', encoding='utf-8').read(); cau = len(re.findall(r'-->', srt))
    j = json.load(open(f'{tu}/{ma}.json', encoding='utf-8')); j['tep'] = {'phim': n + '.mp4', 'phuDe': n + '.srt', 'anhBia': n + '.jpg'}
    cuoi = re.findall(r'--> (\d+):(\d+):(\d+)', srt)[-1]; het = int(cuoi[0]) * 3600 + int(cuoi[1]) * 60 + int(cuoi[2])
    if het > j['metadata']['thoiLuongGiay'] + .5: sys.exit(f'CHƯA ĐẠT: phụ đề dài {het} s, phim chỉ {j["metadata"]["thoiLuongGiay"]} s')
    open(f'{ra}/{n}.srt', 'w', encoding='utf-8').write(srt); shutil.copy(f'{tu}/{ma}.jpg', f'{ra}/{n}.jpg')
    json.dump(j, open(f'{ra}/{n}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(f'{ra}: {cau} câu phụ đề')
L = ['# Bộ giao phim dã sử 3D', '', 'Mỗi phim một thư mục: **SRT** phụ đề khớp lời thoại, **JPG** ảnh bìa, **JSON** tiêu đề, mô tả có mốc chương, từ khóa, hashtag và metadata. Ba file mang cùng tên với file MP4.', '',
     'File MP4 không nằm trong repo vì nặng vài trăm MB. Chủ kênh nhận từng phim qua khung chat. Chưa phim nào được đăng lên mạng.', '',
     '| # | Phim | Dài | SRT | JPG | JSON | Tình trạng |', '|---|---|---|---|---|---|---|']
for i, p in enumerate(tt['phim'], 1):
    n = ten(p['ma']); t = json.load(open(f"{G}/phim/{p['ma']}/seo.json", encoding='utf-8'))['tieuDe'].split(' | ')[0]; m = thu_muc(p['ma'])
    o = lambda d: f'[tải]({m}/{n}.{d})' if os.path.exists(f'{D}/{m}/{n}.{d}') else ('[tải](../phim/' + p['ma'] + '/anh-bia.jpg)' if d == 'jpg' else 'chờ lời thoại')
    jf = f'{D}/{m}/{n}.json'; dai = json.load(open(jf, encoding='utf-8'))['metadata']['thoiLuong'] if os.path.exists(jf) else ''
    L.append(f"| {i} | {t} | {dai} | {o('srt')} | {o('jpg')} | {o('json')} | {p['tinhTrang']} |")
L += ['', 'Phụ đề và mốc chương tính từ lời thoại thật, nên chỉ có sau khi thu giọng xong. Nội dung SEO bản nháp nằm ở `phim/<mã>/seo.json`.', '', 'Giọng nói tạo bằng AI, hình 3D dựng bằng máy tính: khi đăng phải bật nhãn nội dung AI.', '']
open(f'{D}/README.md', 'w', encoding='utf-8').write('\n'.join(L)); print('đã viết giao/README.md')
