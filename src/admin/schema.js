import { LABEL_GROUPS } from '../../shared/labels.js';
import { LAYOUTS } from '../../shared/blocks.js';
import { readLink } from '../../shared/routes.js';

// Mô tả các ô nhập của trang quản trị. Thêm trường mới: khai báo ở server/default-content.js rồi thêm một dòng ở đây.
const text = (key, label, hint) => ({ key, label, hint, type: 'text' });
const area = (key, label, hint) => ({ key, label, hint, type: 'area' });
const image = (key, label, hint) => ({ key, label, hint, type: 'image' });
const toggle = (key, label) => ({ key, label, type: 'toggle' });
const list = (key, label, noun, titleKey, fields) => ({ key, label, noun, titleKey, fields, type: 'list' });
const icon = (key = 'icon') => ({ key, label: 'Biểu tượng', type: 'select', start: 'star', options: {
  key: 'Chìa khóa', lock: 'Ổ khóa', shield: 'Khiên', badge: 'Dấu tích', alert: 'Cảnh báo', megaphone: 'Loa', video: 'Quay phim', camera: 'Máy ảnh', heart: 'Trái tim', store: 'Cửa hàng', cart: 'Giỏ hàng',
  search: 'Kính lúp', compass: 'La bàn', chart: 'Biểu đồ', user: 'Người', chat: 'Trò chuyện', receipt: 'Hóa đơn', clock: 'Đồng hồ', handshake: 'Bắt tay', star: 'Ngôi sao',
} });
const slug = text('slug', 'Đường dẫn riêng', 'Tự tạo theo tên ở lần lưu đầu. Khi trang đã lên Google, đổi đường dẫn sẽ làm mất liên kết cũ. Xóa trống rồi lưu để tạo lại theo tên.');
const select = (key, label, start, options, hint) => ({ key, label, hint, type: 'select', start, options });
const color = (key, label, hint) => ({ key, label, hint, type: 'color' });
const heading = (label, hint) => ({ key: `muc-${label}`, label, hint, type: 'heading' });
const hidden = toggle('hidden', 'Tạm ẩn mục này khỏi trang web');
const PAGES = { home: 'Trang chủ', about: 'Giới thiệu', services: 'Dịch vụ', blog: 'Bài viết', contact: 'Liên hệ', policy: 'Chính sách', link: 'Liên kết khác' };
const linkProblem = ({ page, label, url }) => {
  if (page !== 'link') return '';
  if (!readLink(url)) return url.trim() ? 'Đường dẫn này chưa dùng được nên mục chưa hiện trên trang.' : 'Chưa có đường dẫn nên mục chưa hiện trên trang.';
  return label.trim() ? '' : 'Chưa có chữ hiển thị nên mục chưa hiện trên trang.';
};
const links = (key, label, hint) => ({ ...list(key, label, 'mục', 'label', [
  select('page', 'Dẫn đến', 'home', PAGES), text('label', 'Chữ hiển thị', 'Để trống thì dùng tên trang. Bắt buộc khi chọn "Liên kết khác".'), { ...text('url', 'Đường dẫn', 'Chỉ dùng khi chọn "Liên kết khác". Ví dụ: https://shopee.vn/ten-shop hoặc /dich-vu/mo-khoa-tai-khoan'), check: linkProblem },
]), hint });
const count = (label, options) => select('homeCount', label, options[0], { ...Object.fromEntries(options.map((n) => [n, `${n} mục`])), all: 'Tất cả' });
const BLUE = 'Đặt chữ giữa hai dấu * để tô xanh, ví dụ: Bạn cần *việc gì*?';
const visible = toggle('visible', 'Hiện phần này trên trang');

