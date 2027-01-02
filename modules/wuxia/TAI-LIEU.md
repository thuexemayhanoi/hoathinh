# Tài liệu kỹ thuật

## Đường đi của một phim

```
kich-ban.ink / .yarn ──► Story Engine ──► danh sách việc ──► thu lời + khẩu hình
        │                (Ink, Yarn)        (kich-ban.js)       (VieNeu-TTS, máy nghe lại)
        ▼
  Đạo diễn (dao-dien.js) ◄── Rule Engine (luat.js) ◄── ký ức các tập (ky-uc.js)
        │   gọi Combat Engine (giao-dau.js) → Behavior Tree cho từng nhân vật
        ▼
   phim.json: phân cảnh, thế đứng, động tác, máy quay, kỹ xảo, tiếng, chữ
        ▼
   quay.mjs: mỗi phân cảnh một file H.264 (three.js + Chrome, CPU), có rồi thì bỏ qua
        ▼
   tron.py nhạc + tiếng + lời −14 LUFS ──► FFmpeg ghép ──► SRT ──► qa.py đo máy ──► bảng khung để người xem chấm
```

## Các engine

| Engine | File | Làm gì |
|---|---|---|
| Story | `noi/ink.js`, `noi/yarn.js`, `kich-ban.js`, `nhap.js` | Chạy Ink hoặc Yarn Spinner, đổi từng dòng thành việc; dựng nháp từ đề cương |
| Rule | `luat.js`, `du-lieu/luat.json` | 9 cảnh giới, tương khắc, điều kiện dùng tuyệt kỹ, 16 luật giang hồ, luôn kèm lý do |
| Behavior Tree, Multi-Agent | `cay-hanh-vi.js` | Mỗi người một cây và một bảng đen; tính cách hung, thủ, xảo, tĩnh đổi xác suất chọn đòn |
| Combat | `giao-dau.js` | Thử 500 trận, giữ trận kịch tính nhất đúng kết cục; đặt khoảng cách theo tầm đòn đã đo; không cho hai người lồng vào nhau |
| Animation | `hinh/dien.js`, `hinh/nhan-vat/` | Khung xương tự dựng (bộ 2: 15 khớp mỗi bàn tay, cột sống 10 đốt, khóa chân), IK tay chân, nối động tác, tóc và áo mô phỏng 60 Hz, khẩu hình từng âm tiết, ánh mắt |
| Particle, VFX | `hinh/ky-xao.js` | 21 bộ phát ghép thành 186 hiệu ứng; khói bụi ăn theo ánh sáng cảnh |
| Vật diễn | `hinh/vat.js`, `thu.js`, `thuyen.js`, `quan.js`, `dong-co/vat-moc.js` | Thú, thuyền, đám quân tới hàng trăm người; người cưỡi, đứng trên sàn đi theo vật |
| Camera | `hinh/may-quay.js`, `khao-sat.js` | 51 kiểu máy; giữ trục 180°, né tường, né người chắn ống kính |
| Dựng | `noi/ffmpeg.js`, `noi/hyperframes.js` | Ghép, tiếng, phụ đề; thẻ chữ bằng HyperFrames |

Mọi công nghệ ngoài đi qua `dong-co/noi/` với cùng một kiểu `{ ten, giayPhep, sanSang(), lam(viec, o) }`. Thay hay bỏ một thứ chỉ sửa một file.

## Viết kịch bản

Một thư mục có `kich-ban.ink` (hoặc `.yarn`) và `cau-hinh.json` (khai vai: mã nhân vật và giọng). Rẽ nhánh, biến, nút truyện dùng cú pháp Ink hoặc Yarn bình thường. Mỗi dòng nội dung là một trong các kiểu:

