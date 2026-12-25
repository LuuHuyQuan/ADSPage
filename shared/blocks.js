// Các khối xếp được trên từng trang. Trang quản trị dùng để làm danh sách chọn, src/site/Blocks.jsx dùng để vẽ.
const COMMON = {
  stats: 'Con số', why: 'Lý do chọn', gallery: 'Khối ảnh', compare: 'So sánh trước và sau', process: 'Quy trình', recovery: 'Hành trình mở khóa', ads: 'Các kênh quảng cáo',
  team: 'Đội ngũ', testimonials: 'Nhận xét', faq: 'Câu hỏi thường gặp', cta: 'Khung kêu gọi có form ngắn', form: 'Khách cần gửi gì và form đầy đủ', ways: 'Các kênh liên hệ', visit: 'Địa chỉ và bản đồ',
};
const SERVICES = { services: 'Các dịch vụ' };
const POSTS = { blog: 'Bài viết mới' };
const ABOUT = { about: 'Giới thiệu ngắn' };

// [tên trang trong quản trị, các khối chọn được, thứ tự mặc định]
export const LAYOUTS = {
  home: ['Trang chủ, dưới banner', { ...SERVICES, ...ABOUT, ...POSTS, ...COMMON }, ['stats', 'services', 'why', 'about', 'gallery', 'compare', 'process', 'team', 'testimonials', 'blog', 'cta']],
  about: ['Trang Giới thiệu', { story: 'Câu chuyện và nguyên tắc', ...SERVICES, ...POSTS, ...COMMON }, ['stats', 'story', 'gallery', 'process', 'team', 'testimonials', 'cta']],
  services: ['Trang Dịch vụ, dưới danh sách', { ...ABOUT, ...POSTS, ...COMMON }, ['recovery', 'ads', 'faq', 'cta']],
  service: ['Trang của từng dịch vụ', { intro: 'Giới thiệu dịch vụ', cases: 'Trường hợp thường gặp', prepare: 'Khách cần chuẩn bị gì', questions: 'Hỏi đáp riêng', related: 'Dịch vụ khác', ...ABOUT, ...POSTS, ...COMMON }, ['intro', 'cases', 'prepare', 'process', 'questions', 'cta', 'related']],
  blog: ['Trang Bài viết, dưới danh sách', { ...SERVICES, ...ABOUT, ...COMMON }, ['cta']],
  post: ['Trang của từng bài, dưới nội dung', { others: 'Bài viết khác', ...SERVICES, ...ABOUT, ...COMMON }, ['others']],
  contact: ['Trang Liên hệ', { ...SERVICES, ...ABOUT, ...POSTS, ...COMMON }, ['ways', 'form', 'visit', 'faq']],
};
