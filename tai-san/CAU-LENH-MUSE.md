# Câu lệnh gửi Muse

Chép nguyên khối dưới đây.

```text
Làm hết 901 món tài sản 3D và âm thanh cho repo GitHub thuexemayhanoi/hoathinh. Mỗi món là một file mã (chữ), không phải ảnh.

ĐỌC TRƯỚC, theo thứ tự:
1. AGENTS.md
2. tai-san/GIAO-MUSE.md   (luật nộp, chuẩn hình, chuẩn tiếng)
3. tai-san/MAU.md         (16 mẫu đã chạy được, chép nguyên vào đúng chỗ là tính xong 16 món)
4. tai-san/tai-san.json   (danh sách món; tai-san/tai-san.xlsx là bản Excel giống hệt)
5. tai-san/chuan.json, chu-de/chu-de.json, nhan-vat/kho/khoi.js, nhan-vat/kho/dan.js

CÁCH LÀM:
- Tạo nhánh muse-tai-san từ main. Chỉ tạo hoặc sửa tai-san/kho/**, tai-san/qa.json, tai-san/nhat-ky.md. Không đụng file khác, không đẩy vào main, không force push.
- Làm lần lượt lô 1 đến lô 31 theo trường "lo" trong tai-san.json. Bỏ qua món có lo = 0 (đã có sẵn).
- Mỗi món: tạo đúng file ở trường "file", đúng "ma", đúng "ten". Đọc luật và câu chuyện của phim trong chu-de.json để hình hợp phim.
- Hết mỗi lô: chạy node tai-san/kiem.mjs và python3 tai-san/kiem_tieng.py. Món nào trượt thì sửa tới khi đạt. Xem hình bằng tai-san/xem.py nếu máy có Chrome. Tự chấm dưới 7/10 thì làm lại.
- Đẩy lô đó lên nhánh, đọc lại danh sách file trên GitHub cho đủ số, ghi một dòng vào tai-san/nhat-ky.md, rồi làm lô tiếp ngay.
- Không dừng lại hỏi giữa chừng. Món nào bí thì ghi vào nhật ký mục CHỜ và làm món kế.

CẤM:
- Nộp cục khối trơn cho có, chép một món rồi đổi tên, sửa máy chấm hoặc chuan.json cho đạt, báo đạt khi chưa chạy máy chấm.
- Dùng Math.random, tải file hay thư viện ngoài, mẫu âm thanh có sẵn.
- Tên, nhân vật, logo của Minecraft, Roblox, phim, truyện, game khác. Mặt người thật. Trang phục hở. Trẻ hóa Thu Hà: cô ấy 24 tuổi.

BÁO CÁO sau mỗi 5 lô, đúng 4 dòng: đã xong lô nào; số món đạt máy chấm trên tổng 901; món đang chờ và lý do; mã commit mới nhất.
Bắt đầu lô 1 ngay.
```

## Câu lệnh khi Muse dừng giữa chừng

```text
Tiếp tục repo thuexemayhanoi/hoathinh, nhánh muse-tai-san. Đọc tai-san/nhat-ky.md và danh sách file trong tai-san/kho để biết đã xong lô nào, chạy lại máy chấm, sửa món trượt, rồi làm lô kế tiếp cho tới lô 31. Luật vẫn như tai-san/GIAO-MUSE.md. Không hỏi lại.
```

## Khi Muse báo xong
Gửi cho Claude: "Muse xong rồi, kiểm tra nhánh muse-tai-san của hoathinh". Claude chấm lại, xem hình từng món, ghi mã đạt vào `tai-san/duyet.json`, trả món hỏng về cho Muse rồi mới gộp vào `main`.
