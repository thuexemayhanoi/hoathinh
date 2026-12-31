// P01 · NGỌN ĐÈN KHÔNG NÓI DỐI — phim pilot của vũ trụ Chín Bến. Truyện, nhân vật, tên chiêu đều nguyên bản.
-> mai_ngoi

=== mai_ngoi ===
@canh T05 dem/goc/dem san=0,-3,84,3 am=gio,de nhac=cangthang vfx=MT005*0.5
@dat DANG 2.2 0 -90 vkL=den vkR=- the=SH001
@dat LINH 6.5 0 -90 vkR=- the=GD082
KE (CM001 nghi=.2): Đêm nay, cả thành Hoa Lưu đuổi bắt một người xách đèn.
@di DANG -1.6 0 kieu=chay s=2.0 ma=CM033
KE (hinh=CM051:DANG,CM020:DANG nghi=.3): Kẻ chạy trốn thường tắt đèn. Người này thì không.
@dat DANG 1.2 0 90 vkL=den net=lanh
@dat LINH 3.6 0 -90 net=gian
LINH (tucgian CM004): Ám Thự bắt người! Đặt đèn xuống!
DANG (binh CM005): Đặt xuống thì ai soi đường cho ngươi về?
@danh DANG LINH ket=DANG muc=12 mo=0 seed=11 het=1.0 thang=1 cach=2.8
@dat TONG -3.4 -.6 90 the=SH002 net=lanh vkR=-
@dat DANG .9 0 -90 the=SH001 vkR=- net=lanh
@ra LINH
@may CM014 TONG s=1.9 tieng=.1:gio
TONG (lanh CM005): Kỷ Đăng, người cuối cùng của Cô Đăng Phái. Đưa đèn cho ta, ta cho ngươi xuống bằng thang.
DANG (cuoimim CM005): Đa tạ. Ta quen xuống bằng đường khác.
@di DANG 3.4 .2 dt=KC014 s=1.1 ma=CM031 cao=-.4
@may CM006 TONG s=1.5 net=TONG:khinh
-> quan_chao

=== quan_chao ===
@canh T03 trongnha/goc/phong ten="Quán cháo Bà Tám" phu="Bến Sương · canh ba" am=phong,lua nhac=thanhthoi
@dat TAM -1.7 -1.3 60 the=SH005 vkR=-
@dat LAC -.9 .5 80 the=SH003 vkR=-
@dat DANG 2.6 1.2 -100 vkL=den vkR=- the=SH001
@di DANG .85 .3 yaw=-80 s=2.0 ma=CM002
TAM (nghi voi=DANG): Khách vào thì vào hẳn. Cửa mở mãi, gió lùa tắt bếp của ta.
DANG (am voi=TAM): Bà cho cháu bát cháo, và một chỗ ngồi khuất.
TAM (cuoimim voi=DANG): Người xách đèn mà đòi chỗ khuất. Lạ đời.
TAM (am voi=DANG CM005): Thực đơn có hai mươi món. Ta chỉ bán mười chín.
DANG (nghi voi=TAM CM010): Còn món thứ hai mươi?
TAM (cuoimim voi=DANG CM006): Chưa ai xứng ăn.
LAC (vui voi=DANG CM010): Đèn đẹp quá! Bán không? Ta trả bằng cả tấm lòng.
DANG (binh voi=LAC): Đèn này ai cầm cũng khổ.
LAC (cuoi voi=DANG CM005): Cho ta xem một chút thôi. Ta thề, xem xong trả ngay!
@dat DANG .85 .3 -80 vkL=denlongtat
@may CM051 DANG s=1.5 tieng=.05:tatden vfx=VC111@.05:DANG.den
TAM (ngac voi=DANG CM004): Sao, đèn hết dầu rồi à?
DANG (binh voi=TAM CM005): Không. Nó vừa nghe một câu nói dối.
LAC (so voi=DANG CM006): Đèn... mà nghe được?
DANG (cuoimim voi=LAC CM010): Nói thật thì nó cháy lại.
LAC (nguong voi=DANG CM006): Thật ra... ta định cầm rồi chạy.
@dat DANG .85 .3 -80 vkL=den
@may CM051 DANG s=1.4 tieng=.05:chayden
LAC (ngac voi=TAM CM005): Trời đất! Nhà ta mà có cái này thì vợ ta bỏ ta từ lâu rồi!
@dat YEN 1.9 -1.6 -40 the=SH002 vkR=-
YEN (lanh voi=DANG CM014): Cô Đăng Phái. Ta tìm ngươi ba năm.
@dat DANG .85 .3 140 vkL=den
DANG (binh voi=YEN CM010): Ba năm? Ta mới nổi tiếng từ tối nay thôi.
YEN (gian voi=DANG CM006 nghi=.1): Ba năm trước, sư phụ ta chết trên mặt hồ băng.
-> ho_bang

