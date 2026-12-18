# KukuVideo

Ứng dụng web dựng video hoạt hình dọc từ kịch bản do người dùng cung cấp. Mở bằng trình duyệt hiện đại; không cần build hoặc cài backend cho phiên bản này.

## Chạy thử
```sh
python3 -m http.server 8000
```
Mở `http://localhost:8000/`. Nhập kịch bản, chia cảnh, xem trước, xuất video, rồi tải kết quả ở phần video xuất. Định dạng MP4 hoặc WebM phụ thuộc bộ mã hóa của trình duyệt. Có thể nhập giọng thu sẵn; giọng đọc xem trước của hệ điều hành không nhất thiết được ghi vào clip.

## Bản web độc lập
- Ý tưởng mẫu, chia cảnh, dòng thời gian, nhân vật, phụ đề, tải giọng, ảnh và bản xem trước chạy phía trình duyệt.
- Các nút gọi Claude gốc cần môi trường Claude cung cấp API `window.claude`; lưu trữ tĩnh không cấp API này. Có thể dùng nội dung mẫu hoặc dán kịch bản thủ công.
- Three.js, JSZip, Piper/ONNX và font tải theo nhu cầu từ các nhà cung cấp được khai báo trong HTML. Không đặt API key trong file.
- Bản này dùng bộ nhớ trình duyệt, không có tài khoản, máy chủ render hay đồng bộ đám mây.
- Repo có thể dùng GitHub Pages (Deploy from a branch → main / root), hoặc tải thư mục chứa index.html lên một dịch vụ hosting tĩnh. Không cần đưa thư mục .git lên host.

## Kiểm tra cú pháp
```sh
node tests/check-source.cjs
```

## Nhánh thử nghiệm giọng Việt trong trình duyệt

Chạy Node 22 trở lên, Chrome mới và các lệnh sau từ thư mục dự án.

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8210 --bind 127.0.0.1 --directory dist
```

Mở http://127.0.0.1:8210/. Khi triển khai web tĩnh, chỉ dùng nội dung thư mục dist đã build. Lệnh trên trang chính của repo vẫn dùng được cho chức năng cũ. Giọng AI cần runtime trong dist.

1. Chọn demo phỏng vấn hoặc mở JSON theo [định dạng cảnh](docs/SCENE-FORMAT.md). Đặt who là mate cho người hỏi (F1) và main cho khách (M1). Có thể thay lời ở tab Cảnh.
2. Đọc giấy phép, xác nhận nếu đồng ý và bấm Thử giọng AI Việt. Cần tải gần 400 MB từ Hugging Face lần đầu. Trình duyệt chạy mô hình bằng WebAssembly. Câu thoại không được gửi tới dịch vụ TTS. Máy thiếu RAM hoặc mạng chặn tải mô hình có thể dùng bản thu thủ công.
3. Nghe lại từng cảnh. Tạo lại giọng khi đổi lời. Mốc phụ đề được ước lượng theo sóng âm. Bật âm thanh khi xuất. Kiểm tra tệp tải xuống vì MediaRecorder có thể mất khung khi máy bận. Giữ thông báo giọng AI khi đăng video.
4. Bản tĩnh không tích hợp khóa. Nếu cần Gemini, sau bước build có thể chạy riêng `node tools/local.mjs` trên loopback với GEMINI_API_KEY trong môi trường máy chủ. Chỉ gửi prompt sau xác nhận. Bản nháp cần duyệt từng cảnh sau khi sửa và tạo tiếng.

### Kiểm tra

```sh
node tools/sync-editor.cjs --check
node tests/check-source.cjs
node tests/studio-test.cjs
node catalog-test.cjs index.html
node tests/local.mjs
npm install --ignore-scripts --no-save --package-lock=false playwright-core@1.66.0
KUKU_PORT=8210 node tests/review-ui.cjs
node tests/neural-ui.cjs /path/to/local-model-cache /path/to/new-result
```

Thử nghiệm neural chỉ dùng với bản sao mô hình đúng phiên bản đã chấp nhận điều khoản, có thư mục onnx và voice_styles. Bộ kiểm thử chạy trình duyệt riêng, chuyển yêu cầu tải mô hình sang bộ nhớ đệm trên máy và ghi kết quả vào thư mục mới. Không đưa tệp kết quả, mô hình hoặc dữ liệu cá nhân vào Git. Khi sửa studio-init.js hoặc studio-start.js, chạy node tools/sync-editor.cjs trước khi build.
