# Thu Hà

Kênh hoạt hình 3D hài viễn tưởng tiếng Việt. Nữ chính là Thu Hà, sống ở phố Vận Công: nơi ai cũng có nội công, phép thuật hay siêu năng lực, nên cái gì cũng phải có luật.

![Thu Hà](nhan-vat/anh/bang-thu-ha.jpg)

![Dàn nhân vật](nhan-vat/anh/dan-nhan-vat.jpg)

## Xem ở đâu

| Cần gì | Mở file |
|---|---|
| Đọc 50 chủ đề trên điện thoại | [chu-de/CHU-DE.md](chu-de/CHU-DE.md) |
| Ma trận đầy đủ, 6 tab | [chu-de/ma-tran.xlsx](chu-de/ma-tran.xlsx) |
| Luật làm phim của kênh | [AGENTS.md](AGENTS.md) |
| Ảnh nhân vật, avatar, thumbnail mẫu | [nhan-vat/anh](nhan-vat/anh) |
| Mã dựng nhân vật | [nhan-vat/kho](nhan-vat/kho) |

## Trạng thái

- Xong: 50 chủ đề, tạo hình 5 nhân vật, 6 biểu cảm Thu Hà.
- Chưa làm: kịch bản, giọng đọc, bối cảnh, nhân vật cử động, phim.
- Làm trước 5 phim thử: H01, H16, H26, H33, H44. Có số liệu rồi mới làm tiếp.

## Dựng lại

```
cd nhan-vat/kho && npm install && cd ../..
python3 nhan-vat/bang.py     # ảnh nhân vật (cần Google Chrome, playwright, pillow)
python3 chu-de/dung.py       # ma trận, sau khi sửa chu-de/du-lieu.py (cần openpyxl)
```
