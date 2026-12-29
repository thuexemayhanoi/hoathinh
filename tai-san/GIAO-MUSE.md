# Giao việc cho Muse: 901 món tài sản kênh Thu Hà

Đọc file này trước khi viết dòng mã nào. Danh sách món nằm ở `tai-san/tai-san.json` (cho máy) và `tai-san/tai-san.xlsx` (cho người), hai bản giống nhau. Mẫu đã chạy được ở `tai-san/MAU.md`.

## Cách nộp
- Mỗi món là **một file chữ** ở đúng đường dẫn trong cột "File phải tạo". Hình là mã `.js`, tiếng là mã `.py`.
- Không nộp ảnh, mp3, wav, glb. Hình ghép từ khối bằng `new K()`, tiếng tính bằng numpy.
- Làm trên nhánh `muse-tai-san`. Chỉ được tạo hoặc sửa: `tai-san/kho/**`, `tai-san/qa.json`, `tai-san/nhat-ky.md`. Không sửa file khác, không đẩy vào `main`, không force push.
- Làm lần lượt lô 1 đến lô 31 (cột "Lô"). Xong lô nào đẩy lô đó.

## Máy chấm
```
cd nhan-vat/kho && npm install && cd ../..      # một lần, cần Node 20 trở lên
node tai-san/kiem.mjs                           # chấm mọi món hình; node tai-san/kiem.mjs DN chấm một nhóm
python3 tai-san/kiem_tieng.py                   # chấm mọi món tiếng, cần numpy
python3 tai-san/xem.py xem.jpg DN001 DN002      # xem hình, cần Chrome, playwright, pillow. Không đẩy ảnh này lên
```
- Máy bắt: sai mã, sai tên, quá cỡ, ít màu, ngẫu nhiên, thiếu khớp, gối gập ngược, giật, chỗ đứng bị chắn, trang phục hở, vỡ tiếng, **chép lại món khác** (giống quá 82%).
- Không được sửa máy chấm hay `chuan.json` để cho đạt.
- Máy không chạy được Node hoặc Python thì cứ đẩy lên nhánh, GitHub tự chấm ở tab Actions, mục "Chấm tài sản".

## Chuẩn hình
- 1 đơn vị trong `K` = 1 khối. Thu Hà cao 58 khối, tức 1 mét ngoài đời khoảng 36 khối. Đồ vật phải đúng tỉ lệ với cô ấy: ghế cao 16–18, bàn ăn 24–27, cửa 76–80, xe máy dài 66–72.
- `new K()` là lưới khối. `k.hop(x0,x1,y0,y1,z0,z1,màu)` tô hộp. `k.cot(y0,y1,rộng,sâu,màu,độ vuông,cx,cz)` tô cột bo góc, rộng và sâu có thể là hàm của y. `k.set(x,y,z,màu)` tô một khối. Màu có thể là hàm `(x,y,z)=>'#rrggbb'`. `k.ra({s,rung,phat})` ra lưới 3D: `s` là cỡ khối, `phat:1` là tự sáng.
- Mặt trước quay về +z. Đáy ở y=0. Đồ bay thì ghi `lo:true`.
- Nhà, phố, phòng: để trống mặt trước cho máy quay. Đồ to dùng `s:2` hoặc `s:3` cho nhẹ. Chừa chỗ đứng 16×10 khối cho mỗi người ở `cho`.
- Màu ấm, tươi, có sọc hoặc đốm nhẹ bằng hàm màu cho đỡ phẳng. Khăn sông luôn `#159a97` và `#a6efe4`, lá thu luôn `#f2621b` và `#ffa02c`.
- Bối cảnh Việt Nam: tường vàng, cửa chớp xanh, ghế nhựa đỏ, biển hiệu, dây điện, chậu cây. Chữ trên biển thì vẽ thành vạch màu, không cần đọc được.
- Người: dùng `hop`, `tay`, `chan`, `noi` trong `nhan-vat/kho/dan.js`, kết thúc bằng `gomTren(G)`. Mỗi người khác nhau ít nhất 3 thứ: tóc, áo, dáng người, tuổi, đồ đội đầu.
- **Mọi nhân vật chính là người lớn, trang phục kín đáo.** Bộ nào của Thu Hà cũng có khăn sông.

## Chuẩn động tác
- Có lấy đà, quá đà rồi về. Đừng cho mọi khớp chạy cùng một nhịp. Đầu và khuỷu trễ hơn thân một chút.
- Góc là radian. Tay, chân: x âm là đưa ra trước. Khuỷu: x âm là gập. Gối: x dương là gập.
- `goc.p` tính bằng khối. Ngồi ghế thì hạ người khoảng 11 khối, hông gập -1.5, gối gập 1.5.

## Chuẩn tiếng và nhạc
- Chỉ numpy và math. Không dùng mẫu âm thanh hay giai điệu của ai. Ngẫu nhiên phải có hạt giống.
- Đỉnh dưới 0.95. Tiếng ngắn tắt dần về 0. Nền và nhạc phải nối đầu đuôi êm.
- Nhạc: có giai điệu, bè trầm và nhịp riêng cho từng bài, không phải một bài đổi cao độ.
- Tiếng cần giọng người thật (cười, suỵt, reo hò) mà làm không ra thì đừng cố: ghi vào nhật ký mục "CHỜ GIỌNG".

## Không được
- Không tên, nhân vật, quái vật, đồ vật, logo của Minecraft, Roblox hay phim, truyện, game nào khác. Không mặt người thật. Không nhãn hiệu thật.
- Không nộp món giữ chỗ kiểu một cục khối trơn mang tên món. Nhìn hình không đoán được tên món là chưa đạt.
- Không ghi "đạt" khi chưa chạy máy chấm.

## Tự chấm điểm trước khi đẩy
Mỗi món tự cho điểm 1–10 theo bốn câu: nhìn có nhận ra ngay không, có chi tiết riêng không, màu có đẹp không, có hợp phim không. Dưới 7 thì làm lại.

## Nhật ký
Mỗi lô thêm một dòng vào `tai-san/nhat-ky.md`:
`| Lô | Số món | Đạt máy | Điểm tự chấm thấp nhất | Mã phải làm lại hoặc chờ | Commit |`
