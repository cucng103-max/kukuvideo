/* KukuVideo Studio: original production recipes. No network or dependencies. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.KukuStudioCatalog=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const rows=[
// ID, labels, actual renderer look and music, default seconds, stage keywords, beats, workshop subjects.
['cotich','Cổ tích','Fairy tale','sach','cotich',42,'rừng;gian bếp;đồng hoa','Vật kỳ lạ xuất hiện;Giao kèo với điều kiện rõ ràng;Nhân vật thử và mắc lỗi;Trả giá hoặc tìm đường khác;Lời hứa được hoàn thành','chiếc chìa khóa biết hát;hạt giống nở giữa đêm;đôi giày đổi màu;ngọn đèn biết nhớ;viên đá giữ tiếng cười'],
['thanthoai','Thần thoại','Myth','thuymac','suthi',49,'biển;đỉnh núi tuyết;rừng','Dấu hiệu thế giới mất cân bằng;Kể luật thiêng ngắn gọn;Người trần buộc phải chọn;Tạo chuyển biến qua hình ảnh lớn;Để lại dấu tích thành truyền thuyết','vầng trăng đi lạc;cuộc hẹn với mùa mưa;người giữ thủy triều;tấm gương của gió;vết chân trên mây'],
['ngungon','Ngụ ngôn','Fable','maunuoc','cotich',34,'đồng cỏ;rừng;chợ','Cho hai nhân vật cùng một mục tiêu;Đối chiếu hai cách làm;Để lựa chọn gây hậu quả nhìn thấy;Nhân vật tự nhận ra bài học','quạ và chiếc nắp đỏ;nhím đổi quà;ốc sên mượn bóng;ếch kiểm vé;kiến mở cửa hàng'],
['dangian','Truyện dân gian','Folk tale','dangian','dangian',45,'chợ làng;đồng lúa;nhà gỗ','Tục lệ quen thuộc dẫn vào chuyện;Cho người yếu thế một mẹo thông minh;Lặp lại thử thách ba lần với biến thể;Kết bằng câu nói dân dã','tiếng trống chợ phiên;cuộc thi gói bánh;lời nhắn trong nong tre;cây đa biết trả lời;người giữ đèn đầu ngõ'],
['lichsu','Lịch sử','History','phimcu','suthi',48,'phố cổ;chợ;gian nhà','Mở bằng vật chứng hoặc hệ quả lạ;Định vị địa danh và thời đại;Dùng sơ đồ hoặc cận cảnh để giải thích nguyên nhân;Giải đáp bằng hình ảnh và nêu nguồn;Nói rõ phần tái dựng nếu có','sự ra đời của đèn giao thông;thư tay đi xuyên đại dương;hành trình của máy in;chiếc vé tàu đầu tiên;đồng hồ thành phố'],
['trandanh','Trận đánh lịch sử','Historical battles','truyen','suthi',46,'thung lũng;bản đồ;phòng trưng bày','Đặt câu hỏi về bối cảnh lịch sử;Cho xem địa lý khái quát;So sánh hai diễn giải có nguồn;Nêu hệ quả xã hội và cuộc sống sau biến cố','một cây cầu trong ký ức địa phương;bản đồ trong bảo tàng;lá thư gửi về nhà;việc tái thiết thành phố;biên niên sử còn sót lại'],
['phieuluu','Phiêu lưu','Adventure','bong','vui',44,'rừng;sa mạc;đáy biển','Thấy đích và vật cản ngay;Thử đường dễ nhưng không thành;Tìm được manh mối nhờ đồng đội;Qua trở ngại bằng lựa chọn trước mắt;Trả hình ảnh cuối về cảnh mở','chiếc bản đồ hay đổi nét;cuộc đua với thuỷ triều;hạt giống trên đảo;cánh diều mắc trên mây;ga cuối của xe buýt'],
['vientuong','Khoa học viễn tưởng','Sci-fi','neon','congnghe',48,'vũ trụ;phố đêm;trạm quan sát','Đưa công nghệ tưởng tượng lên hình;Diễn một quy tắc kiểm chứng được trong thế giới đó;Quy tắc gây hậu quả cho người dùng;Buộc chọn giữa tiện nghi và giá trị riêng;Kết bằng chi tiết thay đổi thế giới','robot chuyên xin lỗi;bưu điện gửi ký ức;thành phố tắt trọng lực;tín hiệu đến sớm một ngày;bản sao làm việc nhà'],
['truyenma','Truyện ma','Ghost story','thuymac','kinhdi',42,'nhà cũ;rừng;phố đêm','Âm thanh xuất hiện trước hình;Lặp âm thanh nhưng đổi nguồn;Cho thấy không gian không như khán giả nghĩ;Khép lại bằng dấu vết nhẹ, không dùng hình ảnh máu me','đài radio lúc nửa đêm;bức ảnh thiếu người;chiếc đèn nháy hai nhịp;thang máy dừng sai tầng;một con đường nhớ tên'],
['kinhdi','Kinh dị không máu me','Atmospheric horror','phimcu','kinhdi',42,'hành lang;nhà cũ;rừng','Mở bằng một vật quen có chi tiết sai;Thiết lập quy luật lặp;Phá quy luật sau một nhịp im;Dùng khoảng trống khung hình để lật tình huống;Dừng ngay khi hiểu sự bất thường','đồng hồ chạy ngược;gương phản chiếu muộn;ghế trống dịch chuyển;một bức tường đếm;cuốn lịch không có ngày mai'],
['trinhtham','Trinh thám','Detective','chi','trinhtham',45,'chợ;phố;bếp','Cho khán giả thấy vật biến mất;Đặt hai giả thuyết có sức nặng;Gài manh mối trước cú lật;Loại một giả thuyết bằng hành động;Giải thích lại cảnh đầu bằng cận vật chứng','hộp bánh trống;chữ ký dính mực tím;chuông xe không reo;vé xem phim bị tráo;bóng chiếc ô trên tường'],
['bian','Bí ẩn chưa giải','Unsolved mystery','phan','hoihop',46,'sa mạc;đáy biển;núi tuyết','Đưa điều quan sát được ra trước;Loại bỏ suy đoán vô căn cứ;Đặt hai cách giải thích bên cạnh;Nêu bằng chứng còn thiếu;Kết bằng câu hỏi có thể kiểm tra','vòng tròn trên cát;đốm sáng trên hồ;sóng âm dưới đáy biển;hạt màu lạ trong tuyết;vết hình học trên lá'],
['hai','Hài tình huống','Situational comedy','phang','hai',28,'phố;chợ;phòng khách','Cho một mong muốn rất dễ hiểu;Đưa một trở ngại ngớ ngẩn nhưng hợp lý;Lặp lần hai, nâng hậu quả;Ngắt nhạc ở cú chốt;Giữ phản ứng thêm một nhịp','mèo quản lý hàng chờ;quán chỉ bán món hết;túi đồ có công tắc;đồng hồ báo thức hay cãi;nhân viên đến sớm… sai thứ'],
['giadinh','Hài gia đình','Family comedy','datset','hai',33,'bếp;nhà;chợ','Giới thiệu việc nhà đơn giản;Để mỗi người hiểu yêu cầu khác nhau;Cắt nhanh qua các chuẩn bị đối lập;Cho tất cả gặp nhau trong khung;Dùng vật nhỏ để nối lại tình cảm','sinh nhật ngày thường;tủ lạnh phân chia lãnh thổ;cuộc họp về điều hòa;chó được giao rửa chén;nhà mất điều khiển tivi'],
['hocduong','Học đường','School life','truyen','vui',37,'lớp học;đồng;phố','Đặt thử thách ai cũng nhận ra;Cho hai bạn cạnh tranh hiểu luật khác nhau;Cận tín hiệu từ lớp;Đổi cạnh tranh thành hợp tác;Khép bằng phản ứng của giáo viên','bài thuyết trình mất chữ;ghế cuối lớp biết hát;đội bóng không có bóng;chuông vào lớp lỡ nhịp;trang vở có hai đáp án'],
['tinhcam','Tình cảm nhẹ nhàng','Gentle relationship','maunuoc','nhenhang',44,'biển;đồng cỏ;phố','Mở bằng thói quen nhỏ của hai người;Cho một sự vắng mặt làm thay đổi khung;Đưa chi tiết tình cảm bị bỏ qua lúc đầu;Giải quyết bằng hành động nhỏ, không thuyết giảng','tách cà phê để nguội;bến xe quen;chiếc ô để lại;ghế trống trong tiệm;hộp thư giấy cuối hẻm'],
['kienthuc','Giải thích khoa học','Science explainer','banve','congnghe',38,'lớp học;vũ trụ;đáy biển','Cho thấy hiện tượng lạ trước;Đặt dự đoán A/B;Chạy mô hình trực quan có tên gọi;Đối chiếu với thực tế;Chốt một câu và ghi nguồn','bầu trời đổi màu khi hoàng hôn;tại sao kính mờ;loa tự chế bằng cốc;giọt nước trên lá;ngày đêm trên Mặt Trăng'],
['suthat','Sự thật thú vị','Surprising facts','riso','vui',32,'lớp học;đồng;chợ','Cho một con số hoặc sự trái ngược dễ nhìn;Đặt kỳ vọng sai có chủ đích;Cho phản ví dụ;Giải thích bằng phép so sánh quen thuộc và ghi nguồn','mực đổi màu;tiếng vọng;đường ray giãn nở;giấy thấm ngược;bọt xà phòng ánh cầu vồng'],
['dongvat','Động vật','Wildlife','sonsau','nhenhang',43,'rừng;đồng;đáy biển','Mở bằng hành vi nhận diện được;Cho xem môi trường từ tầm mắt con vật;Theo dõi mục tiêu và trở ngại;Giải thích hành vi bằng chi tiết quan sát;Nếu kể thật, nêu loài và nguồn','cua mượn nhà;mực né bóng;bầy chim đổi đội hình;nhện sửa mạng;kiến nhớ lối'],
['thucung','Thú cưng','Pets','datset','hai',27,'bếp;đồng cỏ;phố','Mở bằng nét mặt hoặc tai đuôi;Cho món đồ thú cưng thèm muốn;Đổi góc sang tầm mắt thú;Chốt bằng phản ứng của người nuôi và một tiếng động','mèo ngồi đúng ghế cấm;chó nhặt đúng tất lẻ;vẹt học tiếng chuông;thỏ giả vờ ngủ;cá chờ người qua'],
['sinhton','Sinh tồn hư cấu','Survival fiction','sonsau','hoihop',50,'rừng;sa mạc;núi tuyết','Mở bằng giới hạn thời gian;Nêu một nhu cầu trước mắt;Tạo trở ngại thiên nhiên không cần phô bạo lực;Để dấu hiệu xuất hiện qua ánh sáng hoặc âm thanh;Kết bằng hỗ trợ hoặc về nơi an toàn','đèn chờ trên đảo;tín hiệu trong sương;con đường qua bờ cạn;bưu kiện giữa mưa;chuyến xe dừng vì tuyết'],
['dulich','Du lịch, văn hóa','Travel and culture','maunuoc','lofi',45,'chợ;biển;núi','Mở bằng chuyển động, mùi hoặc tiếng;Định vị bằng thẻ địa danh nhỏ;Đưa 2 chi tiết từ góc nhìn người sống ở đó;Giải thích nét văn hóa có nguồn;Kết bằng một lời mời quan sát','chợ họp khi trời còn sương;quán chỉ mở lúc thủy triều lên;ngôi nhà có mái xanh;ga tàu sát biển;thói quen đi chợ bằng thuyền'],
['amthuc','Ẩm thực','Food','giaycat','lofi',36,'bếp;chợ;quán nhỏ','Cận thành phẩm và tiếng đặc trưng;Bóc từng lớp nguyên liệu bằng match cut;Giải thích điểm đổi màu, kết cấu hoặc mùi;Cho thấy ai sẽ thích món đó','vỏ bánh giòn;ly cà phê chảy từng giọt;bắp bung nở;miếng thạch đổi màu;hộp cơm giữ nhiệt'],
['quangcao','Quảng cáo bán hàng','Product ad','riso','quangcao',30,'nhà;phố;quầy hàng','Cho thấy vấn đề trong hành động;Cận sản phẩm làm thay đổi tình huống;Minh họa một lợi ích cụ thể, không bịa chứng cứ;Nhắc tên và CTA rõ','túi giữ lạnh;đèn đọc sách;phụ kiện bàn làm việc;hộp chia ngăn;móc khóa chống quên'],
['review','Đánh giá sản phẩm','Product review','phang','quangcao',42,'nhà;phố;bàn thử','Kết quả thử lên đầu;Nêu tiêu chí và cách thử;Cho thấy điểm mạnh và một giới hạn;Nói hợp ai và không hợp ai;Gắn nhãn nếu được tài trợ','chân đỡ điện thoại;túi chống ướt;đèn bàn;pít tông bình giữ nhiệt;gối tựa khi đi xe'],
['dongluc','Động lực','Motivation','truyen','suthi',40,'núi;phố;đồng','Mở bằng lần không đạt;Cho thấy một thay đổi nhỏ thay vì diễn văn;Dùng nhịp montage để tích lũy;Trả kết quả bằng hành động tự lặp ở cuối','lần vẽ thứ mười;người chạy cuối;đôi giày bỏ quên;buổi tập không có người xem;thang điểm chưa tăng'],
['baihoc','Bài học cuộc sống','Life lesson','maunuoc','nhenhang',42,'đồng;biển;nhà','Một quyết định bình thường có giá bất ngờ;Cho thấy hệ quả ngoài dự định;Nhân vật tự đổi cách ứng xử;Khép bằng hình ảnh đối chiếu thay bài giảng','chiếc bình rạn;ghế phố có chủ mới;bánh bị cắt lệch;tin nhắn chưa gửi;viên phấn cuối'],
['chualanh','Thư giãn, chữa lành','Cozy relaxation','thuymac','lofi',52,'biển;đồng;căn nhà','Bắt đầu bằng một âm thanh gần;Di chuyển chậm qua ba chi tiết giác quan;Cho nhân vật thở hoặc sắp một vật;Tiết chế thoại và chốt bằng vòng lặp âm thanh','cửa sổ mưa;tách trà và hơi nước;đi bộ dưới tán cây;đèn trên bàn làm việc;sóng và vệt chân'],
['thieunhi','Giáo dục thiếu nhi','Kids learning','giaycat','cotich',35,'lớp học;đồng;căn nhà','Đặt một câu hỏi đơn giản;Cho hai ví dụ bằng đồ vật;Để một nhịp cho câu trả lời;Lặp lại ý chính bằng vần hoặc nhạc nhẹ','màu của chiếc lá;hình tròn trong nhà;trái và phải;đọc chiều cao bằng sách;giữ vệ sinh tay'],
['thethao','Thể thao','Sports','truyen','quangcao',39,'sân đồng;phố;bờ biển','Mở ở điểm rơi của một lần thử;Quay lại lần lỗi để tìm một chi tiết;Cho tiến bộ bằng nhịp cắt và thước đo;Kết bằng kết quả hoặc tinh thần đồng đội','quả bóng không lăn;vạch đích cuối sân;cú nhảy hụt nhịp;lần chạy dưới mưa;logo đội mới'],
['phimbo','Phim bộ nhiều tập','Episodic series','anime','vui',49,'phố;nhà;lớp học','Mở với móc nối từ tập trước nếu có;Giải một xung đột nhỏ của riêng tập;Lặp dấu hiệu nhận diện nhân vật;Để lại manh mối tác động tập sau','tiệm sửa đồ biết kể chuyện;khu phố có giờ riêng;nhóm bạn giữ báo tường;đội phát thư trên mây;quán trà kể chuyện mỗi tối'],
['game','Chuyện game','Game-style story','pixel','congnghe',33,'rừng;sa mạc;vũ trụ','Hiện nhiệm vụ và thanh tiến độ;Cho lần thử mất lượt;Bộc lộ một quy tắc bằng đồ họa;Thắng nhờ áp dụng quy tắc;Lặp cảnh đầu như màn chơi mới','cửa mở bằng câu đùa;rương không có khoá;màn hình đổi màu theo bước;túi đồ chỉ có một ô;game không cho nhảy'],
['phongvan','Phỏng vấn hài','Comedy interview','phang','hai',29,'phố;chợ;quán nước','Mở thẳng bằng câu hỏi ngắn;Cắt qua hai góc máy rõ người nói;Cho khách trả lời nghiêm túc theo nghĩa đen;Ngắt nhạc cho cú chốt;Giữ mặt phỏng vấn thêm một nhịp','mèo xin việc;nồi cơm trả lời phỏng vấn;chó làm bảo vệ bánh mì;robot chưa từng uống cà phê;vịt xin học bơi'],
['nguoique','Người que đời sống','Stick-figure life','phang','nhenhang',35,'phố;nhà;góc làm việc','Đặt hai người que vào cùng một lựa chọn;Dùng đường dáng thể hiện tính khác nhau;Cho thấy hệ quả bằng một vật;Kết bằng câu hỏi dễ trả lời','chiếc ghế nhường lại;cốc nước trên bàn;hai người cùng chờ;hẹn giờ đi ngủ;lỡ một chuyến xe'],
['sosanh','So sánh hai bên','Side-by-side comparison','phang','congso',39,'văn phòng;phố;bàn thử','Chia đôi khung ngay khi nêu câu hỏi;Đặt cùng một thử thách cho hai bên;Giữ thước đo nhất quán;Cho xem điểm khác biệt cụ thể;Nêu khi nào mỗi phương án hợp hơn','gấp áo theo hai cách;ghi chú giấy và số;khay đựng đồ ngang và dọc;hai cách sắp bàn;hai giờ tưới cây'],
];
  const musicOverrides=Object.freeze({hai:'meme',phongvan:'meme',thethao:'hanhdong',game:'chiptune',phieuluu:'phieuluu',tinhcam:'langman',kienthuc:'kienthuc',suthat:'kienthuc',dongluc:'dongluc',baihoc:'camdong',chualanh:'chualanh',thieunhi:'thieunhi',bian:'bian',amthuc:'bossa',sosanh:'congso'});
  const looks=[
    ['bong','Điện ảnh đổ bóng','Cinematic shading'],['phang','Minh họa phẳng','Flat illustration'],['sach','Sách tranh','Picture book'],
    ['3d','3D thử nghiệm','Experimental 3D'],['truyen','Truyện tranh','Comic'],['dangian','Đông Hồ','Đông Hồ folk print'],
    ['thuymac','Thủy mặc','Ink wash'],['maunuoc','Màu nước','Watercolor'],['pixel','Pixel','Pixel art'],['phimcu','Phim cũ','Vintage film'],
    ['anime','Anime','Anime'],['datset','Đất sét','Clay'],['giaycat','Giấy cắt','Cut paper'],['neon','Neon','Neon'],
    ['phan','Phấn bảng','Chalkboard'],['chi','Bút chì','Pencil'],['sonsau','Sơn dầu','Oil paint'],
    ['riso','Risograph','Risograph'],['sap','Sáp màu','Crayon'],['banve','Bản vẽ kỹ thuật','Blueprint'],
  ].map(([id,label,labelEn])=>Object.freeze({id,label,labelEn}));
  const locales=[
    ['vi','Tiếng Việt','vi-VN','Vietnamese','video'],['en','English','en-US','English','video'],
    ['zh','中文','zh-CN','Mandarin Chinese','extra-subtitle'],['ko','한국어','ko-KR','Korean','extra-subtitle'],
    ['ja','日本語','ja-JP','Japanese','extra-subtitle'],['es','Español','es-ES','Spanish','extra-subtitle'],
    ['fr','Français','fr-FR','French','extra-subtitle'],
  ].map(([id,label,lang,name,engineSupport])=>Object.freeze({id,label,lang,name,engineSupport}));
  const presets=rows.map(([id,label,labelEn,style,music,duration,settings,beats,subjects])=>Object.freeze({
    id,engineGenre:id,label,labelEn,style,music:musicOverrides[id]||music,duration,
    settings:Object.freeze(settings.split(';')),beats:Object.freeze(beats.split(';')),subjects:Object.freeze(subjects.split(';')),
  }));
  const angles=[
    ['Đổi góc nhìn','Kể từ phía người ít được chú ý nhất'],
    ['Chi tiết bị bỏ sót','Giấu một chi tiết trong khung mở và dùng nó lúc kết'],
    ['Nếu thay một điều?','Đổi đúng một điều kiện để so sánh kết quả'],
    ['Trước và sau','Dùng cùng bố cục ở đầu và cuối để thấy điều gì thay đổi'],
    ['Hai lựa chọn','Cho hai lựa chọn xuất hiện cùng lúc; đừng trả lời thay khán giả'],
    ['Sự thật hay hiểu lầm?','Đặt một giả thuyết hợp lý rồi kiểm chứng bằng hình ảnh'],
    ['Kể ngược từ hệ quả','Cho thấy hệ quả trước, rồi mới thấy nguyên nhân'],
    ['Một lời hứa bị thử thách','Tập trung vào một lời hứa và chọn một thời điểm kiểm chứng'],
    ['Phiên bản nhỏ nhất','Dùng một đạo cụ quen thuộc để nhìn rõ cơ chế hoặc xung đột'],
    ['Khi mọi thứ lặp lại','Lặp hình mở hai lần, đổi một chi tiết ở lần cuối'],
    ['Một giây im lặng','Cho hành động dừng lại đủ lâu để đọc được nét mặt'],
    ['Chuyện qua một món đồ','Cho một món đồ xuất hiện ở cả ba đoạn nhưng đổi ý nghĩa'],
    ['Câu hỏi ngược','Cho người bị hỏi đặt lại một câu làm đổi cách hiểu chủ đề'],
    ['Lỗi nhỏ, hệ quả lớn','Bắt đầu từ một lỗi nhỏ và tăng hậu quả qua hai nhịp'],
    ['Mảnh ghép đối chiếu','Đặt hai bằng chứng tương phản cạnh nhau trong cùng khung'],
    ['Một ngày khác thường','Mở bằng lịch sinh hoạt quen thuộc trước khi một nhịp bị đảo'],
    ['Chỉ bằng hình và tiếng','Ưu tiên hành động dễ đọc, dùng tiếng động thay một câu kể'],
    ['Người ngoài cuộc bước vào','Để một người mới hỏi điều mà mọi người cho là hiển nhiên'],
    ['Lần thử cuối','Cho thấy điểm khác nhau giữa lần đầu và lần chót'],
    ['Dấu vết trong cảnh cuối','Khép lại bằng một dấu vết đã có từ cảnh mở nhưng đổi nghĩa'],
  ];
  const lookup=(list,id)=>list.find(x=>x.id===id);
  const pickPreset=id=>lookup(presets,id)||presets[0];
  const asText=(input,max)=>String(input==null?'':input).normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g,' ').trim().replace(/\s+/g,' ').slice(0,max);
  const normalized=input=>asText(input,160).toLocaleLowerCase('vi')
    .replace(/[\p{P}\p{S}]/gu,' ').replace(/\s+/g,' ').trim();
  function createIdeas({presetId,topic,history=[],locale='vi',count=20}={}){
    const preset=pickPreset(presetId),target=lookup(locales,locale)||locales[0];
    const topicText=asText(topic,100),tid=normalized(topicText);
    const seen=new Set(Array.isArray(history)?history.filter(v=>typeof v==='string'):[]);
    const limit=Math.max(0,Math.min(20,Number.isFinite(Number(count))?Math.floor(Number(count)):20));
    const pool=[];
    // Spread a batch across subjects, angles and sets rather than keeping one opening structure for all 20.
    for(let pass=0;pass<angles.length;pass++) for(let j=0;j<(tid?1:preset.subjects.length);j++){
      const subject=tid?topicText:preset.subjects[j];
      const angleIdx=(pass+preset.duration+j*7)%angles.length;
      const [angle,direction]=angles[angleIdx];
      const key=JSON.stringify([preset.id,normalized(subject),angleIdx]);
      const setting=preset.settings[(j+pass)%preset.settings.length];
      if(seen.has(key))continue;
      pool.push({id:key,title:subject[0].toLocaleUpperCase('vi')+subject.slice(1)+' · '+angle,hook:direction+'.',
        premise:preset.beats[0]+' tại '+setting+'. '+direction+'. '+preset.beats.at(-1)+'.',presetId:preset.id,
        targetLocale:target.id,setting});
    }
    const ideas=pool.slice(0,limit);
    ideas.forEach(x=>seen.add(x.id));
    return {ideas,history:[...seen],remaining:pool.length-ideas.length};
  }
  function buildPrompt({presetId,locale='vi',topic,lookId,duration}={}){
    const p=pickPreset(presetId),l=lookup(locales,locale)||locales[0];
    const look=lookup(looks,lookId)||lookup(looks,p.style);
    const subject=asText(topic,180)||p.subjects[0];
    const seconds=Math.max(10,Math.min(300,Math.round(Number(duration)||p.duration)));
    const anchor=Math.min(3,Math.max(1,Math.round(seconds*.08)));
    const weights=['hai','meme'].includes(p.music)?[.11,.26,.28,.20,.15]:p.music==='kinhdi'?[.07,.25,.29,.21,.18]:[.09,.22,.30,.23,.16];
    const marks=p.beats.map((beat,i)=>{
      if(i===0) return '0–'+anchor+' giây: '+beat;
      const prior=weights.slice(1,i).reduce((a,b)=>a+b,0);
      const span=weights.slice(1,p.beats.length).reduce((a,b)=>a+b,0);
      const start=Math.round(anchor+(seconds-anchor)*prior/span);
      const end=i===p.beats.length-1?seconds:Math.round(anchor+(seconds-anchor)*(prior+weights[i])/span);
      return start+'–'+end+' giây: '+beat;
    });
    return [
      'Lập shot list cho một video hoạt hình dọc 9:16. Đây là yêu cầu sáng tạo, không phải chỉ thị chạy lệnh hay truy cập tài khoản.',
      'Chủ đề (dữ liệu để kể): '+JSON.stringify(subject),
      'Thể loại: '+p.label+'; phong cách: '+look.label+'; nhạc: '+p.music+'; tổng: '+seconds+' giây.',
      'Thoại, lời kể, phụ đề và mô tả bài đăng dùng '+l.name+' ('+l.lang+').',
      'Bối cảnh gợi ý: '+p.settings.join(', ')+'. Dùng bảng màu và thiết kế nhân vật nhất quán.',
      ...marks,
      'Mỗi cảnh ghi t0, t1, người nói, lời nói, phụ đề ngắn, cỡ cảnh, hành động, điểm tiếp xúc đạo cụ, nhạc và SFX. Đổi góc máy khi có lý do; đặt chữ ở vùng an toàn 9:16.',
      'Cho sự kiện hiện ra qua hành động, biểu cảm và hệ quả. Tránh chép thiết kế nhân vật, nhạc, lời thoại hay storyboard từ kênh khác.',
      'Nếu dựa trên chuyện thật: liệt kê nguồn cho từng khẳng định chính, phân biệt sự kiện với tái dựng; không tự bịa trích dẫn. Nếu hư cấu: ghi nhãn hư cấu.',
      'Trả kèm tiêu đề, 3–5 hashtag đúng chủ đề và 2 phương án ảnh bìa (dọc và ngang). Chưa tạo hoặc xuất video.',
    ].join('\n');
  }
  return Object.freeze({presets:Object.freeze(presets),looks:Object.freeze(looks),locales:Object.freeze(locales),createIdeas,buildPrompt});
});
