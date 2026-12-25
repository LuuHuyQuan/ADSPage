// Chữ ngắn của giao diện: nút, nhãn, lời nhắc. Chủ trang sửa ở mục "Chữ trên giao diện" trong trang quản trị.
// Mỗi dòng là [tiếng Việt, tiếng Anh]. Câu tiếng Việt cũng là khóa để gọi t('…') trong mã, nên đừng đổi ở đây sau khi trang đã chạy.
export const LABEL_GROUPS = [
  ['Tên các trang', [
    ['Trang chủ', 'Home'], ['Giới thiệu', 'About'], ['Dịch vụ', 'Services'], ['Bài viết', 'Articles'], ['Liên hệ', 'Contact'], ['Chính sách', 'Policies'],
  ]],
  ['Nút và liên kết', [
    ['Gọi ngay', 'Call now'], ['Gọi', 'Call'], ['Nhắn Zalo', 'Message on Zalo'], ['Mở Zalo', 'Open Zalo'], ['Mở Messenger', 'Open Messenger'], ['Gửi email', 'Send email'],
    ['Tìm hiểu thêm', 'Learn more'], ['Xem tất cả dịch vụ', 'See all services'], ['Xem tất cả bài viết', 'See all articles'], ['Mở Google Maps', 'Open Google Maps'], ['Hỏi về', 'Ask about'],
    ['Chưa thấy câu trả lời?', 'Can’t find your answer?'], ['Hỏi qua Zalo', 'Ask on Zalo'],
  ]],
  ['Biểu mẫu', [
    ['Để lại số, chúng tôi gọi lại', 'Leave your number, we’ll call back'], ['Tên của bạn', 'Your name'], ['Số điện thoại', 'Phone number'], ['Dịch vụ cần hỗ trợ', 'Service you need'],
    ['Chưa rõ, cần tư vấn', 'Not sure, I need advice'], ['Bạn đang gặp vấn đề gì?', 'What problem are you facing?'], ['Gọi lại cho tôi', 'Call me back'], ['Gửi yêu cầu', 'Send request'], ['Đang gửi…', 'Sending…'],
    ['Đừng gửi mật khẩu hoặc mã OTP qua biểu mẫu này.', 'Don’t send passwords or OTP codes through this form.'],
    ['Đã gửi yêu cầu', 'Request sent'], ['Chúng tôi sẽ gọi lại trong giờ làm việc', 'We will call you back during working hours'], ['Nhắn Zalo nếu cần gấp', 'Message us on Zalo if it’s urgent'],
  ]],
  ['Báo lỗi', [
    ['Hãy nhập tên của bạn.', 'Please enter your name.'], ['Số điện thoại chưa đúng. Hãy kiểm tra lại.', 'That phone number doesn’t look right. Please check it.'],
    ['Bạn đã gửi nhiều lần. Hãy thử lại sau 10 phút hoặc nhắn Zalo.', 'You have sent several requests. Try again in 10 minutes or message us on Zalo.'],
    ['Chưa gửi được. Hãy thử lại hoặc nhắn Zalo cho chúng tôi.', 'We could not send your request. Please try again or message us on Zalo.'],
    ['Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.', 'Can’t reach the server. Check your connection and try again.'], ['Có lỗi xảy ra. Hãy thử lại.', 'Something went wrong. Please try again.'],
    ['Trình duyệt đang tắt JavaScript nên chưa gửi được. Hãy gọi hoặc nhắn Zalo cho chúng tôi.', 'JavaScript is off in your browser, so this form can’t be sent. Please call or message us on Zalo.'],
    ['Không tìm thấy trang', 'Page not found'], ['Về trang chủ', 'Go to the home page'],
  ]],
  ['Trang dịch vụ', [
    ['Bạn *nhận được gì*', 'What you *get*'], ['Trường hợp *thường gặp*', 'Cases we *often see*'], ['Chuẩn bị *trước khi nhắn*', 'Before you *message us*'], ['Hỏi thêm về *dịch vụ này*', 'More about *this service*'],
    ['Dịch vụ *khác*', 'Other *services*'], ['Phù hợp với:', 'Good for:'], ['Tìm dịch vụ', 'Search services'], ['Chưa có dịch vụ nào khớp với', 'No service matches'],
  ]],
  ['Trang bài viết', [
    ['Tất cả', 'All'], ['Chủ đề', 'Topics'], ['phút đọc', 'min read'], ['Trong bài này', 'In this article'], ['Bài viết *khác*', 'More *articles*'],
  ]],
  ['Tìm kiếm', [
    ['Tìm kiếm', 'Search'], ['Bạn cần tìm gì?', 'What are you looking for?'], ['Ví dụ: bị hack, tick xanh', 'For example: hacked, verification'], ['Không tìm thấy gì cho', 'Nothing found for'], ['Nhắn Zalo để hỏi trực tiếp', 'Ask us on Zalo'],
  ]],
  ['Trang liên hệ', [
    ['Điện thoại', 'Phone'], ['Giờ làm việc', 'Hours'], ['Bản đồ', 'Map'], ['Kênh liên hệ', 'Ways to reach us'],
  ]],
  ['Chữ đọc cho người khiếm thị, không hiện trên màn hình', [
    ['Đến nội dung chính', 'Skip to main content'], ['Điều hướng chính', 'Main navigation'], ['Đường dẫn trang', 'Breadcrumb'], ['Liên kết cuối trang', 'Footer links'], ['Mở danh sách dịch vụ', 'Show all services'],
    ['Mở menu', 'Open menu'], ['Đóng menu', 'Close menu'], ['Đóng', 'Close'], ['Lên đầu trang', 'Back to top'], ['Thông tin nhanh', 'Quick facts'], ['băng ảnh', 'carousel'], ['Ảnh', 'Image'], ['Ảnh trước', 'Previous image'], ['Ảnh sau', 'Next image'],
    ['Dừng tự chuyển ảnh', 'Pause slideshow'], ['Tự chuyển ảnh', 'Play slideshow'], ['Kéo để so sánh trước và sau', 'Drag to compare before and after'],
  ]],
];

export const LABELS = LABEL_GROUPS.flatMap(([, items]) => items);