| Dòng | Nghĩa |
|---|---|
| `DANG (binh voi=YEN CM005): Không.` | Lời thoại. Trong ngoặc: nét mặt, nói với ai, máy quay, động tác, `nghi=.3` nghỉ sau câu, `-` không ra bộ |
| `KE (hinh=CM007:DANG,CM001): …` | Lời kể kèm hình minh họa |
| `KE (hinh=CM002:TH1:1:xa24_cao5_goc-40): …` | Như trên, thêm tỉ lệ thời lượng và chỉnh máy cho từng hình (thuyền to cần `xa` lớn) |
| `@canh T03 trongnha/goc/phong ten="…" phu="…" am=lua,dong nhac=tinh vfx=MT005*0.5` | Đổi bối cảnh: mã / bảng màu / giờ / sắc. `chuyen=cat` cắt thẳng, `muc=.5` hồi tưởng tranh mực, `san=x,z,yaw,r` đổi chỗ đứng |
| `@dat DANG .85 0 -90 the=SH001 net=lanh vkR=kiem vkL=den` | Đặt người: x (phải +), z (gần máy +), hướng nhìn, thế đứng, nét mặt, đồ cầm hai tay |
| `@di DANG -1.6 0 kieu=chay s=2` | Đi: `di`, `diCham`, `chay`, `luot`, hoặc `dt=KC008` để bay. `cat=1.6` cắt trước khi dừng |
| `@may CM037 A B s=2.4 dt=A:GD088,B:GD074 vfx=VC098@.15:A.tayR*.7 tieng=.15:trungdon` | Một cú máy không lời. `ghi=xa:6,cao:.4` chỉnh máy; kỹ xảo bay tới một điểm trên sân thì ghi `VC001@.6:A.nguc>-.3;-2.9`; `ve=SH001` là dáng đứng sau khi động tác xong (không ghi thì về dáng `the=` của `@dat`) |
| `@danh DANG TONG ket=DANG muc=20 seed=3` | Trận tự động. `muc` giây, `bac=` `mau=` chỉnh lực, `thang=1` giữ trục |
| `@hon A:B,C:D muc=10` | Hỗn chiến nhiều cặp cùng lúc |
| `@do ban 0 .3` | Đồ vật: `ban`, `banviet`, `ghe`, `vo`, `dan`, `da` (tảng đá), `truc` (khóm trúc sống). `cat=1.2` là giây bị phá tính từ dòng này: trúc đổ theo vết chém và nằm lại tới hết cảnh, đồ khác biến mất đúng lúc mảnh vỡ của kỹ xảo văng ra. Người ngồi ghế tự có ghế |
| `@thu NG1 ngua -7 -3 90 long=bach giap=da` | Thú: `ngua` `voi` `cho` `ho` `trau` `rong` `rua` `ca`. Sau mã là loại, x, z, hướng |
| `@thuyen TH1 chien -5 -9 80 co=tran cheo=.5` | Thuyền: `nan` `docmoc` `than` `chien` `tuan` `buom` `luong` `soai` `be`. `cheo` là nhịp chèo mỗi giây |
| `@quan Q1 tran giao 0 -2 0 n=40 hang=5 dang=di` | Đám quân: phe rồi loại (`giao` `dao` `khien` `cung` `no` `co` `duoc` `cuoc` `tay` `cheo` `ky` `kycung` `voi` `cho`). `dang`: `dung` `di` `xong` `danh` `ban` `reo` `quy` `cheo`. `doi=dam` đứng lộn xộn, `doc` hàng dọc, `vong` vây tròn. `tren=TH1` đứng trên thuyền |
| `@keo NG1 9 -2 s=4.5 dang=phi` | Cho thú, thuyền, quân đi tới chỗ mới trong `s` giây, `tre=` đợi trước khi đi. Máy quay người đang cưỡi hay đứng trên thuyền tự đi theo; muốn máy đứng yên thì `ghi=dung:1` |
| `@danh` trên thuyền | Hai người cùng `@len` một thuyền thì trận đấu tự nằm dọc sàn trống, không ai bước ra ngoài mạn. `truc=0` để đấu ngang thuyền |
| `@cuoi LAM NG1` · `@len LAM TH1 0 5 0` · `@xuong LAM 2 1 90` | Cưỡi thú (`cho=1,2,3` là chỗ trên bành voi) · đứng trên sàn thuyền, tọa độ tính theo thuyền, `@di` và `@danh` vẫn dùng được · xuống đất |
| `@chim TH1 s=9` · `@nga Q3 den=.6 s=3` | Thuyền chìm dần · số quân ngã (0 đến 1) |
| `@do ban 0 0 id=B1` rồi `@mon M1 chen tai=B1:-.16;.14` | Để một món nằm yên: trên đồ vật `B1` (lệch x;z) hoặc `tai=x;z;cao`. `nam=1` là nằm ngang |
| `@nhat HD M1 va=.8` · `@buong HD tai=B1:-.2;.2` | Nhặt lên · đặt xuống, diễn trong cú máy kế tiếp. `tre=` đợi, `va=` giây với tới nơi, `tay=L` đổi tay |
| `@trao HD SU` · `@voi HD SU.vaiR giu=1.1` | Trao món đang cầm · đặt tay lên `vaiL vaiR tayL tayR lung nguc dau` của người khác |
| `@the the-tap TEN="…" PHU="…"` | Thẻ chữ HyperFrames |
| `@chu`, `@nhac`, `@tieng`, `@ra`, `@net`, `@nho` | Chữ trên hình, đổi nhạc, tiếng, cho người ra, đổi nét mặt, ghi ký ức |

