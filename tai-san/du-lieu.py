# Tài sản từng phim. Mỗi dòng: mã | bối cảnh | khách mời | đạo cụ | bộ đồ Thu Hà | phụ kiện | kiểu tóc | phép riêng | tiếng riêng
# Sửa ở đây rồi chạy: python3 chu-de/dung.py
PHIM='''H01|tiệm phở,phòng cấp phép,phố cổ ban ngày|tên cướp lịch sự,bác bán phở|tờ đơn,con dấu,dãy ghế chờ,bảng số thứ tự,thiên thạch,ngô nướng,bát phở|sơ mi trắng quần âu|túi xách kem,thẻ nhân viên|nửa búi|chưởng tắt đèn|tiếng đóng dấu
H02|cung điện,cổng thành|quan đại thần,tướng địch,lính địch|vương miện quá nặng,ngai vàng,gối kê cổ,mâm đồ ăn,cờ trận|áo lụa hoàng gia vàng nhạt|dải lụa vai,trâm cài|búi cao|hào quang yếu xìu|kèn đăng quang xịt
H03|võ đài mái đình|trọng tài,cao thủ dẻo lưng|thước đo độ cúi,hố sàn đấu,cúp cúi chào|võ phục trắng viền cam|băng trán cam,băng cổ tay|đuôi ngựa cao|cúi xuyên sàn|tiếng xương lưng kêu
H04|phố cổ ban đêm,phòng ngủ Thu Hà|quái vật mất ngủ|chăn bông,đồng hồ báo thức,biển phạt tiếng ồn|bộ ngủ dài chấm sao|tất len bà đan,bịt mắt ngủ|búi rối|chưởng bọc chăn|tiếng suỵt vang phố
H05|phòng khách nhà Thu Hà,phòng phỏng vấn|kẻ thù già,ứng viên lịch sự,ứng viên lười|bộ ấm trà,giấy đăng ký kẻ thù,hộp bánh,bàn phỏng vấn|áo len cổ lọ quần ống rộng|kính gọng tròn,bút cài áo|dài thả|tia lườm|chuông gọi ứng viên
H06|bầu trời trên phố,tiệm bán gói sức mạnh,phố điện tử|ác nhân mắc nợ,cô bán gói|tiền lẻ,màn hình quảng cáo,hóa đơn dài,gói mì|áo khoác bay xanh|kính bay,ví tiền xu|đuôi ngựa thấp|chưởng chèn quảng cáo|nhạc quảng cáo mì
H07|bếp nhà Thu Hà,quán họp lớp|mẹ,ba bạn cũ|hũ dưa,mâm cơm,chai nước khoáng|đầm xanh than dài tay|khuyên ngọc trai,ví cầm tay|dài uốn sóng|sức mạnh rò rỉ|nắp hũ bật
H08|tòa án,bờ sông,công trường|bức tường biết nói,ghế gãy luật sư,thẩm phán|cột đèn,vòi nước cứu hỏa,bánh mì bị giẫm,chồng đơn kiện,cửa sổ|vest xám chân váy dài|cặp tài liệu,băng cá nhân|búi thấp|đồ vật mở miệng|búa tòa
H09|phố đi bộ,đỉnh núi lửa|ác nhân lịch sự,bà khách khó tính|điện thoại chấm sao,chiếc dép,nước suối,khăn lạnh,kẹo bạc hà|đồng phục cứu hộ cam|mũ lưỡi trai,túi đeo chéo|đuôi ngựa cao|sao đánh giá bay|ting năm sao
H10|cổng chung cư|chú bảo vệ,quái vật khổng lồ|tủ lạnh,vé xe,thanh chắn,ghế nhựa đỏ|áo chống nắng quần jean|nón lá,khẩu trang vải|tết một bên|giả vờ thở dốc|còi bảo vệ
H11|sân môn phái,phòng photo|chưởng môn,hai đệ tử|chổi tre,máy photo,bí kíp,khay trà|đồng phục thực tập xám|thẻ thực tập,khăn lau vai|búi cao|đường chổi thành chưởng|máy photo kẹt giấy
H12|hành lang cơ quan,phòng họp|nhân viên biết bay,nhân viên tàng hình,nhân viên nhân đôi|bảng nội quy,máy chấm công,cặp lồng cơm trưa|vest xanh lá|băng đỏ giám sát,còi,bảng kẹp giấy|nửa búi|bay sát trần|còi bắt lỗi
H13|văn phòng tầng cao,căng tin|sếp nhấc nhà,anh kế toán|tòa nhà bay,cây bút,phong bì lương,khay cơm|sơ mi xanh nhạt váy bút chì|dây đeo thẻ,cốc giữ nhiệt|búi thấp|hắt xì trăm năm công lực|hắt xì dây chuyền
H14|phòng gym|huấn luyện viên lười|quả tạ,thảm tập,cúp lười,máy chạy bộ|bộ tập dài tay hồng đất|băng đô thể thao,khăn tập|đuôi ngựa cao|cơ bắp phồng xẹp|tiếng ngáy đều
H15|cầu thang chung cư,hành lang môn phái,phòng khách nhà Thu Hà|phái Im Lặng,phái Đi Lùi,phái Nhìn Trần|ổ bánh mì nóng,túi giấy,thang máy hỏng,biển số tầng|áo gió vàng|ba lô vải,ô gấp|tết một bên|mỗi tầng một phép chào|tiếng gõ cửa 17 lần
H16|ban công nhà Thu Hà,ngã tư phố,công viên nhỏ|mẹ,ác nhân sợ mẹ,mẹ ác nhân|giấy phép phụ huynh,hộp cơm,hai đôi đũa,điện thoại gọi video|bộ siêu anh hùng xanh ngọc|áo choàng khăn sông,găng tay cam|đuôi ngựa cao|trận đánh dừng hình|chuông mẹ gọi
H17|trường kẻ ác,cầu treo,vườn hoang|hiệu trưởng kẻ ác,ông lão qua cầu|gói kẹo hết hạn,bông hoa héo,bằng thất vọng,bảng điểm|đồng phục kẻ ác đen tím|áo choàng cổ cao,găng đen|búi cao|khói ác hóa bướm|cười ác bị sặc
H18|thư viện cổ,mái nhà phố cổ|thủ thư 90 tuổi,sát thủ thư viện|bí kíp dày,phiếu mượn,kệ sách xoay,giấy truy nã|áo dạ nâu dài|kính râm,khăn trùm,mũ nồi nâu|dài thả|sách tự bay về|tiếng lật trang
H19|bệnh viện,phòng bác sĩ|bác sĩ kiệt sức,bệnh nhân nhấc giường|giường bệnh,đơn thuốc,cốc cà phê,tay nắm cửa gãy|đồ bệnh nhân kẻ sọc|vòng tay bệnh viện,dép bông|tết một bên|truyền sức khỏe|máy đo nhịp tim quá đà
H20|võ đài sân vận động|đấu thủ ngủ mở mắt|con muỗi,chiếu ngủ khán giả,đồng hồ ba ngày|võ phục xanh ngọc|đai trắng,quạt giấy|đuôi ngựa thấp|nhìn nhau tóe lửa|muỗi vo ve
H21|trạm xe buýt,ngõ nhỏ|bà bán chè|xe buýt,camera phố,chim bồ câu,gánh chè|sơ mi jean quần trắng|mũ rộng vành,kính mát|dài uốn sóng|mất sức khi bị nhìn|chớp mắt cả phố
H22|sân khấu văn nghệ,bãi biển,sân nhà bà ngoại|bà ngoại,cô dẫn chương trình|bản đồ chỗ quê,phao bơi,bậc cửa|áo dài xanh thêu sen|mũ tai thỏ,vali nhỏ|dài thả|dịch chuyển kèm đỏ mặt|bụp dịch chuyển
H23|phòng khách nhà Thu Hà,văn phòng chia ô|bản sao Thu Hà số 1,bản sao số 5,bản sao số 10|tờ phân công,ghế sofa,biểu ngữ công đoàn,tủ lạnh|áo phông rộng quần vải|băng số thứ tự,tai nghe chụp|búi rối|nhân bản|bóc tách bản sao
H24|buồng lái máy bay,bếp nhà hàng,sân khấu ba lê,quảng trường|phi công,đầu bếp nhà hàng,diễn viên ba lê|máy bay,nồi nước dùng,dây xếp hàng|áo khoác phi công,đầm múa trắng dài|đồng hồ bấm giờ đeo cổ,mũ phi công,mũ đầu bếp|búi cao|chép kỹ năng 10 giây|đếm ngược
H25|phòng ăn nhà Thu Hà,hang bí mật,hẻm hiện trường|bố siêu anh hùng,mẹ siêu anh hùng,ông nội phản diện|túi rác,chai dầu gió,cặp táp,mâm cơm gia đình|đồ hoạt động bí mật đen|mặt nạ nửa mặt,găng đen|đuôi ngựa thấp|biến thân trong bếp|bật nắp dầu gió
H26|phố dốc,phố ngập dung nham|cao thủ bay cao,giám đốc lau nhà|vũng nước,đồ chơi nhọn,hợp đồng,bè chở người|áo khoác trắng quần trắng|giày trắng phát sáng,ba lô nhỏ|nửa búi|bay 10 phân|vù vù sát đất
H27|bãi đỗ xe,trụ sở anh hùng|ác nhân lái robot,đội siêu anh hùng|robot khổng lồ,vé đỗ xe,ô tô chen chúc,biển chữ P|gi-lê phản quang|bộ đàm,gậy chỉ đường|đuôi ngựa cao|mũi tên chỗ trống|robot lùi bíp bíp
H28|phòng hội nghị,hang ác nhân,quán canh chua|sếp nghĩ bún chả,cảnh sát nghĩ chè,ác nhân nấu ăn|nồi canh chua,bún chả,bát chè,sơ đồ âm mưu|áo len xanh rêu váy dài|sổ da,bút cài tóc|búi cài bút|bong bóng ý nghĩ đồ ăn|bụng réo trong đầu
H29|phố tí hon,sân thượng,phòng tiệc sinh nhật|mẹ hát ru,bé hàng xóm|xe kem,dàn loa,bánh sinh nhật|đầm hoa nhí dài tay|nút bịt tai,vòng hoa sinh nhật|dài thả|hóa khổng lồ|bước chân rung phố
H30|phố mua sắm,trường quay|phóng viên,kẻ ác đầu hàng|sổ tin đồn,máy quay,biển sơ tán|áo khoác xám|khăn len xám,túi vải|dài thả|tin đồn thành bóng khổng lồ|loa sơ tán
H31|trường phép,bếp phép|con rồng ốm,bếp trưởng lạc đường|muôi gỗ,vạc phép,bát súp gà,bánh xèo khiên|áo choàng học phép xanh than|tạp dề phép,mũ chóp nhỏ|tết vòng|thần chú phi hành|xèo mỡ hành
H32|tháp phù thủy,rừng phép|phù thủy cộc cằn,con quạ|sách thần chú bốn trang,khối băng,gương phép|áo choàng tím|đũa phép,nơ cổ,găng trắng|búi thấp|đóng băng lễ phép|quạ nói cảm ơn
H33|lâu đài bóng tối,nhà bà,phố ngập nước|quái vật bụi,ác nhân trượt chân|đũa thần gỗ,xô chậu,dây phơi,lá thư của bà|váy kẻ cam việc nhà|tạp dề,khăn buộc tóc,găng cao su|búi khăn|gội đầu quái vật|bong bóng xà phòng
H34|tổng đài,nhà phù thủy già,bụng cá|phù thủy chờ 40 năm,cô gọi về ấm trà|điện thoại bàn,ấm trà biến hình,đèn đỏ chờ máy|cardigan hồng đất|tai nghe tổng đài,bảng tên|nửa búi|phép lỗi qua điện thoại|nhạc chờ phù thủy
H35|đấu trường linh thú,phiên tòa ngoài trời,quảng trường|bồ câu luật sư,rồng phun lửa,đàn sẻ|bộ luật dày,mẩu bánh mì,biển cấm lửa|vest đen luật sư tập sự|cà vạt lụa,kẹp tài liệu|búi thấp|triệu hồi linh thú|gù gù phản đối
H36|đường bay trên mây,phòng thi sát hạch|giám khảo say độ cao,đàn chim di cư|chổi bay,đèn đỏ trên mây,cầu vồng,bằng lái|áo da bay nâu|mũ dán giấy trượt,kính gió,găng da|tết một bên|xi nhan trên chổi|chổi nổ máy
H37|phòng pha thuốc,chợ,hội phù thủy|đầu bếp giỏi nhất,chủ tịch hội phù thủy|lọ thuốc màu,vạc thuốc,chai nước mắm,mẹt bún đậu|áo pha chế xanh lá|kính bảo hộ,kẹp mũi,đai lọ thuốc|búi cao|tàng hình còn mùi|ùng ục vạc thuốc
H38|bếp ngập nước,bờ biển đêm,hang rồng|pháp sư sửa nước,thợ ống nước,rồng gỉ sét|vòi nước rỉ,cờ lê,tờ quảng cáo,con sóng|áo mưa vàng|ủng cao su,ô sông,mũ mưa|tết một bên|dời con sông|tí tách thành sóng
H39|phố ngày lễ,phòng ngủ Thu Hà|kẻ ác biết lịch|tờ lịch khoanh đỏ,biểu ngữ thứ Hai,đồng hồ phố|hoodie xám,đầm phép thứ Hai|huy hiệu thứ Hai,cốc cà phê mang đi|đuôi ngựa thấp|phép bật lúc nửa đêm|chuông nửa đêm
H40|tiệm sửa lời nguyền,kho đồ nguyền|hoàng tử ếch,công chúa ngủ,khách bị nguyền|biển đóng cửa,biên lai nguyền,quầy thợ,giường công chúa|tạp dề thợ da|kính lúp,đai dụng cụ|búi cài bút|gỡ lời nguyền|dây nguyền đứt
H41|võ đài giữa hồ,nhà hàng buffet,bếp nhà Thu Hà|mẹ,bình luận viên|cặp lồng,bàn buffet,cúp vô địch,nồi canh|võ phục đỏ đất|đai đen,khăn thấm mồ hôi|đuôi ngựa cao|chưởng bụng đói|bụng réo sập khán đài
H42|tiệm sửa nồi cơm,núi luyện công|cao thủ lửa|nồi cơm điện,nắp nồi méo,ốc vít bay,ngọn lửa lớn|đồ thợ xanh dương|kính hàn,tua vít cài tóc,găng vải|búi cài bút|khiên nắp nồi|nồi cơm bật nút
H43|bãi đất trống,quán trà,sân nhà cũ|đối thủ thiếu kiên nhẫn|chiếc ô,bộ cờ,lịch hẹn chưởng|bomber cam|đồng hồ to,sổ hẹn|đuôi ngựa thấp|chưởng trễ 10 phút|tích tắc rồi nổ
H44|văn phòng khởi nghiệp,võ đài ngầm,phòng ngủ Thu Hà|ba đồng nghiệp|sổ tự chê,ghế gãy,máy pha cà phê|sơ mi kẻ quần be,võ phục đen|ba lô công sở,băng tay vải|nửa búi|nạp công lực từ lời chê|tiếng nạp năng lượng
H45|siêu thị,phòng khách nhà Thu Hà|quản lý siêu thị,ba môn phái xếp hàng,bố,hồn đại sư|ghế massage,xe đẩy,vé xếp hàng|áo len sọc quần nhung|túi siêu thị,thẻ thành viên|dài uốn sóng|hút công lực qua ghế|ghế massage rung
H46|xưởng đồ gỗ,hành lang nhà Thu Hà|ông thợ sửa|tay nắm cửa méo,giường gãy,tờ giấy tự nhắc,quả chanh|áo thun xám quần thể thao|băng ngón tay,găng lò nướng|búi rối|sức mạnh vô tình|rắc rắc đồ vỡ
H47|công viên sáng sớm,núi luyện công|các cụ công viên,quái vật bùn,đối thủ gấp chăn|loa công viên,tờ thể dục,ghế đá|áo thể dục xanh trắng|băng cổ tay thể thao,bình nước|đuôi ngựa cao|chưởng hợp kích 300 cụ|hai ba bốn vang loa
H48|mái nhà ban đêm,sân khấu trao giải,phòng khách nhà Thu Hà|quái vật đêm,thị trưởng|huy chương,nắp chai đỏ,tờ báo,con cá|đầm dạ hội dài tay|ruy băng danh dự,khăn choàng vai|búi cao|vuốt mèo xé gió|mèo đáp mái ngói
H49|phòng điểm huyệt,phố chợ,sảnh đám cưới|kẻ ác bị khen,cô dâu,chú rể|sơ đồ huyệt ngược,người gỗ,micro đám cưới|áo bà ba xanh nhạt,vest hồng váy xòe|khăn rằn,giỏ tre,mũ nồi kem|tết một bên|huyệt cười huyệt hát|cười dây chuyền
H50|góc làm việc ở nhà,khung họp online,đỉnh núi mưa|chưởng môn tắt mic,chưởng môn giật hình,chưởng môn chia sẻ nhầm|máy tính xách tay,ô cửa họp,nút kết thúc|vest trên quần ngủ dưới|tai nghe có mic,dép bông|nửa búi|chưởng giật hình|bíp vào phòng họp'''
CHUNG={
'Nhân vật cố định':'Thu Hà,Mắm,Ớt,Sư phụ Nồi Cơm,Cô Chanh',
'Dân phố ghép':'bác xe ôm,cô bán hoa,chú bán bánh mì,anh giao hàng,chị văn phòng,ông đánh cờ,bà đi chợ,thợ xây,cô lao công,anh công an phường,bác sĩ trẻ,sinh viên tình nguyện,chị bán trà đá,chú sửa xe,ca sĩ đường phố,du khách,đôi vợ chồng già,anh tập thể dục,chị bế con,khán giả áo đỏ,khán giả áo xanh,khán giả cầm loa,bác tổ trưởng,cô bán vé số',
'Đồ nền dùng chung':'cây bàng,cây hoa sữa,cây liễu,bồn hoa,đèn đường,cột điện,dây điện,xe máy số,xe máy ga,xe đạp,ô tô con,xe bán rong,ghế nhựa,bàn nhựa,ghế đá,thùng rác,biển hiệu tiệm,mái hiên,ban công sắt,cửa cuốn,cửa gỗ,cửa sổ chớp,lan can,bậc thềm,hàng rào,vỉa hè gạch,mặt đường,vạch qua đường,cống thoát nước,mây khối,mặt trời,mặt trăng,sao,núi xa,nhà cao tầng xa,mái ngói,lồng đèn,cờ dây,chậu cây cảnh,kệ sách,tủ quần áo,bàn làm việc,tranh treo tường,đồng hồ treo tường,thảm,rèm,đèn bàn,quạt điện',
'Giờ và thời tiết':'sáng sớm,trưa nắng,chiều vàng,hoàng hôn,đêm đèn phố,đêm trăng,mưa rào,mưa phùn,gió lá bay,sương mù,trời giông,nắng sau mưa',
'Nét mặt Thu Hà':'cười,vui tít mắt,vận công,đói,khóc,sợ,đắc ý,ngạc nhiên,ngượng,buồn ngủ,nghi ngờ,cạn lời,giận,cảm động',
'Động tác':'đứng thở,đi bộ,chạy,chạy lướt,rón rén,nhảy,ngồi ghế,ngồi xếp bằng,đứng dậy,vẫy tay,cúi chào,gật đầu,lắc đầu,nhún vai,khoanh tay,chống nạnh,chỉ tay,gãi đầu,ôm bụng đói,che mặt ngượng,vỗ tay,ăn,uống,gõ máy tính,nghe điện thoại,ký giấy,đọc giấy,xách đồ nặng,đẩy,kéo,trượt chân,ngã sấp,ngã ngửa,bò dậy,vận công,tung chưởng một tay,tung chưởng hai tay,đỡ đòn,né đòn,bay lên,hạ xuống,xoay người,múa võ,bị đẩy lùi,ôm,khóc nấc,cười lăn,ngủ gật,giật mình,đổi trang phục trong một vòng xoay',
'Động tác Mắm':'nằm bẹp,liếc xéo,ngáp,vươn vai,đi khệnh khạng,nhảy lên tủ,vẫy đuôi,ăn cá,ra đòn chớp nhoáng,đội lại nắp chai',
'Hiệu ứng dùng chung':'cầu năng lượng,vòng xung kích,vệt gió,bụi khối,vỡ thành khối,ghép lại từ khối,tia lửa,khói,hào quang,lá thu bay,khăn sông phát sáng,chớp sáng,nước bắn,bong bóng,chữ hiệu ứng,khối rơi lả tả',
'Máy quay và chuyển cảnh':'toàn cảnh,trung cảnh,cận mặt,đặc tả tay,theo sau lưng,theo ngang,quay vòng quanh,lia nhanh,đẩy vào,kéo ra,góc thấp,góc cao,nhìn từ mắt Thu Hà,rung khi nổ,chậm lại,đứng hình,chuyển bằng lá thu,chuyển bằng khăn sông,chuyển bằng khối vỡ,chuyển bằng vệt lia,chia đôi màn hình,mở cửa sang cảnh',
'Nhạc nền':'chủ đề mở đầu,đời thường vui,công sở lơ đãng,rắc rối nhỏ,đuổi bắt,tập luyện,trước trận,đại chiến,phép thuật,đêm bí ẩn,ấm lòng,buồn nhẹ,cú lật,kết phim',
'Tiếng dùng chung':'bước chân,chạy,cửa mở,cửa đóng,ghế kéo,giấy xé,khối vỡ,khối ghép,chưởng nạp,chưởng bay,chưởng nổ,đỡ đòn,vút,bụp,rơi bịch,nảy tưng,nước,lửa,gió,sấm,xe máy,còi xe,chuông cửa,chuông điện thoại,mèo kêu,mèo gừ,bụng réo,nuốt nước bọt,thở dài,đám đông xôn xao,đám đông ồ lên,đám đông vỗ tay,ting đúng,tè sai,leng keng phép,im lặng quê',
'Tiếng nền nơi chốn':'phố ngày,phố đêm,chợ,văn phòng,quán ăn,công viên,võ đài,rừng,biển,hang,trên cao,trong nhà',
}
COT=['Bối cảnh','Khách mời','Đạo cụ riêng','Bộ đồ Thu Hà','Phụ kiện Thu Hà','Kiểu tóc Thu Hà','Phép riêng','Tiếng riêng']
# Món đã dựng xong hình 3D trong nhan-vat/kho
DADUNG={'Nhân vật cố định':'Thu Hà,Mắm,Ớt,Sư phụ Nồi Cơm,Cô Chanh','Bộ đồ Thu Hà':'áo dài xanh thêu sen,sơ mi trắng quần âu,vest hồng váy xòe,võ phục trắng viền cam,áo choàng tím,váy kẻ cam việc nhà,bộ siêu anh hùng xanh ngọc,áo mưa vàng','Phụ kiện Thu Hà':'túi xách kem,thẻ nhân viên,mũ nồi kem,băng trán cam,mũ chóp nhỏ,đũa phép,tạp dề,khăn buộc tóc,áo choàng khăn sông,ủng cao su,ô sông,mũ mưa','Kiểu tóc Thu Hà':'dài thả,nửa búi,búi cao,búi thấp,đuôi ngựa cao,tết một bên','Nét mặt Thu Hà':'cười,vui tít mắt,vận công,đói,khóc,sợ,đắc ý','Hiệu ứng dùng chung':'cầu năng lượng'}
MA={'Bối cảnh':'BC','Khách mời':'KM','Đạo cụ riêng':'DC','Bộ đồ Thu Hà':'TP','Phụ kiện Thu Hà':'PK','Kiểu tóc Thu Hà':'TO','Phép riêng':'PH','Tiếng riêng':'TR','Nhân vật cố định':'NV','Dân phố ghép':'DP','Đồ nền dùng chung':'DN','Giờ và thời tiết':'TG','Nét mặt Thu Hà':'NM','Động tác':'DT','Động tác Mắm':'DM','Hiệu ứng dùng chung':'HU','Máy quay và chuyển cảnh':'MQ','Nhạc nền':'NH','Tiếng dùng chung':'TC','Tiếng nền nơi chốn':'TN'}
# Thứ tự giao việc: đồ nền trước, đồ riêng của phim sau
THU_TU='TG HU DN DP DT DM NM MQ BC KM DC TP PK TO PH TC TR TN NH'.split();CO_LO=30
def _trang_thai():
    import json,pathlib
    g=pathlib.Path(__file__).resolve().parent;d=lambda n,m:json.loads((g/n).read_text(encoding='utf-8')) if (g/n).exists() else m
    return {k for k,v in d('qa.json',{}).items() if v.get('dat')},set(d('duyet.json',[])),d('chuan.json',{})
