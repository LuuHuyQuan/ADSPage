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
- `SITE_URL`: địa chỉ thật của trang, ví dụ `https://tenmien.vn`, nên đặt khi chạy thật
- `DATA_DIR`: nơi lưu dữ liệu, mặc định là thư mục `data`

Máy chủ đứng trước phải gửi kèm địa chỉ của khách, nếu không mọi khách bị tính chung một giới hạn số lần gửi. Với Nginx:

    location / {
        proxy_pass http://127.0.0.1:5180;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        client_max_body_size 10m;
    }

Caddy tự gửi các thông tin này. Với IIS, cần bật gửi `X-Forwarded-For` và `X-Forwarded-Proto`.

## Các trang

Trang chủ, `/gioi-thieu`, `/dich-vu`, `/bai-viet`, `/lien-he`, `/chinh-sach`. Mỗi dịch vụ và mỗi bài viết có trang riêng, ví dụ `/dich-vu/mo-khoa-tai-khoan`. Bản tiếng Anh thêm `/en` ở đầu.

Thêm dịch vụ hoặc bài viết trong trang quản trị là có ngay trang mới, menu, ô tìm kiếm và `/sitemap.xml` tự cập nhật. Khi trang đã chạy thật, khai báo `https://tenmien.vn/sitemap.xml` trong Google Search Console.

Cách soạn chữ:

- Tiêu đề: đặt chữ giữa hai dấu `*` để tô màu chính, ví dụ `Bạn cần *việc gì*?`
- Bài viết: `## ` là tiêu đề, `- ` là gạch đầu dòng, `1. ` là đánh số, `**chữ đậm**`, `[chữ](địa chỉ)` là liên kết (có nút **Chèn liên kết**), dòng trống tách đoạn

## Sửa gì ở đâu trong trang quản trị

- **Thông tin chung**: tên, logo, biểu tượng trên tab, điện thoại, mạng xã hội, ảnh khi chia sẻ liên kết
- **Màu sắc**: màu chính và màu nền tối, các sắc độ khác tự tính và luôn giữ chữ dễ đọc
- **Menu và thanh gọi**, **Chân trang**: thêm, bớt, đổi thứ tự liên kết, đổi nút
- **Bố cục các trang**: xếp thứ tự, thêm hoặc bỏ từng khối trên từng trang
- **Chữ trên giao diện**: mọi nút, nhãn biểu mẫu, câu báo lỗi. Gõ chữ đang thấy trên trang để tìm
- Các mục còn lại là nội dung của từng khối. Dịch vụ và bài viết có ô **Tạm ẩn**

Người viết mã: chữ mới của giao diện phải khai báo ở `shared/labels.js`, khối mới ở `shared/blocks.js` và `src/site/Blocks.jsx`.

## Hai ngôn ngữ

Tiếng Việt ở `/`, tiếng Anh ở `/en`. Trong trang quản trị, chọn **English** phía trên biểu mẫu để sửa bản dịch. Ô nào để trống thì trang tiếng Anh dùng chữ tiếng Việt.

## Dữ liệu

Mọi thứ nằm trong thư mục `data`: nội dung, ảnh, yêu cầu của khách, mật khẩu (đã băm). Sao lưu thư mục này là đủ.
`content.backup.json` là bản nội dung ngay trước lần lưu gần nhất.

Quên mật khẩu: tắt máy chủ, xóa `data/admin.json`, chạy lại và mở liên kết thiết lập mới.

## Ảnh mẫu

Ảnh mặc định lấy trực tiếp từ Unsplash. Đổi bằng ảnh của bạn trong trang quản trị, ảnh tải lên được lưu ở `data/uploads`. Máy chủ tự thu nhỏ, chuyển sang WebP và xóa thông tin vị trí trong ảnh.

## Kiểm thử

    npm test
