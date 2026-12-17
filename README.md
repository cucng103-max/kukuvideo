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