Đồ vật cổ sử cho `@do` (trống trận, ngai, sa bàn, cọc gỗ, súng thần cơ…): danh sách ở `TEN_DO_SU` trong `hinh/do-vat-su.js`. Đặt nhân vật dã sử bằng mã `DS001`–`DS229`; lính, dân không tên bằng `QC:tranlinh:3:giao` (bộ đồ, số để đổi mặt, đồ cầm). Mẫu chạy được: `da-su/canh-thu/`.

Cách viết kỹ xảo: `VC099@.5:THAM.chan^1.2>DICH*.6` = mã, giây, gốc, lệch ra trước mặt 1,2 m, đích, cỡ.

## Bộ xương 2

Phim mới tự dùng bộ xương 2 (`"khung": 2` trong phim.json). Phim mẫu P01 và CL01–CL10 giữ bộ cũ nên hình không đổi. Muốn ép: `"khung": 1` hoặc `2` trong `cau-hinh.json`.

| Phần | File | Cách làm |
|---|---|---|
| Bàn tay 15 khớp | `hinh/nhan-vat/ban-tay.js` | 20 dáng tay; khi cầm đồ thì đo bề dày cán thật rồi khép từng đốt tới lúc chạm |
| Cột sống 10 đốt, giới hạn khớp | `hinh/nhan-vat/xuong2.js` | Thân uốn theo từng đốt; khuỷu, gối, cổ tay, cổ chân, thân, đầu không vượt tầm người thật |
| Gót, ức bàn chân, năm ngón | `xuong2.js` (`lanChan`, `LuoiChan`) | Chạm gót, lăn sang ức bàn chân, nhấc bằng ngón; đi giày thì giày gập ở ức bàn chân |
| Khóa chân | `xuong2.js` (`KhoaChan`) | Chân đã chạm đất thì đóng đinh tại chỗ, lệch quá thì bước lại một bước nhỏ; đứng trên thuyền, voi thì khóa theo sàn |
| Với, chạm, nhặt, đặt, trao | `hinh/nhan-vat/voi.js` | Người tự cúi, khuỵu gối vừa đủ; tay tới đúng điểm rồi món mới rời chỗ |
| Khẩu hình từng âm tiết | `dong-co/khau-am.js`, `hinh/nhan-vat/mat.js` | Tách tiếng thành phụ âm đầu, âm đệm, nguyên âm, âm cuối; mỗi phần một dáng môi, răng, lưỡi, hàm |

Tay buông mà đang cầm đồ thì kiếm, đao chúc mũi xuống bên người, giáo và đuốc dựng đứng, chén và mâm bưng ngang bụng. Nhặt, đặt, trao, vỗ vai tự có tiếng theo chất liệu sứ, sắt, gỗ; nhạc nhường chỗ lúc tay chạm đồ.

Đo lại: `xem/do-khop.js` (giới hạn khớp trên 408 động tác), `xem/do-truot.js` (chân trượt), `xem/can-tay.js` (sai số chạm), `xem/khau-hinh.js`. Cảnh thử: `da-su/thu/TAY`.