=== ho_bang ===
@canh I08 tuyet/ngay/tuyet muc=.55 am=gio nhac=huyenbi vfx=MT003 chuyen=cat
@dat NGUYET 1.4 0 -90 vkR=kiem
@dat MATNA -1.4 0 90 vkR=dao
@danh NGUYET MATNA ket=MATNA muc=9 mo=0 seed=4 het=1.2 the=NGUYET:GD077 bac=MATNA:7 mau=NGUYET:60
YEN_KE: Cạnh người có một vết sáp đèn. Cả giang hồ, chỉ phái ngươi còn thắp thứ sáp ấy.
-> quan_chao_2

=== quan_chao_2 ===
@canh T03 trongnha/goc/phong am=phong,lua nhac=cangthang chuyen=cat
@dat TAM -1.7 -1.3 60 the=SH005 net=nghi vkR=-
@dat LAC -.9 .5 80 the=SH045 net=so vkR=-
@dat DANG .85 .3 140 vkL=den vkR=- the=SH001
@dat YEN 1.9 -1.6 -40 the=SH002 vkR=-
DANG (buon voi=YEN CM005): Ta có tới hồ băng đêm đó. Nhưng ta tới muộn.
YEN (khinh voi=DANG CM010): Kẻ nào cầm kiếm cũng nói câu ấy.
LAC (nghi voi=YEN CM004): Sao không hỏi thẳng cái đèn? Vừa rồi nó bắt ta khai sạch.
YEN (lanh voi=LAC CM005): Đèn của hắn, thì nó theo hắn.
DANG (nghi voi=YEN CM005): Vậy cô muốn hỏi, hay muốn đánh?
YEN (quyet voi=DANG CM006): Đánh trước. Người sắp chết thường nói thật hơn.
TAM (tucgian voi=YEN CM004 SH018): Ra rừng trúc mà đánh! Bàn ghế của ta mới đóng hôm kia!
-> rung_truc

