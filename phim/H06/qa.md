# QA phim H06 – Trả Góp

Bản dựng 31/12/2026, 58 cảnh máy, 157,6 giây, 4.728 khung hình. Trạng thái: **chờ chủ kênh xem và duyệt, chưa đăng.**

Bản xem đầy đủ: [Actions, mục Artifacts, tệp H06-ban-xem](https://github.com/thuexemayhanoi/hoathinh/actions/runs/52984569833), giữ tới 31/03/2027.

Hai phần dưới đây tách riêng. Phần 1 do máy đo. Phần 2 do Claude xem hình rồi chấm. Máy đo đạt không có nghĩa là phim hay.

## 1. Kỹ thuật (máy đo, `phim/may/qa.py`)

| Mục | Kết quả | Yêu cầu | |
|---|---|---|---|
| Khung hình | 1080×1920, 30 khung/giây, H.264 | như vậy | Đạt |
| Độ dài | hình 157,60 giây, tiếng 157,60 giây | lệch dưới 0,06 | Đạt |
| Âm lượng | -14,0 LUFS | -14 ± 0,5 | Đạt |
| Đỉnh thật | -2,0 dBTP | không quá -1 | Đạt |
| Đoạn đứng hình trên 0,3 giây | 0 | 0 | Đạt |
| Cảnh gần như ảnh tĩnh | 0 trên 58 | 0 | Đạt |
| Điểm cắt lệch khung, khung đen | 0 và 0 | 0 | Đạt |
| Khẩu hình so với giọng | lệch 10 ms, tương quan 0,57 | dưới 60 ms, trên 0,45 | Đạt |
| Giọng TH-001 | lệch 4 ms so với `loi.mp3`, chỉ chỉnh âm lượng chung | giữ nguyên | Đạt |
| Giọng to hơn nhạc và tiếng động | 10,8 dB lúc có lời | từ 9 | Đạt |
| Phụ đề | 103 cụm, trùng từng chữ với kịch bản | trùng 100% | Đạt |

Số đo từng cảnh ở [qa-may.json](qa-may.json).

## 2. Thẩm mỹ (Claude chấm, thang 10, mục tiêu từ 7)

Cách xem: xem lại toàn phim bằng dải khung hình khoảng 2 đến 3 khung mỗi giây, xem dày 10 đến 20 khung mỗi giây ở đoạn khẩu hình, đoạn giật túi và đoạn quảng cáo, phóng to khung 1080p ở các cận mặt. Chưa xem liền mạch như khán giả.

| Hạng mục | Điểm | Vì sao |
|---|---|---|
| Hình ảnh | 7,8 | Màu và ánh sáng rõ từng nơi chốn, mặt dễ đọc trên điện thoại. Cảnh đêm nhiều tím, vài chỗ mặt còn tối. |
| Chuyển động | 7,3 | Đi, chạy, bay, xuống tấn, ngồi, cầm, trao đồ đều có chuyển động thật, tóc, khăn và áo choàng có trễ. Tay ngón khối nên cầm đồ còn cứng, người qua đường diễn ít. |
| Khẩu hình | 7,3 | Miệng khớp tiếng, có tròn môi, bẹt môi, ngậm môi. Miệng ghép từ ô vuông nên không mịn. |
| Tính liên tục | 7,6 | Tờ 20 nghìn thò túi áo từ cảnh 1 tới lúc rút ra, dòng chữ bé tí, nửa con mực, kẹp tóc lá đều nối đúng. |
| Nội dung và hài | 8,0 | Đủ 51 câu và các chi tiết hình trong kịch bản. Hay nhất: màn quảng cáo mì, cướp xem hết quảng cáo, 26 + 60 = 86, thẻ phá phố, mèo đeo kính râm. |
| Âm thanh | chưa chấm | Claude không nghe được, chỉ đo. Cần chủ kênh nghe: nhạc có hợp không, tiếng báo lỗi có chói không. |

Trung bình 5 mục đã chấm: **7,6**. Đạt mục tiêu 7, còn thiếu điểm nghe.

## Đã sửa sau các vòng xem

- Mặt gốc nằm dưới mặt cử động làm Thu Hà lúc nào cũng như đang cười: đã bỏ, từ đó biểu cảm mới đúng.
- Tóc dài đâm qua mắt khi bay sát đất; miệng mếu vẽ ngược; tay che mặt lúc trao tiền.
- Bảng nợ, bảng số, chữ bị cắt mép hoặc đè phụ đề; thước độ cao không khớp số tiền.
- Màn quảng cáo cháy màu và che mặt; bố mẹ quay lưng ở bữa cơm; chấm laze không thấy.
- Bảng trên nhà giữa phố trống trơn: thay bằng quảng cáo của phố Vận Công, đổi theo từng đoạn.
- Thiếu chi tiết trong kịch bản: chị bán hàng lấy tay che dòng chữ, hai cái bóng giống nhau trên tường, đôi đũa rơi.

## Chỗ còn yếu, biết mà chưa sửa

1. Cảnh cả nhà xem chấm laze quay từ sau lưng nên không thấy mặt.
2. Đoạn đêm từ 1:13 tới 2:12 tông tím hơi đều.
3. Người dân ở cảnh trời tối sầm gần như chỉ đứng nhìn lên.
4. Tiếng động đều là tiếng tổng hợp, chưa có ai nghe duyệt.
