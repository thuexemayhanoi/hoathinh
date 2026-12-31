// Mẫu Ink: rẽ nhánh theo lựa chọn và biến số, tag thành tham số đạo diễn
VAR an_oan = 0
-> Start
=== Start ===
@canh T01 ngay/goc/ngay ten="Rừng trúc" phu="Giờ Mùi"
@dat LAM 0.9 0 -90
@dat HAC -0.9 0 90
LAM (lanh): Đường này chỉ một người qua được.
HAC: Vậy ngươi lùi hay ta lùi?
 * [Lùi] LAM (cuoimim): Ta lùi. Trúc còn dài, đi đâu mà vội. # nhe
   ~ an_oan = an_oan - 1
   -> Ket
 * [Rút kiếm] LAM (quyet): Ngươi lùi.
   ~ an_oan = an_oan + 2
   @danh LAM HAC ket=LAM muc=12
   -> Ket
=== Ket ===
{ an_oan > 0: HAC (dau): Món này ta ghi sổ. | HAC (cuoi): Hiếm người biết lùi. }
-> END
