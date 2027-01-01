---
name: phim-kiem-hiep
description: Viết, dựng và kiểm phim hoạt hình kiếm hiệp vũ trụ Chín Bến bằng module modules/wuxia của repo hoathinh. Dùng khi cần làm tập mới, sửa phân cảnh, thêm chiêu thức, kỹ xảo, nhân vật, bối cảnh, thu lại lời, hoặc quay phim trên GitHub.
---

# Làm phim kiếm hiệp

Đọc trước: `AGENTS.md` của kho, `modules/wuxia/TAI-LIEU.md` (cú pháp kịch bản), `modules/wuxia/vu-tru/the-gioi.md` (năm luật của đèn).

## Làm một tập mới

1. `node wuxia.mjs nhap KBxxx` lấy bản nháp. Tạo `phim/Pxx/` gồm `kich-ban.ink` và `cau-hinh.json` từ đó, đặt `"kyUcTruoc"` là tập trước.
2. Viết thoại vào các dòng `// VIẾT`. Câu ngắn, nói lệch điều nhân vật đang nghĩ. Câu dưới 4 chữ máy đọc dễ hỏng: viết 5 chữ trở lên.
3. `node wuxia.mjs lam Pxx --khong-loi --den daodien`: xem thời lượng, trận nào thắng, cảnh báo. Đích 8–20 phút.
4. Xem bảng phân cảnh trước khi quay (rẻ hơn quay thật nhiều lần):
   `node cong-cu/chup.mjs xem/thu-phim.js /tmp/a.jpg '{"tep":"/modules/wuxia/tam/Pxx/phim.json","n":1,"cot":8,"W":300,"H":169,"tu":0,"den":60}'`
   Soi: mất đầu, quay lưng, người chắn ống kính, máy trong tường, hai người lồng nhau, sương nuốt cảnh.
5. `--den giong` thu lời. Câu bị báo NGHE LẠI: chạy `am-thanh/nghe_lai.py`, vẫn sai thì sửa lời.
6. `--den soat`: phải gần 0 chỗ nhảy. Còn nhảy thì sửa trước, vì quay cả phim mất 1 đến 2 giờ máy GitHub.
7. Ghi mã phim vào dòng đầu `phim/quay.txt`, đẩy lên nhánh `wuxia/Pxx`, máy GitHub quay. Tải `Pxx-ban-xem`, xem hình thật rồi mới chấm `qa-xem.json`.
   Phim trên 15 phút: xem mục "Làm phim dài 30 đến 45 phút" trong TAI-LIEU.md (thu lời trên 20 máy, chia 40 khúc, ghép riêng).
8. `node wuxia.mjs xuat` cập nhật Master Matrix. Gộp vào `main` khi điểm từ 7.

## Làm phim dã sử (53 phim)

1. Mở `da-su/phim.txt`, lấy dòng của phim: cảnh, quân, thuyền, đồ vật đã tính sẵn. Vai lấy ở `da-su/nhan-vat.txt`.
2. Khai vai bằng mã `DS…`, viết kịch bản theo mẫu `da-su/canh-thu/`. Lệnh `@thu`, `@thuyen`, `@quan`, `@keo`, `@cuoi`, `@len`, `@mon`, `@nhat`, `@buong`, `@trao`, `@voi` ở `TAI-LIEU.md`.
3. Cần món mới: tìm trong kho trước (tab "Kho dùng chung 53 phim"), thiếu thật mới làm thêm, ghi vào `phim.txt` rồi chạy `node cong-cu/tai-san.mjs`.
4. Giữ luật nội dung ở `da-su/README.md`: người được thờ không chưởng, không phép; gắn nhãn hư cấu, truyền thuyết.

## Luật

- Không báo đạt khi chưa xem video thật. Điểm máy và điểm thẩm mỹ là hai chuyện.
- Không sửa tay `MASTER-MATRIX.xlsx`, `thu-vien/do-don.json`, `thu-vien/qa.json`, `khau.json`, `ky-uc.json`.
- Không dùng tên người, phái, chiêu, cốt truyện của tiểu thuyết, phim, trò chơi khác. Tên mới: tra xem đã có ai dùng chưa.
- Nhân vật từ 18 tuổi, kín đáo, không máu me cận cảnh.
- Không dùng giọng TH-001. Không để tên giọng lọt vào lời, phụ đề, tiêu đề.
- Không đưa video vào git. Không đăng khi chủ kênh chưa duyệt. Đăng thì bật nhãn AI.
- Không dùng `tanh`, răng cưa thô hay chồng nốt trầm khi làm tiếng: phim sẽ rè. Luật ở mục "Tiếng sạch" của `TAI-LIEU.md`. Sửa `am-thanh/` xong phải chạy `npm run thu`.
- Sửa `hinh/`, `canh/`, `thu-vien/` làm mọi phân cảnh phải quay lại: gom việc sửa engine vào một lần.

## Thêm chiêu, kỹ xảo

Thêm dòng vào `thu-vien/*.txt` theo mẫu có sẵn → `node cong-cu/do-don.mjs` → `node cong-cu/kiem-thu-vien.mjs` → xem bảng khung → `--da-xem`. Nối vào tuyệt kỹ ở `vu-tru/tuyet-ky.txt` (`tên:động tác:kỹ xảo:cảnh giới`). Cuối cùng `npm run thu`.