Chưa làm: cưỡi thú và đứng trên thuyền thì chưa nhặt, đặt đồ được; vải chưa lún khi bị tay chạm; ngón tay chưa tự dò theo món có hình lạ (bình, hộp), chỉ khít với cán tròn.

## Thư viện kỹ xảo

Mỗi mục một dòng chữ trong `thu-vien/*.txt`: `MÃ | tên | nhóm | giây | nguồn`. Phiên bản là mã băm của nguồn.

- Động tác viết bằng khóa thế: `0.52 cungsau R:chuong L:dansau xoay180 di.1 !vung !trung @nhanh` (giây, bộ chân, tay phải, tay trái, xoay, tiến, sự kiện, nhịp).
- Kỹ xảo ghép từ bộ phát: `vong` `cot` `hat` `khi` `set` `manh` `anh` `rong` `gai`…
- **Soát liền mạch** (`node wuxia.mjs lam <mã> --den soat`, tự chạy trong mỗi lần làm phim): chạy hết phim không vẽ hình, đo từng khung xem máy quay có giật và người có dịch chuyển tức thời không. Mọi đường máy đều được làm mượt hai chiều trước khi quay (`duongMay` trong `hinh/may-quay.js`); hai người đổi chỗ khi đang đánh thì máy vẫn đứng một phía trục.
- Sửa động tác xong chạy `node cong-cu/do-don.mjs` (đo lại tầm đòn) rồi `node cong-cu/kiem-thu-vien.mjs`. Lệnh sau chạy thật từng mục: khớp có giật không, chân có lún không, hiệu ứng có hiện không, máy có giữ được người trong khung không. Kết quả ở `thu-vien/qa.json`; mục nào đổi nguồn thì cột "người xem" tự về trống. Xem bảng khung bằng `node cong-cu/chup.mjs xem/thu-dt.js ra.jpg '{"tep":"giao-dau.txt","so":50}'` rồi chạy lại với `--da-xem`.

## Giữ nhân vật xuyên tập

`ky-uc.json` của mỗi phim lưu ngoại hình (mã băm), máu, nội lực, vết thương, điều đã biết, quan hệ hai chiều, nhật ký sự kiện. Tập sau khai `"kyUcTruoc": "P01"` trong `cau-hinh.json` thì máy nạp vào và báo khi: tạo hình bị đổi, người đã chết còn nói, nhân vật nói điều chưa biết.

## Giọng

Chín giọng trong `am-thanh/dan-giong.json`. Mỗi câu thu vài lần, máy nghe lại chọn bản đúng lời nhất. Câu bị nghi sai: `~/.vieneu-tts/venv/bin/python am-thanh/nghe_lai.py phim/P01` nghe lại bằng model lớn. Câu quá ngắn ("Từng là.") máy hay đọc hỏng, viết dài thêm vài chữ là hết.

## Tiếng sạch, không rè

Phim pilot bị rè vì năm chỗ, đã sửa ở gốc (01/01/2027). Viết thêm nhạc cụ, tiếng động hay khâu xử lý thì giữ các luật này:

| Chỗ sinh rè | Luật |
|---|---|
| Ép đỉnh bằng `tanh` ở giọng và nhạc, bộ hãm đỉnh cuối quá gắt | Giữ đỉnh bằng `dinh.ham()`. Không bẻ cong hay cắt ngọn sóng trên giọng, nhạc, bản trộn |
| Đệm trầm răng cưa 49–87 Hz, nốt xếp sát nhau | Dưới 200 Hz chỉ để một nốt gốc, nốt còn lại đưa lên cao. Đo bằng `dinh.chenh_rung()`, tiếng kéo dài từ 12 trở lên |
| Răng cưa thô sinh âm giả | Dùng `nhac_cu.rang()` |
| Gió, suối, mưa quá to | Gọi `tieng.nen()`, tự giữ nền nhỏ hơn lời 21–25 dB |
| Tiếng dế bật tắt gắt 24–34 lần mỗi giây | Rung nông, vào ra êm |

