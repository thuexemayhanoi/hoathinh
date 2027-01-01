# Thu Hà

Kênh hoạt hình 3D hài viễn tưởng tiếng Việt cho người trên 18 tuổi. Nữ chính là Thu Hà, 24 tuổi, sống ở phố Vận Công: nơi ai cũng có nội công, phép thuật hay siêu năng lực, nên cái gì cũng phải có luật.

![Thu Hà](nhan-vat/anh/bang-thu-ha.jpg)

![Tủ đồ](nhan-vat/anh/tu-do.jpg)

![Dàn nhân vật](nhan-vat/anh/dan-nhan-vat.jpg)

## Xem ở đâu

| Cần gì | Mở file |
|---|---|
| Đọc 50 chủ đề trên điện thoại | [chu-de/CHU-DE.md](chu-de/CHU-DE.md) |
| 940 món tài sản và tủ đồ từng phim | [tai-san/TAI-SAN.md](tai-san/TAI-SAN.md) |
| Ma trận đầy đủ, 9 tab | [chu-de/ma-tran.xlsx](chu-de/ma-tran.xlsx) |
| Excel giao việc cho Muse, 901 món chia 31 lô | [tai-san/tai-san.xlsx](tai-san/tai-san.xlsx) |
| Câu lệnh gửi Muse | [tai-san/CAU-LENH-MUSE.md](tai-san/CAU-LENH-MUSE.md) |
| Kịch bản phim thử đầu tiên: Trả Góp | [phim/H06/kich-ban.md](phim/H06/kich-ban.md) |
| Phim H06 đã dựng: báo cáo QA, chỗ còn yếu | [phim/H06/qa.md](phim/H06/qa.md) |
| Cách dựng phim, dùng lại cho phim khác | [phim/README.md](phim/README.md) |
| Giọng đọc của Thu Hà, có bản nghe mẫu | [giong](giong) |
| Luật làm phim của kênh | [AGENTS.md](AGENTS.md) |
| **Module phim kiếm hiệp tự động, vũ trụ Chín Bến** | [modules/wuxia](modules/wuxia/README.md) |
| Kho dựng 53 phim dã sử: 229 nhân vật, quân, thuyền, thú, bối cảnh | [modules/wuxia/da-su](modules/wuxia/da-su/README.md) |
| Master Matrix kiếm hiệp: nhân vật, môn phái, tuyệt kỹ, kịch bản | [modules/wuxia/MASTER-MATRIX.xlsx](modules/wuxia/MASTER-MATRIX.xlsx) |
| Ảnh nhân vật, avatar, thumbnail mẫu | [nhan-vat/anh](nhan-vat/anh) |
| Mã dựng nhân vật | [nhan-vat/kho](nhan-vat/kho) |

## Trạng thái

- Xong: 50 chủ đề, danh sách tài sản, 5 nhân vật, 7 nét mặt, 8 bộ đồ của Thu Hà (39 trên 940 món).
- Đã chốt: giọng đọc TH-001, Thu Hà tự kể và xưng "mình".
- Đã dựng xong bản đầu: H06, video dọc 1080×1920, 2 phút 38 giây. Chờ chủ kênh xem, chưa đăng.
- Đã có máy dựng phim 3D chạy CPU: nhân vật cử động, khẩu hình, nội công, máy quay, âm thanh, phụ đề (thư mục `phim/may`).
- Chưa làm: kịch bản và phim của 49 chủ đề còn lại.
- Làm trước 5 phim thử: H01, H16, H26, H33, H44. Có số liệu rồi mới làm tiếp.

## Dựng lại

```
cd nhan-vat/kho && npm install && cd ../..
python3 nhan-vat/bang.py     # ảnh nhân vật (cần Google Chrome, playwright, pillow)
python3 chu-de/dung.py       # ma trận và danh sách tài sản (cần openpyxl)
```
