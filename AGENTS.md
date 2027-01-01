# Luật của repo Thu Hà

## Khán giả
- Phim Thu Hà đăng ở kênh **Chuyện Linh Thú** (@chuyenlinhthu), chủ kênh chốt 01/01/2027. Không lập kênh riêng.
- Kênh dành cho người trên 18 tuổi. Chuyện phim là chuyện người lớn: đi làm, lương, tiền nhà, họp lớp, bố mẹ.
- Khi đăng YouTube chọn "Không, nội dung này không dành cho trẻ em".
- Không cảnh nóng, không máu me. Trên 18 là về đề tài, không phải về hở hang.

## Nhân vật
- Thu Hà 24 tuổi, là nữ chính và là mặt của kênh. Phim nào cũng có Thu Hà.
- **Mọi nhân vật chính đều là người lớn.** Không trẻ hóa Thu Hà thành thiếu niên hay trẻ con. Trang phục luôn kín đáo. Khuôn mặt là thiết kế riêng, không lấy mặt người thật.
- Kiểu dựng: khối vuông nhỏ, đầu 13 khối trên thân cao 58 khối. Mắt, môi, hoa thêu dùng khối nửa cỡ.
- Đây là thiết kế riêng. Không dùng tên, nhân vật, quái vật, đồ vật, phông chữ hay logo của Minecraft, Roblox hoặc game nào khác, kể cả trong tựa, thẻ và thumbnail.
- Thu Hà tự kể chuyện của mình: xưng **"mình"**, chào khán giả là **"cả nhà"**. Tựa dùng "MÌNH", không dùng "BẠN".
- Hai dấu hiệu bộ đồ nào cũng phải có:
  - **Kẹp tóc lá thu cam** (Thu): vui thì xòe, buồn thì rũ, vận công thì dựng thẳng.
  - **Khăn sông màu xanh** (Hà): đổi cách quàng theo bộ đồ (quàng cổ, nơ, đai lưng, khăn tóc, áo choàng). Tung chưởng thì bay và phát sáng.
- Vai phụ: Mắm, Ớt (26), Sư phụ Nồi Cơm (70), Cô Chanh (45). Mỗi phim 1 vai phụ chính, tối đa 2.

## Giọng đọc (chủ kênh chốt 29/12/2026)
- Giọng chính: **TH-001** trong `giong/giong.json`. Mẫu chuẩn: `giong/mau/thu-ha-chot.mp3`. Không đổi giọng, cao độ, tốc độ nếu chủ kênh chưa duyệt.
- **Một giọng kể hết phim**, theo kiểu kênh Bống Đến Đây. Lời của Ớt, mẹ, Mắm, ác nhân do Thu Hà nhại lại trong ngoặc kép.
- Nhịp kể: câu lạ nhất ở giây đầu, thường là lời của vai khác. Rồi "Chào cả nhà, mình là Thu Hà!", nói luật trong một câu, rồi "Chuyện bắt đầu từ sáng".
- Câu ngắn, phần lớn dưới 15 chữ. Cứ hai, ba câu có một câu hụt hẫng buồn cười. Số đếm viết bằng chữ.
- Đọc lời: `giong/doc.py`. Câu nào máy báo NGHE LẠI thì sửa lời hoặc thu lại.
- Không dùng giọng Bông (Trúc Ly) hay giọng Bi cho Thu Hà. Khi đăng phải bật nhãn nội dung AI.

## Tài sản và tủ đồ
- Danh sách ở `tai-san/du-lieu.py`, chạy `python3 chu-de/dung.py` để ra JSON, MD và Excel.
- Muse dựng 901 món còn lại theo `tai-san/GIAO-MUSE.md`, trên nhánh `muse-tai-san`. Mỗi món một file trong `tai-san/kho/`.
- Chấm: `node tai-san/kiem.mjs`, `python3 tai-san/kiem_tieng.py`. Qua máy chấm chưa phải là đạt: phải xem hình bằng `tai-san/xem.py`, từ 7 điểm trở lên mới ghi mã vào `tai-san/duyet.json` rồi gộp vào `main`.
- Mọi người lớn dùng chung 10 khớp trong `KHOP`, đặt dáng bằng `dat(G,dáng)`.
- Bộ đồ, phụ kiện, đạo cụ riêng, phép riêng: dùng tối đa 2 phim. Một phòng trong nhà Thu Hà: tối đa 5 phim, mỗi lần đổi giờ, thời tiết hoặc góc máy.
- Bộ đồ, tóc, phụ kiện ngoài kho cắm vào bằng `thuHaKhoi({do:{...}, toc:{...}, pk:[{...}]})`.

