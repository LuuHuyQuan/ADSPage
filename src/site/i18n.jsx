import { createContext, use } from 'react';

// Chữ cố định của giao diện. Nội dung sửa được nằm trong trang quản trị, không nằm ở đây.
const EN = {
  'Đến nội dung chính': 'Skip to main content', 'về đầu trang': 'back to top', 'Điều hướng chính': 'Main navigation',
  'Đóng menu': 'Close menu', 'Mở menu': 'Open menu', 'Dịch vụ': 'Services', 'Quảng cáo': 'Advertising', 'Về chúng tôi': 'About us',
  'Quy trình': 'Process', 'Đội ngũ': 'Team', 'Hỏi đáp': 'FAQ', 'Liên hệ': 'Contact', 'Chính sách': 'Policies', 'Nhắn Zalo': 'Message on Zalo', 'Gọi điện': 'Call us',
  'băng ảnh': 'carousel', 'Giới thiệu': 'Introduction', 'Ảnh trước': 'Previous image', 'Ảnh sau': 'Next image', 'Dừng tự chuyển ảnh': 'Pause slideshow',
  'Tự chuyển ảnh': 'Play slideshow', 'Ảnh': 'Image', 'Ví dụ: mất giỏ hàng': 'For example: shop violation', 'Tìm dịch vụ': 'Search services',
  'Chưa có dịch vụ nào khớp với': 'No service matches', 'Nhắn Zalo để hỏi trực tiếp': 'Ask us on Zalo', 'Đóng': 'Close', 'Bạn nhận được': 'What you get',
  'Để lại số điện thoại': 'Leave your number', 'Hỏi về': 'Ask about', 'Phù hợp với:': 'Good for:', 'Thông tin nhanh': 'Quick facts',
  'Chưa thấy câu trả lời?': 'Can’t find your answer?', 'Hỏi qua Zalo': 'Ask on Zalo', 'Liên kết cuối trang': 'Footer links', 'Đã gửi yêu cầu': 'Request sent',
  'Chúng tôi sẽ gọi lại trong giờ làm việc': 'We will call you back during working hours', 'Nhắn Zalo nếu cần gấp': 'Message us on Zalo if it’s urgent', 'Tên của bạn': 'Your name',
  'Số điện thoại': 'Phone number', 'Dịch vụ cần hỗ trợ': 'Service you need', 'Chưa rõ, cần tư vấn': 'Not sure, I need advice', 'Bạn đang gặp vấn đề gì?': 'What problem are you facing?',
  'Đang gửi…': 'Sending…', 'Gửi yêu cầu': 'Send request', 'Đừng gửi mật khẩu hoặc mã OTP qua biểu mẫu này.': 'Don’t send passwords or OTP codes through this form.', 'Bản đồ': 'Map',
  'Chi tiết': 'Details', 'Điện thoại': 'Phone', 'Địa chỉ': 'Address', 'Giờ làm việc': 'Hours',
  'Kéo để so sánh trước và sau': 'Drag to compare before and after', 'Trước': 'Before', 'Sau': 'After', 'Cửa hàng của bạn': 'Your shop', 'Đang hoạt động': 'Active',
  'Tạm khóa': 'Locked', 'Shop còn mẫu này không ạ?': 'Is this still in stock?', 'Mình đặt 2 cái nhé': 'I’ll take two, please',
  'Trình duyệt đang tắt JavaScript nên chưa gửi được. Hãy gọi hoặc nhắn Zalo cho chúng tôi.': 'JavaScript is off in your browser, so this form can’t be sent. Please call or message us on Zalo.',
  'Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.': 'Can’t reach the server. Check your connection and try again.',
};

export const LanguageContext = createContext({ lang: 'vi', switchTo: () => {} });
export function useLanguage() {
  const { lang, switchTo } = use(LanguageContext);
  return { lang, switchTo, t: (text) => (lang === 'en' ? EN[text] ?? text : text) };
}
export const langFromPath = () => (/^\/en\/?$/.test(window.location.pathname) ? 'en' : 'vi');

export function LanguageSwitch() {
  const { lang, switchTo } = useLanguage();
  return (
    <div className="lang" role="group" aria-label="Ngôn ngữ / Language">
      {[['vi', '/', 'VI', 'Tiếng Việt'], ['en', '/en', 'EN', 'English']].map(([code, href, short, name]) => (
        <a key={code} href={href} hrefLang={code} lang={code} aria-label={name} aria-current={lang === code ? 'true' : undefined}
          onClick={(e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); switchTo(code); }}>{short}</a>
      ))}
    </div>
  );
}