=== rung_truc ===
@canh T01 dem/dem/dem ten="Rừng trúc Lục Khê" phu="Cuối canh ba" am=gio,de nhac=giaodau vfx=MT011
@dat DANG 1.7 0 -90 vkL=den vkR=- the=SH001
@dat YEN -1.7 0 90 vkR=- the=SH002
YEN (lanh CM005): Rút kiếm đi.
DANG (binh CM005): Tay ta đang bận cầm đèn.
@do truc -.3 -2.9 160 cat=1.24
@dat YEN -1.7 0 152 vkR=kiem the=BK017 net=quyet
@may CM037 YEN DANG s=3.2 dt=YEN:BK007 ve=BK017 vfx=VC104@.35:YEN,VC001@.60:YEN.nguc^.5>-.3;-2.9 tieng=.58:khi,1.24:chem,1.3:vogo,2.5:nut ghi=xa:6.4
DANG (nghi CM005): Khóm trúc ấy đã làm gì cô đâu?
@danh YEN DANG ket=hoa muc=25 seed=5 het=1.0
@nhac tinh
@dat YEN -1.05 0 90 vkR=kiem the=SH001 net=nghi
@dat DANG 1.05 0 -90 vkR=- the=SH001 net=binh
YEN (nghi CM005): Mười bảy chiêu. Chiêu nào ngươi cũng chém chậm nửa nhịp. Khinh ta à?
DANG (am CM010): Ta sợ. Cô mà chết, trên đời không còn ai chịu nghe ta nói.
YEN (quyet CM006): Vậy ta hỏi trước đèn. Ngươi có giết sư phụ ta không?
@may CM007 DANG s=1.5 net=DANG:binh tieng=.2:tim
DANG (binh CM006 -): Không.
@may CM051 DANG s=2.4 tieng=.3:tim,1.2:tim
KE (hinh=CM012:DANG:1 nghi=.4): Ngọn đèn vẫn cháy.
@dat YEN -1.05 0 90 vkR=- the=SH040 net=buon
YEN (buon CM006): Ba năm. Ta luyện kiếm ba năm, để giết nhầm một người.
DANG (cuoimim CM005): Nhầm mà chưa giết, thì chỉ gọi là gặp.
YEN (nghi CM010): Vậy vết sáp ở đâu ra?
DANG (buon CM004): Sư phụ cô gọi ta tới. Bà muốn hỏi ngọn đèn một câu. Ta đến muộn nửa canh giờ.
YEN (nghi CM005): Sư phụ ta... muốn hỏi câu gì?
DANG (binh CM021): Vì sao một trăm hai mươi năm trước, hai mươi ngọn đèn ở Bến Sương cùng tắt một lúc.
-> dem_the

=== dem_the ===
@canh T04 dem/dem/dem muc=.45 ten="Đêm Tắt Đèn" phu="Một trăm hai mươi năm trước" am=gio nhac=huyenbi
@dat CO1 -2.1 -1.6 35 vkL=den the=SH001 vkR=-
@dat CO2 -.75 -2.2 12 vkL=den the=SH001 vkR=-
@dat CO3 .75 -2.2 -12 vkL=den the=SH001 vkR=-
@dat CO4 2.1 -1.6 -35 vkL=den the=SH001 vkR=-
KE (hinh=CM001::1,CM024:CO2:1.2 nghi=.3): Đêm ấy, hai mươi chưởng môn đứng trước hai mươi ngọn đèn mà thề: đèn còn cháy, thì không ai được giết ai.
@dat CO1 -2.1 -1.6 35 vkL=denlongtat net=ngac
@dat CO2 -.75 -2.2 12 vkL=denlongtat net=ngac
@dat CO3 .75 -2.2 -12 vkL=denlongtat net=ngac
@dat CO4 2.1 -1.6 -35 vkL=denlongtat net=ngac
KE (hinh=CM002:CO2:1,CM006:CO3:1 nghi=.4 tieng=.1:tatden): Thề xong, cả hai mươi ngọn cùng phụt tắt.
KE (hinh=CM029:CO2 nghi=.5): Người ta đi tìm kẻ thổi đèn. Tìm không ra thì nghi nhau. Nghi nhau thì giết nhau. Giết tới tận bây giờ.
-> con_tin

=== con_tin ===
@canh T01 dem/dem/dem am=gio,de nhac=cangthang vfx=MT005*0.6
@dat DANG 1.0 .2 -90 vkL=den vkR=- the=SH001
@dat YEN 1.75 -.65 -80 vkR=- the=SH002
@dat TONG -2.3 -.5 90 vkR=- the=SH002 net=lanh
@dat LAC -1.5 .1 80 the=GD076 net=so vkR=-
@dat LINH -1.75 -.75 85 vkR=kiem the=BK016
TONG (lanh voi=DANG CM014): Khỏi tìm nữa. Ta tới rồi đây.
LAC (so voi=DANG CM005 -): Hai người chạy đi! Mặc kệ ta! ... À thôi, đừng mặc kệ!
TONG (khinh voi=DANG CM005): Một ngọn đèn, đổi một tên trộm. Giờ Mão, cổng cũ Cô Đăng Phái.
DANG (quyet voi=TONG CM006): Cổng ấy ngươi đốt mười chín năm trước.
TONG (nhech voi=DANG CM006): Cho nên ta vẫn nhớ đường.
-> mat_that