`npm run thu` kiểm các luật trên (`thu/am_thanh.py`). QA máy chặn phim nếu giọng hoặc bộ hãm đỉnh méo quá −30 dB, hoặc nền to hơn mức cho phép. P01 và các clip thử thu trước bản sửa nên chạy lại sẽ bị chặn: muốn dựng lại thì xóa `loi.opus`, `khau.json` của phim đó rồi chạy `lam` trên máy có bộ giọng.

Cảnh không có lời thì máy trộn kéo to nhiều nhất 9 dB. Trước đây cảnh chỉ có tiếng lửa bị kéo to 27 dB cho bằng lời, nghe thành tiếng ù ầm và hụt giật.

## Chạy tự động trên GitHub

`.github/workflows/wuxia.yml`: ghi mã phim vào dòng đầu `modules/wuxia/phim/quay.txt` rồi đẩy lên `main` hoặc nhánh `wuxia/…` là tự chạy; hoặc bấm Run workflow và nhập mã phim. Bước 1 kiểm thử engine, bước 2 chia 20 máy quay song song (giữ lại phân cảnh cũ), bước 3 ghép và đo. Bản xem nằm ở Artifacts 90 ngày. Không đăng đi đâu.

## Làm phim dài 30 đến 45 phút

Đi theo thứ tự này (phim mẫu: `phim/D07`, 37 phút, 452 câu, 785 phân cảnh):

1. Viết `kich-ban.txt` từng hồi, chạy `node wuxia.mjs lam <mã> --khong-loi --den daodien`, xem bảng hình rồi sửa. Trên thuyền tránh CM014, CM017, CM024, CM037 vì mạn thuyền che người. Người ngồi, quỳ, chèo, bị trói tự giữ dáng khi nói. Cảnh đêm thêm `hk=expo:1.28` cho rõ mặt. Cú nào máy tự chọn mà bị che thì thêm `doi=CM005` vào ngoặc của câu thoại: chỉ đổi riêng cú ấy, các cảnh sau giữ nguyên. Ghi thẳng `CM005` thì các cảnh sau có thể đổi theo. Trong trận đánh dùng `doiMay=7:CM037` (cú thứ 7 của trận).
2. Thu lời trên 20 máy GitHub: ghi mã vào dòng đầu `phim/thu-giong.txt`, đẩy lên (khoảng 30 phút). Tải các phần `loi-*` về `tam/kho-loi`, chạy `node wuxia.mjs lam <mã> --den giong` để đóng gói `loi.opus` và `khau.json`. Câu máy nghe sai trên 12% thì viết lại cho dễ đọc rồi thu riêng câu đó.
3. Chạy `--den soat` với lời thật (kết quả ghi vào `phim/<mã>/lien.json`, máy ghép khỏi soát lại), xem ảnh **từng phân cảnh** (mỗi cảnh một khung), rồi mới ghi mã vào `phim/quay.txt`. Bỏ bước xem ảnh là phải quay lại cả phim: bản 3 của D07 có cảnh mạn thuyền che kín, quân đứng trên mặt nước mà máy đo vẫn cho đạt.
4. Trộn tiếng, ghép lại mà không quay lại hình: dòng đầu `quay.txt` ghi `<MÃ> ghep=<số lượt chạy cũ>` (các khúc giữ 2 ngày). Phim có `khuc` trong cấu hình thì mỗi máy mã hóa bản cuối của một khúc (`node wuxia.mjs doan`), cảnh nào đổi sau khi đã quay thì quay bù đúng cảnh đó (miễn là không đụng `hinh/`, `canh/`, `thu-vien/`), bước ghép chỉ nối file, trộn tiếng và đo.
5. `python3 cong-cu/xuat-kem.py …` ghi bộ JSON để đăng: tiêu đề, mô tả có mốc chương thật, từ khóa, hashtag, metadata. Nguồn là `phim/<mã>/seo.json`.
6. `python3 cong-cu/giao.py <mã> <thư mục tải về>` đưa SRT, JPG, JSON vào [`giao/`](giao/README.md) với cùng một tên như file phim, rồi viết lại bảng tình trạng. MP4 không đưa vào git.

