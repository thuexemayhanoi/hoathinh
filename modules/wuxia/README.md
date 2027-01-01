# Kiếm hiệp · Vũ trụ Chín Bến

Module dựng phim hoạt hình kiếm hiệp từ kịch bản chữ ra MP4, chạy bằng CPU, không gọi API trả phí, không cần card đồ họa. Tách riêng trong `modules/wuxia/`, không đụng vào phim Thu Hà.

## Một câu lệnh

```
node modules/wuxia/wuxia.mjs lam P01          # kịch bản → giọng → phân cảnh → quay → âm thanh → ghép → QA
node modules/wuxia/wuxia.mjs lam P01 --rong 960 --luong 2   # bản xem nhanh, hai luồng
node modules/wuxia/wuxia.mjs lam P01 --den soat   # đo máy quay giật, người nhảy chỗ trước khi tốn công quay
node modules/wuxia/wuxia.mjs kiem             # máy đang có gì, thiếu gì
node modules/wuxia/wuxia.mjs nhap KB002       # đề cương → bản nháp .ink chạy được, chờ viết thoại
node modules/wuxia/wuxia.mjs xuat             # dựng lại MASTER-MATRIX.xlsx
```

Bước nào không đổi thì dùng lại kết quả cũ: lời đã thu giữ theo mã băm của câu, mỗi phân cảnh đã quay là một file riêng. Tắt giữa chừng thì chạy lại lệnh cũ là đi tiếp.

## Cài

```
(cd nhan-vat/kho && npm install && npm install --no-save playwright-core@1)   # three.js dùng chung với phim Thu Hà
(cd modules/wuxia && npm ci)                                                  # Ink, Yarn; HyperFrames là tùy chọn
pip install numpy scipy pillow openpyxl                                       # cần thêm ffmpeg và Google Chrome
```

Thu lời mới cần VieNeu-TTS (`giong/`). Phim đã có `loi.opus` và `khau.json` thì máy nào cũng dựng lại được, không cần cài giọng.

## Có gì

| Phần | Số lượng | Ở đâu |
|---|---|---|
| Nhân vật, môn phái, tuyệt kỹ, bí kíp và binh khí | 100 · 20 · 300 · 100 | `vu-tru/` |
| **Dã sử 53 phim**: nhân vật, bộ trang phục, đám quân, thú, thuyền, đồ vật | 229 · 70 · 18 phe · 8 · 9 · 114 | [`da-su/`](da-su/README.md) |
| Địa điểm, tình tiết, đề cương phim | 204 · 500 · 100 | `vu-tru/` |
| Giao đấu, kiếm và binh khí, khinh công, sinh hoạt | 100 · 100 · 50 · 158 | `thu-vien/*.txt` |
| Hiệu ứng võ công, môi trường, máy quay | 121 · 65 · 51 | `thu-vien/*.txt` |
| Clip thử, phim pilot | 10 · 1 | `clip/` · `phim/P01/` |
| Bảng tổng 14 tab | | [MASTER-MATRIX.xlsx](MASTER-MATRIX.xlsx) |

## Kết quả đã kiểm (01/01/2027)

| Sản phẩm | Dài | QA máy | Điểm xem hình |
|---|---|---|---|
| Phim pilot P01 "Ngọn Đèn Không Nói Dối", 1920x1080 | 8 phút 26 | đạt theo bộ đo cũ, tiếng còn rè | 6,8 |
| 10 clip thử, 1280x720 | 10 đến 15 giây mỗi clip | đạt cả 10 | 7,0 đến 7,5 |

Chủ kênh nghe pilot thấy tiếng rè. Nguyên nhân đã sửa trong code cho các phim sau, pilot và 10 clip thử giữ nguyên bản cũ theo ý chủ kênh. Bộ đo mới sẽ chặn lỗi này.

Hai cột chấm riêng: máy chỉ đo kỹ thuật, điểm xem hình do trợ lý AI chấm trên khung thật và **chưa phải chủ kênh duyệt**. Chỗ còn yếu của từng sản phẩm ghi ở `qa-xem.json` trong thư mục của nó.

## Đọc tiếp

- [giao/](giao/README.md): SRT, ảnh bìa JPG và JSON SEO của từng phim dã sử, kèm tình trạng.
- [TAI-LIEU.md](TAI-LIEU.md): cách viết kịch bản, các engine, cách thêm động tác và kỹ xảo, chạy tự động trên GitHub.
- [GIAY-PHEP.md](GIAY-PHEP.md): kết quả audit các kho nguồn, giấy phép từng công nghệ, thứ gì không dùng và vì sao.
- [SKILL.md](SKILL.md): hướng dẫn cho trợ lý AI làm tiếp.
- [vu-tru/the-gioi.md](vu-tru/the-gioi.md): kinh thánh thế giới, năm luật của ngọn đèn.

## Nói thẳng về giới hạn

- 100 kịch bản là **đề cương** (truyện, vai, nơi chốn, 5 tình tiết). Chỉ KB001 có thoại đầy đủ và đã dựng thành phim pilot. Bản nháp máy sinh từ đề cương chạy được nhưng chưa có thoại, chưa phải phim.
- 204 địa điểm dùng chung 58 khung sân diễn 3D, khác nhau ở ánh sáng, mùa, thời tiết, góc máy.
- 100 nhân vật dựng từ một bộ khung, khác vóc, tóc, râu, áo, mũ, màu, binh khí. Khuôn mặt cùng một kiểu vẽ nên nhìn xa phân biệt chủ yếu nhờ trang phục.
- Kho dã sử 53 phim: phim trường đủ món theo bảng tính. **10 phim đầu đã có kịch bản thoại đầy đủ**, tình trạng từng phim ở [giao/](giao/README.md). 43 phim còn lại mới có đề cương.
- Blender và Godot là cầu nối phụ: xuất tượng GLB để render ảnh bìa hoặc mở trong game engine. Phim quay hoàn toàn bằng three.js.
- Giọng là giọng AI. Đăng lên đâu cũng phải bật nhãn nội dung AI. Chưa phim nào được đăng.