=== mat_that ===
@canh K06 trongnha/goc/phongdem ten="Mật thất Ám Thự" phu="Đầu canh tư" am=phong,lua nhac=huyenbi
@dat TONG .8 -.3 -80 vkR=- the=SH002 net=lanh
@dat LAC -.8 .1 80 vkR=- the=GD076 net=so
TONG (lanh CM012): Ngươi có biết vì sao trong phòng này ta không treo đèn không?
LAC (so CM005 -): Để... tiết kiệm dầu?
@may CM006 TONG s=1.5 net=TONG:khinh
TONG (lanh CM021): Năm mười hai tuổi, ta nói với sư phụ: con không ăn trộm. Cả phòng tối sầm lại.
LAC (nghi CM010 -): Vậy ngài cũng là người của Cô Đăng Phái?
@may CM007 TONG s=1.8 net=TONG:lanh tieng=.3:tim,1.2:tim
TONG (tucgian CM006): Đã từng là người ở đó.
LAC (nguong CM005 -): Ta sẽ không kể với ai đâu. ... Thật ra chắc ta sẽ kể.
TONG (nhech CM014): Ta biết. Nên ta mới kể cho ngươi nghe.
-> cau_da

=== cau_da ===
@canh J10A dem/dem/dem san=-5,-2,-26,3 ten="Cầu Đá" phu="Cuối canh tư" am=suoi,de nhac=tinh vfx=MT041
@dat DANG .55 0 -60 vkL=den vkR=- the=SH001
@dat YEN -.55 0 60 vkR=- the=SH001
@may CM001 s=2.4
YEN (nghi CM012): Ngươi định đổi thật à? Một ngọn đèn, lấy một tên trộm?
DANG (binh CM005): Hắn nói thật với ta ba câu trong một đêm. Nhiều người cả đời chưa được ba câu.
YEN (cuoimim CM010): Vì bị cái đèn ép.
DANG (cuoimim CM004): Lần đầu ai cũng phải có người ép.
@may CM020 YEN s=2.2
YEN (nghi CM005): Ngươi giữ nó bao lâu rồi?
DANG (am CM005): Từ năm bảy tuổi. Câu đầu tiên ta nói trước nó là: con không nhớ nhà.
YEN (am CM006): Rồi sao?
DANG (buon CM028): Nó tắt. Sư phụ ta thắp lại, rồi ngồi với ta tới sáng.
YEN (am CM010): Sống cạnh nó, chắc mệt lắm.
DANG (cuoimim CM013): Mệt. Nhưng ngủ ngon.
@may CM050 DANG s=3.2
-> cong_cu

