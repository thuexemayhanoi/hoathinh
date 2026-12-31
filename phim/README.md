# Dựng phim

Mỗi phim là một thư mục `phim/<mã>`. Máy dựng nằm ở `phim/may`, dùng chung cho mọi phim. Tất cả chạy bằng CPU, không gọi dịch vụ trả phí.

| Tệp | Để làm gì |
|---|---|
| `phim/<mã>/kich-ban.json`, `loi.mp3` | Lời và giọng đã duyệt, không sửa khi dựng hình |
| `phim/<mã>/khau-hinh.json` | Giờ từng chữ và khẩu hình, tạo bằng `python3 phim/may/khau_hinh.py <mã>` |
| `phim/<mã>/canh.js` | Phân cảnh: ai đứng đâu, diễn gì, máy quay, đèn, hiệu ứng, theo giờ từng chữ |
| `phim/<mã>/do-rieng.js` | Đồ chỉ phim này dùng |
| `phim/<mã>/am_thanh.py` | Nhạc và tiếng đặt ở giây nào, to nhỏ ra sao |
| `phim/<mã>/seo.json` | Tiêu đề, mô tả, thẻ, nhãn AI |

## Xem và quay

```
cd nhan-vat/kho && npm install && npm install --no-save playwright-core && cd ../..
python3 -m http.server          # rồi mở http://localhost:8000/phim/phim.html?ma=H06 để xem trực tiếp
node phim/render.mjs H06 --rong 360 --tu 42 --den 50 --ra out    # quay thử một đoạn nhỏ
```

Bản đầy đủ do Actions quay: đẩy thay đổi trong `phim/` lên `main`, hoặc bấm **Run workflow** ở mục **Dựng phim**. Quay xong, bản xem nằm ở mục Artifacts tên `<mã>-ban-xem`, giữ 90 ngày. Video không đưa vào git.

`phim/may/qa.py` đo khung hình, nhịp, âm lượng, phụ đề, khẩu hình. Máy đo đạt chưa phải là phim đạt: phải xem cả phim rồi ghi điểm và chỗ yếu vào `phim/<mã>/qa.md`.