## Chủ đề
- Sửa ở `chu-de/du-lieu.py`, chạy `python3 chu-de/dung.py`. Không sửa tay các file được dựng ra (`ma-tran.xlsx`, `chu-de.json`, `CHU-DE.md`, `tai-san.json`, `TAI-SAN.md`, `tai-san.xlsx`).
- Kênh này giữ mảng: chưởng lực, nội công, siêu năng lực, phép thuật. Luật đời thường kiểu "ở làng này…" là của Bi, phép biến đồ vật là của Bông.
- Trước khi thêm chủ đề: so với Bi, Bông, Stickman Goals và 50 chủ đề ở đây.
- H41 và H44 gần nhau về ý (lúc nào thì mạnh lên): đăng cách nhau ít nhất 10 phim.

## Mỗi phim
- **Video dọc 9:16, dài 2:30–2:55** (chủ kênh chốt 29/12/2026 cho đợt thử). Khoảng 50 câu, 680–780 chữ, câu dài nhất dưới 20 chữ. Độ dài tính theo lời đã thu, không đoán theo số chữ.
- Kịch bản ở `phim/<mã>/kich-ban.json`: mỗi câu có lời, khoảng nghỉ, hình, tiếng. Thu lời bằng `giong/doc.py loi`, rồi `python3 phim/dung.py <mã> <thư mục lời>` để ra bản đọc, phụ đề và mp3. Mẫu: `phim/H06`.
- Câu lạ nhất ở giây đầu, rồi chào, rồi nói luật trong một câu.
- Cài chi tiết nhỏ ở đầu phim, dùng lại ở trận cuối.
- Kết: ấm lòng trước, câu đùa lật ngược sau.
- Video dọc không bắt buộc có dữ kiện thật. Nếu có thì tra nguồn trước khi viết, không chắc thì bỏ.
- Nhạc tự sáng tác hoặc có giấy phép rõ ràng. H29 không dùng bài hát thiếu nhi có bản quyền.
- Không dạy đánh nhau, không dạy bấm huyệt thật, không người thật, không nhân vật hay tên chiêu của phim, truyện, game khác.

## Chống lặp
- YouTube không cho kiếm tiền với nội dung lặp khuôn, làm hàng loạt. Hai phim liền nhau phải khác nhóm, khác bối cảnh, khác bộ đồ, khác cách gỡ rối.
- Làm 5 phim thử trước. Chỉ làm đợt 2 khi chủ kênh đồng ý.

## Module kiếm hiệp (`modules/wuxia`)
- Vũ trụ riêng "Chín Bến", không dính tới Thu Hà: không cho Thu Hà vào phim kiếm hiệp, không dùng giọng TH-001 ở đó. Chưa chọn kênh đăng, chủ kênh quyết.
- Đọc `modules/wuxia/SKILL.md` trước khi làm. Cú pháp kịch bản ở `modules/wuxia/TAI-LIEU.md`.
- Các luật chung ở trên vẫn áp dụng: 18+, nhân vật chính đều là người lớn, trang phục kín, không máu me, tên và chiêu tự đặt, nhạc tự làm, nhãn AI, không đăng khi chưa duyệt.
- Kho 53 phim dã sử chống giặc phương Bắc ở `modules/wuxia/da-su/`: đọc `da-su/README.md` trước khi viết. Người được thờ không dùng chưởng, không phép thuật; hư cấu và truyền thuyết phải gắn nhãn. Món nào đã có trong kho thì dùng lại, không làm thêm bản thứ hai.
- Phim ngang 16:9, 8–20 phút, 24 khung/giây. Luật dọc 2:30–2:55 và "mỗi phim có Thu Hà" chỉ dành cho phim Thu Hà.
- Module được gọi `phim/may/khau_hinh.py`, `phim/may/trinh-duyet.mjs`, `giong/doc.py`, `nhan-vat/kho/node_modules`. Sửa mấy file này phải chạy lại `npm run thu` trong module.
- Không sửa tay: `MASTER-MATRIX.xlsx`, `thu-vien/do-don.json`, `thu-vien/qa.json`, `khau.json`, `ky-uc.json`, `qa-may.json`.
- Video không vào git. Bản xem lấy ở Actions, việc "Kiếm hiệp".