=== cong_cu ===
@canh T04 binhminh/ngay/binhminh ten="Cổng cũ Cô Đăng Phái" phu="Giờ Mão" am=gio nhac=cangthang vfx=MT012*0.6
@dat DANG 1.8 .2 -90 vkL=den vkR=- the=SH001
@dat YEN 2.6 -.7 -85 vkR=- the=SH002
@dat TONG -1.8 0 90 vkR=- the=SH002 net=lanh
@dat LAC -2.5 .5 80 the=GD076 net=so vkR=-
@dat LINH -2.8 -.6 85 vkR=kiem the=BK016
TONG (lanh voi=DANG CM012): Đúng giờ. Người giữ đèn có khác.
DANG (quyet voi=TONG CM005): Thả người trước.
@ra LINH
@di LAC 1.0 1.15 kieu=chay s=1.1 yaw=60 the=SH089 ma=CM033
LAC (met voi=DANG CM004): Ta không khai gì hết!
@dat DANG 1.8 .2 -90 vkL=denlongtat
@may CM051 DANG s=1.1 tieng=.05:tatden vfx=VC111@.05:DANG.den
@dat LAC 1.0 1.15 60 the=SH001 net=nguong
LAC (nguong voi=DANG CM005): ... Ta khai hết rồi.
@dat DANG 1.8 .2 -90 vkL=den
@dat LAC 3.2 .5 -95 the=SH045 net=so
YEN (lanh voi=TONG CM006): Khoan. Ta chỉ hỏi một câu. Tống Trầm, ngươi có giết sư phụ ta không?
@may CM007 TONG s=1.7 net=TONG:lanh tieng=.3:tim,1.1:tim
TONG (nhech voi=YEN CM006 -): Không.
@dat DANG 1.8 .2 -90 vkL=denlongtat
@may CM051 DANG s=2.0 tieng=.05:tatden,1.0:tim vfx=VC111@.05:DANG.den
YEN (quyet voi=TONG CM006 -): Cảm ơn. Ba năm nay, ta chỉ cần có thế.
@nhac giaodau
@dat YEN 1.5 0 -90 vkR=-
@dat DANG 3.6 -2.7 -65 vkL=denlongtat
@dat LAC 4.4 -2.3 -70 the=SH045 net=so
@danh YEN TONG ket=TONG muc=17 seed=8 het=1.0 mo=0 bac=YEN:5 mau=YEN:125
@nhac cangthang
@dat TONG -1.3 0 90 vkR=dao the=BK040 net=khinh
@dat YEN 1.2 0 -90 vkR=kiem the=GD076 net=dau
TONG (khinh voi=YEN CM014): Sư phụ ngươi cũng mở đầu bằng đúng chiêu đó.
@dat DANG 2.0 .5 -90 vkL=den vkR=- net=quyet
DANG (quyet voi=YEN CM004): Yên Sương. Cầm đèn hộ ta.
@dat YEN 3.0 -.8 -85 vkL=den vkR=- the=SH001 net=nghi
@dat DANG 1.7 0 -90 vkL=- vkR=- the=SH001 net=quyet
TONG (nhech voi=DANG CM010): Phải bỏ đèn xuống mới dám đánh à?
DANG (lanh voi=TONG CM022 -): Không. Bỏ đèn xuống, để khỏi phải nương tay.
@nhac giaodau
@dat YEN 3.3 -3.0 -60 vkL=den vkR=- the=SH001 net=nghi
@dat LAC 4.2 -2.6 -65 the=SH045 net=so
@danh DANG TONG ket=DANG muc=38 seed=3 het=1.5 bac=DANG:6 mau=DANG:120,TONG:135
@nhac huyenbi
@dat YEN 2.7 -1.1 -75 vkL=den vkR=- the=SH001 net=nghi
@dat LAC 3.5 -.7 -80 the=SH005 net=nghi
@dat DANG .95 0 -90 vkR=kiem the=SH001 net=lanh
@dat TONG -.95 0 90 vkR=- the=GD076 net=dau
DANG (quyet voi=TONG CM010): Đêm đó, ai thổi đèn?
TONG (met voi=DANG CM006 -): Ngươi giữ đèn cả đời, mà chưa đoán ra sao? ... Không ai cả.
@may CM051 YEN s=2.0 tieng=.2:tim,1.1:tim
KE (hinh=CM006:YEN:1 nghi=.3): Ngọn đèn vẫn cháy.
TONG (nhech voi=DANG CM021 -): Chẳng ai thổi hết. Hai mươi chưởng môn... cùng nói dối một lúc.
@may CM007 DANG s=1.8 net=DANG:ngac tieng=.1:chieng
TONG (met voi=DANG CM005 -): Sư phụ biết từ lâu. Ông ấy sợ các phái không chịu nổi. Ông ấy sợ cả ngươi.
DANG (buon voi=TONG CM010): Còn ngươi thì sợ gì?
TONG (buon voi=DANG CM006 -): Ta sợ có ngày, ai đó hỏi ta câu ấy.
YEN (buon voi=TONG CM006): Sư phụ ta đã hỏi ngươi. Phải không?
TONG (met voi=YEN CM005 -): Bà ấy là người đầu tiên. Ta trả lời bằng đao, vì ta không có câu trả lời nào khác.
@may CM050 YEN s=3.0
-> ben_thuyen