export const SECTIONS = [
  { id: 'settings', name: 'Thông tin chung', group: 'Cài đặt chung', fields: [
    text('brand', 'Tên thương hiệu'),
    image('logo', 'Logo', 'Nên dùng ảnh PNG nền trong suốt. Để trống thì hiện tên thương hiệu.'),
    image('favicon', 'Biểu tượng trên tab trình duyệt', 'Ảnh vuông, ít nhất 64 x 64. Để trống thì dùng biểu tượng mẫu.'),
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
    image('shareImage', 'Ảnh hiện khi chia sẻ liên kết', 'Ảnh ngang, nên 1200 x 630. Để trống thì dùng ảnh của từng trang.'),
    area('disclaimer', 'Ghi chú cuối trang'),
  ] },
  { id: 'theme', name: 'Màu sắc', fields: [
    color('color', 'Màu chính', 'Dùng cho nút, liên kết, biểu tượng và nền nhạt. Màu quá nhạt sẽ tự đậm lên để chữ dễ đọc.'),
    color('dark', 'Màu nền tối', 'Dùng cho chân trang, phần quy trình và chữ tiêu đề. Màu sáng sẽ tự tối đi.'),
  ] },
  { id: 'menu', name: 'Menu và thanh gọi', fields: [
    links('items', 'Các mục trên menu', 'Trang nào đang ẩn thì tự biến mất khỏi menu.'),
    text('button', 'Chữ trên nút nổi bật', 'Để trống thì không có nút.'),
    select('goes', 'Bấm nút nổi bật thì', 'phone', { phone: 'Gọi điện', zalo: 'Mở Zalo', messenger: 'Mở Messenger', contact: 'Sang trang Liên hệ' }),
    toggle('showSearch', 'Hiện nút tìm kiếm'), toggle('showLanguage', 'Hiện nút chuyển tiếng Anh'), toggle('showBar', 'Hiện thanh Gọi, Zalo, Messenger ở cuối màn hình điện thoại'),
  ] },
  { id: 'footer', name: 'Chân trang', fields: [
    area('text', 'Giới thiệu ngắn'), toggle('showServices', 'Hiện cột dịch vụ'), text('servicesTitle', 'Tiêu đề cột dịch vụ'), toggle('showPosts', 'Hiện cột bài viết'), text('postsTitle', 'Tiêu đề cột bài viết'),
    toggle('showHelp', 'Hiện ô mời nhắn tin'), text('helpTitle', 'Ô mời nhắn tin: tiêu đề', 'Ô này cũng hiện cạnh mỗi bài viết.'), area('helpText', 'Ô mời nhắn tin: mô tả'), text('helpButton', 'Ô mời nhắn tin: chữ trên nút'),
    links('links', 'Các liên kết cuối trang'), text('copyright', 'Dòng bản quyền', '{năm} và {tên} tự đổi thành năm hiện tại và tên thương hiệu.'),
  ] },
  { id: 'layout', name: 'Bố cục các trang', fields: [
    heading('Xếp các khối trên từng trang', 'Bấm mũi tên để đổi thứ tự, bấm thùng rác để bỏ khối khỏi trang đó, bấm Thêm để đưa khối vào. Mỗi khối hiện một lần trên một trang. Nội dung của khối vẫn còn nguyên. Khối đang ẩn ở mục riêng của nó thì không hiện ở đâu cả.'),
    ...Object.entries(LAYOUTS).map(([key, [name, options, order]]) => list(key, name, 'khối', 'section', [{ ...select('section', 'Khối', order[0], options), unique: true }])),
  ] },
  { id: 'labels', name: 'Chữ trên giao diện', search: true, fields: LABEL_GROUPS.flatMap(([name, items]) => [heading(name), ...items.map(([vi]) => text(vi, vi.replaceAll('*', '')))]) },
  { id: 'hero', name: 'Banner đầu trang', group: 'Nội dung các khối', fields: [
    select('seconds', 'Tự chuyển banner sau', '6', { 4: '4 giây', 5: '5 giây', 6: '6 giây', 8: '8 giây', 10: '10 giây', 0: 'Không tự chuyển' }),
    text('badge', 'Dòng nhỏ phía trên tiêu đề', 'Để trống thì không hiện.'),
    list('slides', 'Các banner tự chuyển', 'banner', 'title', [
      image('image', 'Ảnh banner', 'Nên dùng ảnh đứng hoặc ảnh có người ở giữa, vì ảnh hiện trong khung vòm.'),
      { key: 'focus', label: 'Giữ phần nào của ảnh khi bị cắt', type: 'select', start: 'center', options: { left: 'Bên trái', center: 'Ở giữa', right: 'Bên phải' } },
      text('title', 'Tiêu đề, dòng đầu'), text('highlight', 'Tiêu đề, dòng xanh'), area('description', 'Mô tả'),
      text('noteTop', 'Nhãn nổi bên phải ảnh', 'Để trống thì không hiện.'), text('noteBottom', 'Nhãn nổi bên trái ảnh'),
    ]),
    area('checks', 'Các ý có dấu tích', 'Mỗi dòng một ý.'), area('words', 'Chữ rỗng phía sau ảnh', 'Mỗi dòng một chữ, ngắn thì đẹp hơn.'),
    text('primaryButton', 'Chữ trên nút Zalo'), text('secondaryButton', 'Chữ trên nút xem dịch vụ'),
  ] },
  { id: 'stats', name: 'Con số dưới banner', fields: [visible, list('items', 'Các con số', 'con số', 'label', [text('value', 'Con số', 'Chỉ ghi số thật, khách có thể hỏi lại.'), text('label', 'Ý nghĩa')])] },
  { id: 'services', name: 'Dịch vụ', fields: [{ ...visible, label: 'Hiện trang Dịch vụ' }, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'),
    count('Số dịch vụ hiện trong khối Các dịch vụ', ['6', '3', '9', '12']),
    list('items', 'Danh sách dịch vụ', 'dịch vụ', 'title', [hidden, icon(), text('title', 'Tên dịch vụ'), area('text', 'Mô tả ngắn'), image('image', 'Ảnh đầu trang dịch vụ'), area('details', 'Giới thiệu dịch vụ'), area('includes', 'Khách nhận được gì', 'Mỗi dòng một ý.'),
      area('problems', 'Trường hợp thường gặp', 'Mỗi dòng một trường hợp, viết dạng "Tên: mô tả".'), area('prepare', 'Khách cần chuẩn bị gì', 'Mỗi dòng một việc, viết dạng "Tên: mô tả".'), area('questions', 'Hỏi đáp riêng', 'Mỗi dòng một câu, viết dạng "Câu hỏi? Câu trả lời".'), slug]) ] },
  { id: 'why', name: 'Lý do chọn', fields: [visible, text('title', 'Tiêu đề', BLUE), list('items', 'Các lý do', 'lý do', 'title', [icon(), text('title', 'Tiêu đề'), area('text', 'Mô tả')])] },
  { id: 'about', name: 'Giới thiệu', fields: [{ ...visible, label: 'Hiện khối giới thiệu ngắn (trang Giới thiệu luôn có)' }, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), image('image', 'Ảnh lớn'), image('image2', 'Ảnh nhỏ'), list('points', 'Các ý chính', 'ý', 'text', [text('text', 'Nội dung')]), text('button', 'Chữ trên nút'),
    text('storyTitle', 'Trang Giới thiệu: tiêu đề câu chuyện', BLUE), area('story', 'Trang Giới thiệu: câu chuyện'), list('values', 'Trang Giới thiệu: nguyên tắc làm việc', 'nguyên tắc', 'title', [text('title', 'Tiêu đề'), area('text', 'Mô tả')])] },
  { id: 'gallery', name: 'Khối ảnh', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), list('items', 'Ảnh, hiện tối đa 3 ảnh đầu', 'ảnh', 'title', [image('image', 'Ảnh'), text('tag', 'Nhãn'), text('title', 'Tiêu đề'), area('text', 'Mô tả')]), text('cardTitle', 'Ô liên hệ: tiêu đề'), area('cardText', 'Ô liên hệ: mô tả')] },
  { id: 'compare', name: 'So sánh trước và sau', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), image('image', 'Ảnh bìa trang mẫu', 'Dùng ảnh cửa hàng thật sẽ đẹp nhất.'), text('shop', 'Tên trang mẫu'), text('beforeTag', 'Trước: nhãn góc'), text('beforeState', 'Trước: trạng thái'), text('beforeTitle', 'Trước: tiêu đề'), area('beforeText', 'Trước: mô tả'), text('afterTag', 'Sau: nhãn góc'), text('afterState', 'Sau: trạng thái'), text('afterTitle', 'Sau: tiêu đề'), area('afterText', 'Sau: mô tả'), area('chat', 'Tin nhắn mẫu của khách', 'Mỗi dòng một tin.')] },
  { id: 'process', name: 'Quy trình', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), list('items', 'Các bước', 'bước', 'title', [text('time', 'Thời gian', 'Để trống thì hiện số thứ tự.'), text('title', 'Tên bước'), area('text', 'Mô tả')])] },
  { id: 'recovery', name: 'Hành trình mở khóa', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), image('image', 'Ảnh minh họa'), list('items', 'Các bước', 'bước', 'title', [text('title', 'Tên bước'), area('text', 'Mô tả')])] },
  { id: 'ads', name: 'Các kênh quảng cáo', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), list('items', 'Kênh quảng cáo', 'kênh', 'title', [image('image', 'Ảnh'), text('title', 'Tên kênh'), area('text', 'Mô tả'), area('points', 'Các ý chính', 'Mỗi dòng một ý.'), text('goodFor', 'Phù hợp với')])] },
  { id: 'blog', name: 'Bài viết', fields: [{ ...visible, label: 'Hiện trang Bài viết' }, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), count('Số bài hiện trong khối Bài viết mới', ['3', '6', '9']), list('items', 'Các bài, bài có ngày mới nhất hiện trước', 'bài viết', 'title', [hidden, text('title', 'Tên bài'), { key: 'date', label: 'Ngày đăng', type: 'date' }, text('category', 'Chủ đề', 'Các bài cùng chủ đề phải ghi giống nhau.'), image('image', 'Ảnh bài viết'), area('excerpt', 'Tóm tắt'),
    { ...area('body', 'Nội dung', 'Dòng bắt đầu bằng "## " là tiêu đề, "- " là gạch đầu dòng, "1. " là đánh số. Để trống một dòng để tách đoạn. **Chữ đậm** đặt giữa hai cặp dấu sao. Muốn đặt liên kết thì bôi đen chữ rồi bấm Chèn liên kết.'), rows: 18, links: true }, slug])] },
  { id: 'team', name: 'Đội ngũ', fields: [visible, text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), list('items', 'Thành viên', 'thành viên', 'name', [image('photo', 'Ảnh chân dung'), text('name', 'Họ và tên'), text('role', 'Vai trò'), area('text', 'Giới thiệu')])] },
  { id: 'testimonials', name: 'Nhận xét', fields: [visible, text('title', 'Tiêu đề', BLUE), list('items', 'Nhận xét', 'nhận xét', 'name', [image('photo', 'Ảnh khách hàng'), text('name', 'Tên'), text('role', 'Chức vụ, công ty'), area('text', 'Nội dung')])] },
  { id: 'faq', name: 'Câu hỏi thường gặp', fields: [visible, text('title', 'Tiêu đề', BLUE), list('items', 'Câu hỏi', 'câu hỏi', 'question', [text('question', 'Câu hỏi'), area('answer', 'Trả lời')])] },
  { id: 'cta', name: 'Khung kêu gọi', fields: [visible, text('title', 'Tiêu đề', BLUE), area('text', 'Mô tả')] },
  { id: 'contact', name: 'Trang liên hệ', fields: [text('title', 'Tiêu đề', BLUE), area('description', 'Mô tả'), image('image', 'Ảnh đầu trang'), text('prepareTitle', 'Khách cần gửi gì: tiêu đề', BLUE), list('prepare', 'Khách cần gửi gì', 'mục', 'title', [text('title', 'Tiêu đề'), area('text', 'Mô tả')]), area('phoneText', 'Thẻ Điện thoại: mô tả'), area('zaloText', 'Thẻ Zalo: mô tả'), area('messengerText', 'Thẻ Messenger: mô tả'), area('emailText', 'Thẻ Email: mô tả'), text('visitTitle', 'Ô địa chỉ: tiêu đề'), area('visitText', 'Ô địa chỉ: lời nhắn'), toggle('showMap', 'Hiện bản đồ')] },
  { id: 'policy', name: 'Chính sách', fields: [{ ...visible, label: 'Hiện trang Chính sách' }, text('title', 'Tiêu đề', BLUE), list('items', 'Các mục', 'mục', 'title', [text('title', 'Tiêu đề'), area('text', 'Nội dung', 'Để trống một dòng để tách đoạn.')])] },
];
