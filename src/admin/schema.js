// Mô tả các ô nhập của trang quản trị. Thêm trường mới: khai báo ở server/default-content.js rồi thêm một dòng ở đây.
const text = (key, label, hint) => ({ key, label, hint, type: 'text' });
const area = (key, label, hint) => ({ key, label, hint, type: 'area' });
const image = (key, label, hint) => ({ key, label, hint, type: 'image' });
const toggle = (key, label) => ({ key, label, type: 'toggle' });
const list = (key, label, noun, titleKey, fields) => ({ key, label, noun, titleKey, fields, type: 'list' });
const visible = toggle('visible', 'Hiện phần này trên trang');

export const SECTIONS = [
  { id: 'settings', name: 'Thông tin chung', fields: [
    text('brand', 'Tên thương hiệu'),
    image('logo', 'Logo', 'Nên dùng ảnh PNG nền trong suốt. Để trống thì hiện tên thương hiệu.'),
    text('phone', 'Số điện thoại'),
    text('zalo', 'Số Zalo', 'Chỉ nhập số. Mọi nút Zalo trên trang đều dùng số này.'),
    text('email', 'Email'),
    text('facebook', 'Fanpage Facebook', 'Dán đường dẫn bắt đầu bằng https://. Kênh nào để trống thì không hiện trên trang.'),
    text('messenger', 'Messenger', 'Ví dụ: https://m.me/ten-fanpage'),
    text('tiktok', 'TikTok', 'Ví dụ: https://www.tiktok.com/@ten-kenh'),
    text('instagram', 'Instagram', 'Ví dụ: https://www.instagram.com/ten-trang'),
    text('youtube', 'YouTube', 'Ví dụ: https://www.youtube.com/@ten-kenh'),
    text('address', 'Địa chỉ'),
    text('hours', 'Giờ làm việc'),
    text('mapQuery', 'Địa điểm trên bản đồ', 'Nhập địa chỉ như khi tìm trên Google Maps.'),
    text('seoTitle', 'Tiêu đề trên Google'),
    area('seoDescription', 'Mô tả trên Google'),
    area('disclaimer', 'Ghi chú cuối trang'),
  ] },
  { id: 'hero', name: 'Banner đầu trang', fields: [
    list('slides', 'Các ảnh banner tự chuyển', 'banner', 'title', [
      image('image', 'Ảnh banner', 'Ảnh ngang, rộng từ 1600px. Ảnh hiện nguyên màu ở nửa bên phải banner.'),
      { key: 'focus', label: 'Giữ phần nào của ảnh khi bị cắt', type: 'select', options: { left: 'Bên trái', center: 'Ở giữa', right: 'Bên phải' } },
      text('title', 'Tiêu đề, dòng đầu'), text('highlight', 'Tiêu đề, dòng sau'), area('description', 'Mô tả'),
    ]),
    text('primaryButton', 'Chữ trên nút Zalo'), text('secondaryButton', 'Chữ trên nút xem dịch vụ'),
  ] },
  { id: 'highlights', name: 'Dịch vụ nổi bật', fields: [visible, list('items', 'Các mục', 'mục', 'title', [text('title', 'Tiêu đề'), text('text', 'Mô tả ngắn')])] },
  { id: 'compare', name: 'So sánh trước và sau', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), image('image', 'Ảnh bìa trang mẫu', 'Dùng ảnh cửa hàng thật sẽ đẹp nhất.'), text('beforeTitle', 'Trước: tiêu đề'), area('beforeText', 'Trước: mô tả'), text('afterTitle', 'Sau: tiêu đề'), area('afterText', 'Sau: mô tả')] },
  { id: 'services', name: 'Dịch vụ', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'),
    list('items', 'Danh sách dịch vụ', 'dịch vụ', 'title', [text('title', 'Tên dịch vụ'), area('text', 'Mô tả ngắn'), area('details', 'Nội dung chi tiết', 'Hiện khi khách bấm Xem chi tiết.'), area('includes', 'Khách nhận được gì', 'Mỗi dòng một ý.'), image('image', 'Ảnh dịch vụ', 'Dịch vụ có ảnh hiện ở hàng ảnh phía trên. Dịch vụ không có ảnh hiện trong danh sách chữ bên dưới.')]) ] },
  { id: 'recovery', name: 'Hành trình mở khóa', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), image('image', 'Ảnh minh họa'), list('items', 'Các bước', 'bước', 'title', [text('title', 'Tên bước'), area('text', 'Mô tả')])] },
  { id: 'ads', name: 'Các kênh quảng cáo', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), list('items', 'Kênh quảng cáo', 'kênh', 'title', [image('image', 'Ảnh'), text('title', 'Tên kênh'), area('text', 'Mô tả'), area('points', 'Các ý chính', 'Mỗi dòng một ý.'), text('goodFor', 'Phù hợp với')])] },
  { id: 'about', name: 'Giới thiệu', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), image('image', 'Ảnh giới thiệu', 'Để trống thì chỉ hiện chữ.'), list('points', 'Các ý chính', 'ý', 'text', [text('text', 'Nội dung')])] },
  { id: 'process', name: 'Quy trình', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), list('items', 'Các bước', 'bước', 'title', [image('image', 'Ảnh của bước', 'Ảnh đổi theo bước khách đang đọc. Bỏ trống hết thì chỉ hiện chữ.'), text('time', 'Thời gian'), text('title', 'Tên bước'), area('text', 'Mô tả')])] },
  { id: 'stats', name: 'Con số', fields: [visible, list('items', 'Các con số', 'con số', 'label', [text('value', 'Con số'), text('label', 'Ý nghĩa')])] },
  { id: 'team', name: 'Đội ngũ', fields: [visible, text('title', 'Tiêu đề'), area('description', 'Mô tả'), list('items', 'Thành viên', 'thành viên', 'name', [image('photo', 'Ảnh chân dung'), text('name', 'Họ và tên'), text('role', 'Vai trò'), area('text', 'Giới thiệu')])] },
  { id: 'testimonials', name: 'Nhận xét', fields: [visible, text('title', 'Tiêu đề'), list('items', 'Nhận xét', 'nhận xét', 'name', [image('photo', 'Ảnh khách hàng'), text('name', 'Tên'), text('role', 'Chức vụ, công ty'), area('text', 'Nội dung')])] },
  { id: 'policy', name: 'Chính sách', fields: [visible, text('title', 'Tiêu đề'), list('items', 'Các mục', 'mục', 'title', [text('title', 'Tiêu đề'), area('text', 'Nội dung', 'Để trống một dòng để tách đoạn.')])] },
  { id: 'faq', name: 'Câu hỏi thường gặp', fields: [visible, text('title', 'Tiêu đề'), list('items', 'Câu hỏi', 'câu hỏi', 'question', [text('question', 'Câu hỏi'), area('answer', 'Trả lời')])] },
  { id: 'cta', name: 'Lời kêu gọi', fields: [visible, text('title', 'Tiêu đề'), area('text', 'Mô tả'), text('button', 'Chữ trên nút'), image('image', 'Ảnh bên cạnh', 'Để trống thì chỉ hiện chữ.')] },
  { id: 'contact', name: 'Phần liên hệ', fields: [text('title', 'Tiêu đề'), area('description', 'Mô tả'), image('image', 'Ảnh văn phòng'), toggle('showMap', 'Hiện bản đồ')] },
];