=== ben_thuyen ===
@canh J11A binhminh/ngay/binhminh ten="Bến Sương" phu="Ba ngày sau" am=song,chim nhac=thanhthoi
@dat DANG .75 0 -70 vkL=den vkR=- the=SH001
@dat YEN -.45 -.1 70 vkR=- the=SH002
@dat LAC -1.5 .25 80 vkR=- the=SH003
@may CM001 s=2.6
YEN (lanh voi=LAC CM013): Tống Trầm vào ngục rồi. Hắn không xin gì, chỉ xin một ngọn đèn.
LAC (nghi voi=DANG CM004): Vậy là chẳng có hung thủ nào. Một trăm hai mươi năm chém nhau, vì một lời thề dối.
YEN (nghi voi=DANG CM010): Giờ ngươi đi đâu?
DANG (binh voi=YEN CM005): Đi hỏi lại. Hai mươi môn phái, hai mươi câu.
YEN (lanh voi=DANG CM005): Họ sẽ giết ngươi ngay ở cổng thứ nhất.
DANG (cuoimim voi=YEN CM006): Nên ta đang tìm người đi cùng. Cô có sợ không?
YEN (lanh voi=DANG CM006 -): Không.
@dat DANG .75 0 -70 vkL=denlongtat
@may CM051 DANG s=1.5 tieng=.05:tatden vfx=VC111@.05:DANG.den
YEN (nguong voi=DANG CM006): Cái đèn này... hỏng mất rồi.
DANG (cuoi voi=YEN CM005): Hai mươi năm nay nó chưa hỏng lần nào.
LAC (cuoi voi=YEN CM004): Nó vẫn chưa chịu cháy lại kìa!
@may CM013 DANG YEN s=1.8 net=DANG:cuoi,YEN:nguong
LAC (vui voi=DANG CM005): Còn ta! Ta cũng đi! Ta hứa nói thật suốt dọc đường!
YEN (khinh voi=LAC CM010): Ngươi nói thật được mấy bước?
@dat DANG .75 0 60 vkL=den
@dat TAM 2.5 .5 -90 the=SH005 vkR=-
@di TAM 1.75 .3 kieu=diCham yaw=-85 s=1.6 ma=CM033
TAM (am voi=DANG CM004): Cầm lấy nồi cháo mà ăn dọc đường.
DANG (vui voi=TAM CM010): Bà tốt quá. Bà không sợ dính vào chuyện giang hồ à?
TAM (cuoimim voi=DANG CM005): Giang hồ gì. Ta chỉ là bà già bán cháo.
@dat DANG .75 0 60 vkL=denlongtat
@may CM051 DANG s=1.8 tieng=.05:tatden,1.0:tim vfx=VC111@.05:DANG.den
@may CM043 DANG YEN s=2.0 net=DANG:ngac,YEN:ngac,LAC:so
@may CM022 TAM s=2.4 net=TAM:cuoimim tieng=.2:chieng
@chu tua "Ngọn Đèn Không Nói Dối" y=.26 phu="Tập sau: Bát cháo thứ hai mươi mốt" trien=Đ s=4.6 co=78
@may CM050 DANG s=4.8
-> END
