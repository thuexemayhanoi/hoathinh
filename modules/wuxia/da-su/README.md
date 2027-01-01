# Dã sử kiếm hiệp · kho dựng 53 phim

Kho nhân vật và tài sản cho 53 phim chống giặc phương Bắc, từ An Dương Vương tới Tây Sơn. Chưa quay phim nào: đây là phim trường.

| Loại | Có trong kho | Lượt dùng trong 53 phim |
|---|---|---|
| Nhân vật có tên | 229 | 292 |
| Bộ trang phục (lính, quan, dân từng triều) | 70 | 213 |
| Bối cảnh 3D | 58, trong đó 15 bối cảnh sử Việt mới | 398 |
| Thú: ngựa, voi, chó, hổ, trâu, cá, rồng, rùa | 8 | 90 |
| Thuyền | 9 | 98 |
| Đám quân: 18 phe, 14 loại quân | 252 cách ghép | 228 |
| Đồ vật đặt cảnh và vật cầm tay | 114 | 434 |

Một món làm một lần, nhiều phim dùng chung. Từng phim cần gì: tab "53 phim cần gì" trong [MASTER-MATRIX.xlsx](../MASTER-MATRIX.xlsx), hoặc [phim.txt](phim.txt).

## Các file

| File | Chứa gì |
|---|---|
| `nhan-vat.txt` | 229 người, mỗi dòng một người: trang phục, mặt, đồ cầm, giọng, tính cách, có thật hay hư cấu, ở phim nào |
| `phim.txt` | 53 phim, mỗi dòng một phim: cảnh, quân, thú, thuyền, đồ vật, động tác, kỹ xảo, tiếng, nhạc |
| `bo-do.js`, `khuon-mat.js` | 70 bộ đồ, 36 khuôn mặt |
| `canh-thu/` | Ba cảnh thử: sông nước (CS01), trận bộ và triều đình (CS02), đấu trên lâu thuyền và trận voi (CS03) |
| `thu/` | 30 giây mở màn phim 1 (D07) và cảnh thử bàn tay nhặt, đặt, trao, chạm (TAY) |

`node cong-cu/tai-san.mjs` đối chiếu 53 phim với kho, báo món thiếu, món trùng, món bỏ không.

## Luật nội dung

- Người được thờ (Hưng Đạo vương, Ngô Quyền, Lê Lợi, Quang Trung, Hai Bà Trưng, Lê Chân, Bát Nàn, Phùng Hưng…): đánh bằng binh khí thật và mưu, không chưởng, không phép.
- Hiệp khách hư cấu được dùng khinh công. Đoạn hư cấu, truyền thuyết phải gắn nhãn trong phim.
- Không dựng cảnh hành hình, tự vẫn, tra tấn. Gọi đối phương theo triều đại, có cả người phương Bắc tử tế.
- Trang phục, thuyền, binh khí dựng theo hướng gợi thời đại cho hoạt hình, **chưa phải phục dựng khảo cổ**.