def tinh(dot):
    """dot: {mã phim: đợt}. Trả về danh sách món và bảng tủ đồ theo phim"""
    R=[[c.strip() for c in l.split('|')] for l in PHIM.split('\n')];o=[]
    for i,n in enumerate(COT,1):
        d={}
        for r in R:
            for x in r[i].split(','):d.setdefault(x.strip(),[]).append(r[0])
        xong=set(DADUNG.get(n,'').split(','));assert xong-{''}<=set(d),xong-set(d)
        for k,(x,f) in enumerate(d.items(),1):o.append({'ma':f'{MA[n]}{k:03d}','nhom':n,'ten':x,'phim':f,'so_phim':len(f),'dot':min(dot[m] for m in f),'trang_thai':'Đã dựng' if x in xong else 'Chưa dựng'})
    for n,v in CHUNG.items():
        xong=set(DADUNG.get(n,'').split(','));L=v.split(',');assert xong-{''}<=set(L) and len(L)==len(set(L))
        for k,x in enumerate(L,1):o.append({'ma':f'{MA[n]}{k:03d}','nhom':n,'ten':x,'phim':['mọi phim'],'so_phim':50,'dot':1,'trang_thai':'Đã dựng' if x in xong else 'Chưa dựng'})
    qua,duyet,ch=_trang_thai()
    for x in o:
        n=x['ma'][:2];x['trang_thai']='Đã duyệt' if x['trang_thai']=='Đã dựng' or x['ma'] in duyet else 'Qua máy chấm' if x['ma'] in qua else 'Chưa dựng'
        x['co_san']=n=='NV' or x['ten'] in DADUNG.get(x['nhom'],'').split(',');x['file']='' if x['co_san'] else f"tai-san/kho/{n}/{x['ma']}.{ch[n]['duoi']}"
    v=sorted((x for x in o if not x['co_san']),key=lambda x:(x['dot'],THU_TU.index(x['ma'][:2]),x['ma']))
    for i,x in enumerate(v):x['lo']=i//CO_LO+1
    for x in o:x.setdefault('lo',0)
    return o,[{'ma':r[0],'do':r[4],'phu_kien':r[5],'toc':r[6]} for r in R]
