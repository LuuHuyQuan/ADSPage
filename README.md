# FagePage

Trang web React kèm back-end Node.js và trang quản trị.

## Chạy trên máy

    npm install
    npm run dev

- Trang web: http://localhost:5180
- Quản trị: http://localhost:5180/admin

Lần đầu chạy, cửa sổ lệnh hiện một liên kết để tạo mật khẩu quản trị.

## Chạy thật trên máy chủ

    npm run build
    npm start

Cần Node.js 22 trở lên và HTTPS (đặt sau Nginx, Caddy hoặc IIS). Biến môi trường tùy chọn:

- `PORT`: cổng, mặc định 5180
- `HOST`: mặc định 127.0.0.1, đặt 0.0.0.0 nếu cần truy cập trực tiếp từ máy khác
- `DATA_DIR`: nơi lưu dữ liệu, mặc định là thư mục `data`

## Dữ liệu

Mọi thứ nằm trong thư mục `data`: nội dung, ảnh, yêu cầu của khách, mật khẩu (đã băm). Sao lưu thư mục này là đủ.
`content.backup.json` là bản nội dung ngay trước lần lưu gần nhất.

Quên mật khẩu: tắt máy chủ, xóa `data/admin.json`, chạy lại và mở liên kết thiết lập mới.

## Ảnh mẫu

Ảnh mặc định lấy trực tiếp từ Unsplash. Đổi bằng ảnh của bạn trong trang quản trị, ảnh tải lên được lưu ở `data/uploads`.

## Kiểm thử

    npm test