Cấu hình thêm trong `cau-hinh.json`: `khuc` (số khúc chia cho máy quay, mặc định 20), `phuDeTrongPhim: 0` (không nhét phụ đề vào MP4, chỉ xuất SRT), `loiKbps` (nén lời, mặc định 96).

**Mỗi máy quay xong khúc nào mã hóa luôn bản cuối của khúc ấy**, không xếp hàng lấy máy lần nữa. Đặt `khuc` 20 cho phim 30 phút: ít máy, mỗi máy chạy khoảng nửa giờ.

**Thu bù vài câu thì làm ngay tại máy đang làm việc** (`node wuxia.mjs lam <mã> --den giong`), câu đã có trong `tam/kho-loi` không thu lại.

**Hai phép soát trước khi quay, không vẽ hình nên chỉ mất vài phút:** `--den soat` đo máy quay giật, người vụt chỗ; `node cong-cu/do-che.mjs <mã>` bắn tia từ ống kính tới người đang được quay, báo cảnh nào bị cột, lều, mạn thuyền, buồm che hoặc người ra khỏi khung. Ảnh soát mỗi cảnh một khung không thấy được lỗi chỉ kéo dài nửa giây đầu cảnh.

**Đánh nhau trên thuyền:** người thua nên đứng phía cột buồm (số z nhỏ), người thắng đứng phía mũi, để lúc ngã thì nằm trên sàn chứ không văng ra ngoài mũi thuyền. Sàn ngắn mà máy báo người nhảy chỗ thì thêm `muot=1` vào `@danh`.

**Máy quay nhanh hơn 2,5 lần.** Máy GitHub vẽ bằng Mesa llvmpipe (gói `mesa-vulkan-drivers`, biến `CHROME_GL` trong `wuxia.yml`): đo cùng một đoạn phim được 0,82 đến 0,98 giây mỗi khung, cách cũ (SwiftShader) 2,1 đến 2,6 giây. Máy nào không có Mesa thì tự về cách cũ.

**Vài lựa chọn thêm trong kịch bản và cấu hình:**

- Vai phụ `QC:` ghi thêm sau mã bộ: `rau=khong`, `cao=`, `da=`, `tre=1` (trẻ em), `mat=DS…` (dùng khuôn mặt ấy). Chữ ghi sau thắng chữ ghi trước.
- `vkR=co:trang` cầm cờ trắng trơn.
- `@hon` nhận `doiMay=3:CM037` như `@danh`, đếm cú từ 1.
- Chỗ chật (trong hang, nhà giam, thành…) máy tự đổi góc quay xa CM039 thành CM037 để không lọt ra ngoài tường.

## Kiểm thử và QA

- `npm run thu`: 33 bài thử cho Ink, Yarn, luật, cây hành vi, trận đấu, ký ức, đạo diễn, 100 bản nháp, kho 53 phim dã sử, bộ xương 2, khẩu hình.
- `node cong-cu/tai-san.mjs`: 53 phim cần món nào, kho còn thiếu món nào.
- `qa.py` đo kỹ thuật: khung, nhịp, đứng hình, màn đen, cháy trắng, âm lượng, giọng có bị nhạc lấn không, phụ đề khớp lời.
- Điểm thẩm mỹ ghi riêng ở `qa-xem.json` sau khi xem hình của video thật. **Máy đạt không có nghĩa là phim đạt.**

## Khi có lỗi

| Thấy gì | Làm gì |
|---|---|
| `giọng: thiếu N câu` | Cài VieNeu-TTS, hoặc thêm `--khong-loi` để xem hình câm |
| `không trận nào kết A` | Chênh lực quá lớn: thêm `mau=A:120` hoặc `bac=A:6` |
| Người bị cắt khỏi khung, máy sau lưng | Đổi mã máy hoặc `ghi=goc:20`, xem lại bằng `xem/thu-phim.js` |
| Quay lại từ đầu dù chỉ sửa một chỗ | Sửa trong `hinh/`, `canh/`, `thu-vien/` đổi mã engine nên phải quay lại hết; sửa kịch bản thì chỉ quay cảnh đổi |
