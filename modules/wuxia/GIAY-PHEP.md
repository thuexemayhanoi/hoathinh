# Audit và giấy phép

Kiểm ngày 01/01/2027. Các kho nguồn chỉ được đọc, không kho nào bị sửa.

## Công nghệ ngoài

| Tên | Bản | Giấy phép | Dùng vào việc gì | Nằm trong kho? |
|---|---|---|---|---|
| [Ink](https://github.com/inkle/ink) | inkjs 2.4.1, đối chiếu inklecate chính thức | MIT | Kịch bản chính | npm |
| [Yarn Spinner](https://github.com/YarnSpinnerTool/YarnSpinner) | 3.3.2 (.NET), chạy trong Node bằng yarn-bound 0.5.5 | MIT, ISC | Kịch bản kiểu nút | npm; mã C# gọi bản chính thức ở `cong-cu/yarn-chinh-thuc` |
| three.js | 0.187 | MIT | Engine hình chính | dùng chung `nhan-vat/kho` |
| FFmpeg | bản của máy | LGPL/GPL | Mã hóa, ghép, phụ đề | không, gọi như chương trình ngoài |
| HyperFrames | 0.10.84 | Apache-2.0 | Thẻ chữ mở, kết | npm, tùy chọn |
| VieNeu-TTS v3 Turbo | theo `giong/` | Apache-2.0 | Giọng | không |
| Godot | 4.7.1 | MIT | Kiểm nạp GLB | không, tùy chọn |
| Blender (bpy) | 5.3.1 | GPL-3 | Render ảnh bìa từ GLB | không, tùy chọn, chạy tiến trình riêng |
| Nét 58 chữ Hán trên cờ, câu đối | Noto Serif CJK TC Bold | OFL 1.1 | Cờ hiệu, biển, hình xăm Sát Thát | có, ở `hinh/chu-han.json` |
| Chữ Charm, Be Vietnam Pro | | OFL 1.1 | Chữ trên hình | có, kèm giấy phép |

Kết quả đối chiếu: cùng một truyện viết bằng Ink và bằng Yarn cho ra cùng danh sách việc; bản JS và bản chính thức cho kết quả giống nhau (`npm run thu`).

## Tài sản lấy từ các kho cùng chủ

| Kho | Audit thấy | Xử lý |
|---|---|---|
| hoathinh (kho này) | Khẩu hình, âm thanh, phụ đề, Chrome không giao diện, giọng | Gọi thẳng `phim/may/khau_hinh.py`, `trinh-duyet.mjs`, `giong/doc.py`; không sửa |
| youtube-phimtruong, mayngusac, linhthu | Bộ dựng bối cảnh 3D cổ trang (cùng một mã, linhthu mới nhất) | Lấy 38 bối cảnh và phần lõi vào `canh/nguon/`, ghi mã commit, thêm hai file bị thiếu |
| youtube-phimtruong | Chuyển động bắt từ người thật (100STYLE CC BY 4.0, CMU cấm bán lại) | **Không lấy**: điều kiện giấy phép vướng khi kiếm tiền, và nhân vật dùng khung khác |
| youtube-phimtruong | Ảnh kiểu chụp nhân vật cổ trang | **Không lấy**: khác phong cách, dễ bị xem là người thật |
| stickman-studio, kythu | Cách mô tả đòn bằng khóa thế, cách trộn tiếng | Học ý tưởng, viết lại |
| bi-video, bong, video-youtube, ai-film-production-studio, vutru | Phim thiếu nhi, dựng 2D, tài liệu | Không có phần hợp |

Bối cảnh gốc: `linhthu` commit `02779d91`, `mayngusac` `3ec4aa01`, `youtube-phimtruong` `e85c0dec`.

## Thứ cố ý không cài

- Engine vật lý, hệ ECS, thư viện hạt riêng: trùng với phần đã viết, làm kho nặng thêm.
- Unity, Unreal, máy sinh video AI: cần card đồ họa hoặc trả phí.
- Model động tác từ chữ: cần card đồ họa, giấy phép dữ liệu không rõ.

## Bản quyền nội dung

Nhân vật, môn phái, tên chiêu, địa danh, cốt truyện tự đặt. 24 tên nghe giống tác phẩm có sẵn đã được đổi trong lúc audit. Nhạc và tiếng động tổng hợp bằng công thức, không dùng bản ghi hay mẫu. Việc này giảm rủi ro chứ không phải ý kiến pháp lý.
