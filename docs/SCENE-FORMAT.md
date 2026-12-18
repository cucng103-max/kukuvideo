# Shot list KukuVideo Studio

JSON thuần hoặc một khối mã JSON. Đầu vào tối đa 140.000 ký tự, 90 cảnh, 360 giây; mỗi cảnh 1–15 giây. Thuộc tính không biết không được chạy như code và kiểu không hỗ trợ về mặc định.

```json
{
  "title": "Mèo Mun xin việc",
  "en": "A cat walks into an interview",
  "genre": "phongvan",
  "look": "bong",
  "music": "kv_deadpan",
  "mode": "interview",
  "shots": [
    {"vi": "Bạn thường đến văn phòng lúc mấy giờ?", "en": "When do you usually arrive?", "dur": 3.5, "bg": "vanphong", "who": "mate", "face": "nghi"},
    {"vi": "Lúc nắng chiếu tới cái ghế.", "en": "When the sun reaches my chair.", "dur": 4, "bg": "vanphong", "who": "main", "sticker": "kv_cat", "sfx": "kv_click"}
  ]
}
```

- Lời: vi, en, zh, ko, ja, es, fr; mỗi cảnh cần ít nhất một lời. VI/EN là hai track chính, các tiếng khác là phụ đề. Không xem giọng preview là giọng đã ghi vào MP4.
- mode: story hoặc interview; who: main hoặc mate; char và mate có thể là ID của nhân vật đang có.
- act, cam, face và bg lấy từ danh sách trong prompt do Studio tạo. Thêm backdrop trong studio-start.js bằng GBG và đăng ký OPT.bg, OPT_EN.bg. mark là overlay dùng cho demo (signal, glow, gear, beam).
- Sau này nên có JSON schema đánh phiên bản, asset ref an toàn, lớp thoại và mốc âm vị, export job có tiến độ. Tách phần render/backend khỏi ứng dụng tĩnh. Không nhận khóa API trong mã hoặc HTML/mã chạy từ mô hình.
