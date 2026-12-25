// Nội dung mặc định khi chạy lần đầu. Sau đó mọi thay đổi trong /admin được lưu ở data/content.json.
// Cấu trúc ở đây cũng là khuôn để kiểm tra dữ liệu gửi lên, nên mỗi danh sách cần ít nhất một mục.
import { withEnglish } from '../shared/languages.js';
import { english } from './default-content.en.js';
import { posts, postsEnglish } from './default-posts.js';
import { serviceTexts, serviceTextsEnglish } from './default-services.js';
import { LAYOUTS } from '../shared/blocks.js';
import { LABELS } from '../shared/labels.js';
import { DEFAULT_THEME } from './theme.js';

const photo = (id, width = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

const vietnamese = {
  settings: {
    brand: 'FagePage',
    logo: '',
    favicon: '',
    shareImage: '',
    seoTitle: 'FagePage | Hỗ trợ Facebook, Instagram, TikTok và quảng cáo',
    seoDescription: 'Hỗ trợ khôi phục tài khoản Facebook, Instagram, TikTok, chạy quảng cáo và xây dựng thương hiệu trên mạng xã hội.',
    phone: '0000 000 000',
    zalo: '0000000000',
    email: 'lienhe@example.com',
    facebook: 'https://www.facebook.com/',
    messenger: 'https://www.messenger.com/',
    tiktok: 'https://www.tiktok.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    address: 'Hà Nội, Việt Nam',
    hours: '8:00 đến 22:00 mỗi ngày',
    mapQuery: 'Hà Nội, Việt Nam',
    disclaimer: 'Chúng tôi là đơn vị dịch vụ độc lập, không trực thuộc Meta, TikTok hay Google. Tên và biểu tượng các nền tảng thuộc về chủ sở hữu tương ứng.',
  },
  theme: { ...DEFAULT_THEME },
  menu: {
    items: ['home', 'about', 'services', 'blog', 'contact'].map((page) => ({ page, label: '', url: '' })),
    button: 'Gọi ngay', goes: 'phone', showSearch: true, showLanguage: true, showBar: true,
  },
  footer: {
    text: 'Hỗ trợ khôi phục tài khoản Facebook, Instagram, TikTok, chạy quảng cáo và xây dựng thương hiệu trên mạng xã hội.',
    showServices: true, servicesTitle: 'Dịch vụ', showPosts: true, postsTitle: 'Bài viết',
    showHelp: true, helpTitle: 'Cần người xem giúp?', helpText: 'Gửi tình trạng tài khoản, chúng tôi xem rồi báo lại.', helpButton: 'Nhắn Zalo',
    links: ['about', 'services', 'blog', 'contact', 'policy'].map((page) => ({ page, label: '', url: '' })),
    copyright: '© {năm} {tên}',
  },
  layout: Object.fromEntries(Object.entries(LAYOUTS).map(([page, [, , sections]]) => [page, sections.map((section) => ({ section }))])),
  labels: Object.fromEntries(LABELS.map(([vi]) => [vi, vi])),
  hero: {
    seconds: '6',
    badge: 'Làm việc qua kênh chính thức của nền tảng',
    words: 'Facebook\nInstagram\nTikTok',
    checks: 'Kiểm tra ban đầu miễn phí\nKhông cần mật khẩu khi tư vấn\nBáo giá trước khi làm',
    slides: [
      { image: photo('1732685934563-76bb858517bc', 1600), focus: 'center', title: 'Tài khoản bị khóa?', highlight: 'Gửi chúng tôi xem giúp.', description: 'Hỗ trợ khôi phục Facebook, Instagram, TikTok bị khóa hoặc bị chiếm quyền. Một người theo việc của bạn từ lúc tiếp nhận đến khi xong.', noteTop: 'Bạn được báo khả năng mở khóa trước', noteBottom: 'Không cần gửi mật khẩu' },
      { image: photo('1759393851752-47a6ced4f604', 1600), focus: 'center', title: 'Quay video và chạy', highlight: 'quảng cáo TikTok', description: 'Chúng tôi lên kịch bản, đến quay tại cửa hàng của bạn, dựng video rồi chạy quảng cáo.', noteTop: 'Kịch bản riêng cho cửa hàng', noteBottom: 'Quay ngay tại chỗ bạn' },
      { image: photo('1770013413878-2530e2c3d82b', 1600), focus: 'center', title: 'Quảng cáo Facebook', highlight: 'cho cửa hàng và dịch vụ', description: 'Chạy theo tin nhắn, đơn hàng hoặc số điện thoại khách để lại. Hằng tuần bạn biết đã chi bao nhiêu và có bao nhiêu khách.', noteTop: 'Báo cáo gửi mỗi tuần', noteBottom: 'Biết rõ đã chi bao nhiêu' },
      { image: photo('1599658880436-c61792e70672', 1600), focus: 'center', title: 'Có người theo tài khoản', highlight: 'quảng cáo cho bạn mỗi ngày', description: 'Bạn nhắn trực tiếp với người đang chạy quảng cáo, không phải qua tổng đài.', noteTop: 'Có người trả lời mỗi ngày', noteBottom: 'Nhắn thẳng người phụ trách' },
    ],
    primaryButton: 'Nhắn Zalo để được tư vấn',
    secondaryButton: 'Xem dịch vụ',
  },
  recovery: {
    visible: true,
    title: 'Mở khóa tài khoản diễn ra thế nào?',
    description: 'Các việc chúng tôi làm sau khi nhận tin nhắn của bạn.',
    image: '',
    items: [
      { title: 'Tiếp nhận thông tin', text: 'Bạn gửi đường dẫn tài khoản và ảnh chụp thông báo lỗi. Chúng tôi không cần mật khẩu của bạn ở bước này.' },
      { title: 'Xác định lý do bị khóa', text: 'Vi phạm chính sách, đăng nhập bất thường, bị báo cáo hay bị chiếm quyền: mỗi trường hợp có một cách xử lý khác nhau. Chúng tôi nói rõ khả năng thành công trước khi nhận việc.' },
      { title: 'Gửi kháng nghị', text: 'Chuẩn bị giấy tờ chính chủ, viết nội dung kháng nghị và gửi qua kênh chính thức của nền tảng. Bạn được cập nhật mỗi khi có phản hồi.' },
      { title: 'Lấy lại quyền truy cập', text: 'Khi tài khoản mở lại, chúng tôi cùng bạn đổi mật khẩu, bật xác thực hai lớp và rà soát quyền quản trị để sự cố không lặp lại.' },
    ],
  },
  ads: {
    visible: true,
    title: 'Chạy quảng cáo ở đâu thì hợp?',
    description: 'Tùy bạn bán gì. Bấm vào từng kênh để xem chúng tôi làm gì và hợp với ai.',
    items: [
      { title: 'Facebook Ads', image: photo('1784729553996-1cdaf53711a4'), text: 'Tìm đúng người dựa trên sở thích, hành vi và những ai đã từng tương tác với bạn.', points: 'Quảng cáo tin nhắn đổ về Messenger, Zalo\nQuảng cáo chuyển đổi trên website\nTiếp cận lại người đã xem sản phẩm\nThử nhiều mẫu nội dung cùng lúc', goodFor: 'cửa hàng, dịch vụ địa phương, sản phẩm cần tư vấn.' },
      { title: 'TikTok Ads', image: photo('1795786492110-f77db7a49643'), text: 'Video ngắn, tự nhiên, trông giống nội dung người dùng vẫn xem hằng ngày.', points: 'Kịch bản ba giây đầu giữ chân người xem\nQuay dựng video tại cửa hàng của bạn\nĐẩy mạnh video đang có tương tác tốt\nQuảng cáo cho TikTok Shop', goodFor: 'thời trang, mỹ phẩm, đồ ăn, sản phẩm dễ trình diễn.' },
      { title: 'Instagram Ads', image: photo('1694612896095-7dfc4a6b2cc7'), text: 'Hình ảnh và video đẹp, hiện trên bảng tin, Story và Reels của đúng nhóm khách bạn cần.', points: 'Chụp ảnh, quay Reels cho sản phẩm\nQuảng cáo dẫn về tin nhắn Instagram hoặc website\nTiếp cận lại người đã xem trang của bạn\nChạy chung ngân sách với Facebook khi phù hợp', goodFor: 'thời trang, làm đẹp, quán ăn, cà phê, đồ trang trí.' },
      { title: 'Google Ads', image: photo('1593437955835-fc8c51725430'), text: 'Xuất hiện đúng lúc khách đang gõ tìm thứ bạn bán.', points: 'Quảng cáo tìm kiếm theo từ khóa có ý định mua\nLoại trừ từ khóa gây lãng phí\nĐo cuộc gọi và biểu mẫu\nKết hợp SEO cho kết quả lâu dài', goodFor: 'dịch vụ cần gấp, sản phẩm giá trị cao, doanh nghiệp B2B.' },
    ],
  },
  why: {
    visible: true,
    title: 'Bạn được gì khi làm với chúng tôi',
    items: [
      { icon: 'user', title: 'Một người theo từ đầu', text: 'Bạn không phải kể lại câu chuyện cho nhiều người khác nhau.' },
      { icon: 'chat', title: 'Trả lời thẳng', text: 'Việc nào khó hoặc không làm được, bạn biết ngay từ lần trao đổi đầu.' },
      { icon: 'lock', title: 'Giữ kín thông tin', text: 'Chỉ hỏi những gì cần để xử lý và xóa đi sau khi xong việc.' },
      { icon: 'receipt', title: 'Biết giá trước', text: 'Chi phí được chốt trước khi bắt đầu và ghi rõ trong thỏa thuận.' },
    ],
  },
  about: {
    visible: true,
    title: 'Người làm việc với tài khoản của bạn *mỗi ngày*',
    description: 'Chúng tôi giúp chủ tài khoản lấy lại quyền truy cập, rồi giúp cửa hàng của họ có thêm khách từ quảng cáo. Trước khi làm, hai bên thống nhất ngân sách và mục tiêu. Mẫu quảng cáo nào không ra khách thì dừng, tiền dồn cho mẫu đang có khách.',
    points: [
      { text: 'Kế hoạch riêng cho từng ngành hàng và mức ngân sách' },
      { text: 'Thống nhất mục tiêu bằng con số trước khi bắt đầu' },
      { text: 'Báo cáo dễ đọc, gửi đều đặn mỗi tuần' },
    ],
    button: 'Xem thêm về chúng tôi',
    storyTitle: 'Vì sao chúng tôi làm hai việc này cùng lúc',
    story: 'Nhiều cửa hàng tìm đến khi tài khoản đã bị khóa, đơn hàng đứng lại và không biết hỏi ai. Mở lại được tài khoản mới là một nửa công việc. Nửa còn lại là giữ cho tài khoản an toàn và có khách đều.\n\nVì vậy chúng tôi làm cả hai: xử lý sự cố tài khoản và chạy quảng cáo. Người chạy quảng cáo hiểu lý do tài khoản hay bị hạn chế, nên biết tránh từ đầu.',
    values: [
      { title: 'Chỉ nhận tài khoản chính chủ', text: 'Bạn cần chứng minh tài khoản là của mình. Chúng tôi không giúp chiếm hoặc mở tài khoản của người khác.' },
      { title: 'Đi đúng kênh chính thức', text: 'Mọi kháng nghị đều gửi qua biểu mẫu và trung tâm hỗ trợ của nền tảng. Không dùng giấy tờ giả, không dùng mẹo lách.' },
      { title: 'Không hứa chắc', text: 'Quyết định cuối cùng thuộc về nền tảng. Chúng tôi nói khả năng thật để bạn tự chọn có làm hay không.' },
    ],
    image2: photo('1789724919872-00dc3c222e3d'),
    image: photo('1565350897149-38dfafa81d83'),
  },
  compare: {
    visible: true,
    title: 'Trang bị khóa, và *sau khi mở lại*',
    description: 'Kéo thanh ở giữa để so sánh. Đây là hình minh họa.',
    image: photo('1441984904996-e0b6ba687e04'),
    shop: 'Cửa hàng của bạn', beforeTag: 'Trước', beforeState: 'Tạm khóa', afterTag: 'Sau', afterState: 'Đang hoạt động', chat: 'Shop còn mẫu này không ạ?\nMình đặt 2 cái nhé',
    beforeTitle: 'Tài khoản của bạn đã bị khóa',
    beforeText: 'Bạn không thể đăng bài, trả lời tin nhắn hay chạy quảng cáo.',
    afterTitle: 'Trang của bạn đã hoạt động lại',
    afterText: 'Khách nhắn tin, đơn về và quảng cáo tiếp tục chạy.',
  },
  services: {
    visible: true,
    homeCount: '6',
    title: 'Bạn đang cần *việc gì*?',
    description: 'Mỗi dịch vụ có một trang riêng, ghi rõ trường hợp nào làm được và bạn cần chuẩn bị gì.',
    items: [
      { icon: 'key', slug: '', title: 'Mở khóa tài khoản', text: 'Khôi phục tài khoản Facebook, Instagram, TikTok bị vô hiệu hóa, dính checkpoint hoặc bị chiếm quyền.', details: 'Chúng tôi kiểm tra tình trạng tài khoản, xác định lý do bị khóa rồi hướng dẫn bạn chuẩn bị giấy tờ và gửi kháng nghị đúng quy trình của nền tảng.', image: photo('1746014600803-a7adbabab013'), includes: 'Đánh giá khả năng khôi phục trước khi nhận việc\nHồ sơ và nội dung kháng nghị\nHướng dẫn bảo mật để không bị mất lại' },
      { icon: 'megaphone', slug: '', title: 'Quảng cáo Facebook', text: 'Thiết lập và tối ưu chiến dịch theo tin nhắn, đơn hàng hoặc khách tiềm năng.', details: 'Bao gồm nghiên cứu khách hàng, viết nội dung, thiết kế mẫu quảng cáo, cài đặt đo lường và tối ưu hằng ngày.', image: photo('1563986768494-4dee2763ff3f', 900), includes: 'Nghiên cứu khách hàng và đối thủ\nNội dung, hình ảnh cho từng nhóm quảng cáo\nCài đặt đo lường\nBáo cáo mỗi tuần' },
      { icon: 'video', slug: '', title: 'Quảng cáo TikTok', text: 'Sản xuất video ngắn và phân phối đến đúng nhóm người xem.', details: 'Lên kịch bản, quay dựng video ngắn và chạy quảng cáo để đưa nội dung đến khách hàng phù hợp.', image: photo('1646446855655-451a3a8f19b6', 900), includes: 'Kịch bản và quay dựng video ngắn\nThử nhiều mẫu mở đầu khác nhau\nTối ưu chi phí theo mục tiêu' },
      { icon: 'camera', slug: '', title: 'Mở khóa Instagram', text: 'Khôi phục Instagram bị vô hiệu hóa, bị hack, mất email hoặc số điện thoại đăng nhập.', details: 'Chúng tôi xem thông báo của Instagram, xác định lý do rồi giúp bạn xác minh chính chủ và gửi yêu cầu xem xét lại qua kênh chính thức. Quyết định cuối cùng do Instagram đưa ra.', image: photo('1512428559087-560fa5ceab42'), includes: 'Đánh giá khả năng khôi phục trước khi nhận việc\nHướng dẫn xác minh chính chủ\nBật xác thực hai lớp sau khi lấy lại tài khoản' },
      { icon: 'badge', slug: '', title: 'Hỗ trợ tick xanh', text: 'Tư vấn hồ sơ xác minh cho trang cá nhân, Fanpage, Instagram và TikTok.', details: 'Rà soát điều kiện, chuẩn bị hồ sơ và hướng dẫn đăng ký xác minh chính chủ. Quyết định cuối cùng thuộc về nền tảng.', image: photo('1785053370852-9c726873d447'), includes: 'Kiểm tra điều kiện\nChuẩn bị hồ sơ\nHướng dẫn đăng ký chính chủ' },
      { icon: 'alert', slug: '', title: 'Xử lý khủng hoảng', text: 'Theo dõi, phản hồi và giảm thiệt hại khi thương hiệu gặp thông tin sai sự thật.', details: 'Đánh giá mức độ lan truyền, soạn phương án phản hồi và gửi yêu cầu gỡ nội dung sai sự thật theo đúng quy định.', image: photo('1531537571171-a707bf2683da'), includes: 'Đánh giá mức độ lan truyền\nPhương án phản hồi\nYêu cầu gỡ nội dung sai sự thật' },
      { icon: 'heart', slug: '', title: 'Quảng cáo Instagram', text: 'Chụp ảnh, quay Reels và chạy quảng cáo trên bảng tin, Story, Reels.', details: 'Chúng tôi sắp xếp lại trang Instagram của bạn, làm hình ảnh và Reels, rồi chạy quảng cáo để khách nhắn tin hoặc vào website.', image: photo('1615494487949-f5f68968330e', 900), includes: 'Hình ảnh và Reels cho sản phẩm\nQuảng cáo trên bảng tin, Story và Reels\nBáo cáo mỗi tuần' },
      { icon: 'store', slug: '', title: 'Gian hàng Shopee', text: 'Dựng gian hàng, tối ưu từ khóa, hình ảnh và mô tả sản phẩm.', details: 'Thiết kế gian hàng, chuẩn hóa danh mục và tối ưu trang sản phẩm để dễ được tìm thấy hơn.', image: photo('1648747067192-790595bc6d5e'), includes: 'Thiết kế gian hàng\nBộ từ khóa cho từng sản phẩm\nẢnh và mô tả theo chuẩn sàn' },
      { icon: 'shield', slug: '', title: 'Xử lý tài khoản giả mạo', text: 'Báo cáo tài khoản mạo danh hoặc vi phạm bản quyền của bạn.', details: 'Thu thập bằng chứng và gửi báo cáo mạo danh, bản quyền qua kênh chính thức của Facebook và TikTok.', image: photo('1685806129651-1fd69d1afd02'), includes: 'Thu thập bằng chứng\nGửi báo cáo qua kênh chính thức\nTheo dõi đến khi có kết quả' },
      { icon: 'cart', slug: '', title: 'Mở lại giỏ hàng TikTok', text: 'Xử lý lỗi mất giỏ hàng và kháng nghị vi phạm TikTok Shop.', details: 'Kiểm tra lỗi vi phạm, chuẩn bị nội dung kháng nghị và hướng dẫn cách tránh lặp lại.', image: photo('1744135994997-670bf75f1d0e'), includes: 'Kiểm tra lỗi vi phạm\nNội dung kháng nghị\nDanh sách việc cần tránh' },
      { icon: 'search', slug: '', title: 'SEO và Google Ads', text: 'Giúp khách tìm thấy bạn đúng lúc họ đang cần.', details: 'Nghiên cứu từ khóa, tối ưu website và chạy quảng cáo tìm kiếm song song để có kết quả cả ngắn hạn lẫn dài hạn.', image: photo('1542744173-05336fcc7ad4'), includes: 'Bộ từ khóa theo ý định tìm kiếm\nTối ưu nội dung và tốc độ trang\nChiến dịch quảng cáo tìm kiếm' },
      { icon: 'compass', slug: '', title: 'Tư vấn chiến lược', text: 'Lộ trình tiếp thị rõ ràng cho 3 đến 12 tháng tới.', details: 'Phân tích thị trường, đối thủ và nguồn lực hiện có để lập kế hoạch theo từng giai đoạn.', image: photo('1531403009284-440f080d1e12'), includes: 'Phân tích thị trường và đối thủ\nKế hoạch theo từng tháng\nNgân sách đề xuất cho từng kênh' },
    ],
  },
  gallery: {
    visible: true,
    title: 'Tận tâm trong *từng việc nhỏ*',
    description: 'Từ lúc bạn nhắn tin đầu tiên đến khi việc xong.',
    items: [
      { image: photo('1681569685378-3c18bf84b504'), tag: 'Làm cùng bạn', title: 'Theo sát từng bước', text: 'Có tin mới là báo bạn ngay, không để bạn phải hỏi.' },
      { image: photo('1681569685377-dd0dba4b0414'), tag: 'Tư vấn', title: 'Nghe trước, tư vấn sau', text: 'Hỏi kỹ tình trạng rồi mới đưa ra hướng xử lý.' },
      { image: photo('1520607162513-77705c0f0d4a'), tag: 'Làm việc', title: 'Việc gì cũng ghi lại', text: 'Bạn xem lại được cả quá trình xử lý.' },
    ],
    cardTitle: 'Cần hỏi nhanh?',
    cardText: 'Gọi hoặc nhắn Zalo, bạn gặp ngay người xử lý chứ không qua tổng đài.',
  },
  process: {
    visible: true,
    title: 'Bốn bước, *rõ từng việc*',
    description: 'Thời gian dưới đây là dự kiến, có thể nhanh hoặc chậm hơn tùy việc.',
    items: [
      { time: 'Ngày 1', title: 'Lắng nghe', text: 'Trao đổi về vấn đề, mục tiêu và ngân sách của bạn.' },
      { time: 'Ngày 2 đến 3', title: 'Lên phương án', text: 'Đánh giá khả năng xử lý, báo giá và thống nhất mục tiêu.' },
      { time: 'Ngày 4 đến 7', title: 'Thực hiện', text: 'Gửi hồ sơ, sản xuất nội dung và thiết lập chiến dịch.' },
      { time: 'Từ tuần 2', title: 'Theo dõi và tối ưu', text: 'Báo cáo đều đặn và điều chỉnh để kết quả tốt hơn.' },
    ],
  },
  stats: {
    visible: true,
    items: [
      { value: '12', label: 'nhóm dịch vụ' },
      { value: '4', label: 'bước làm việc' },
      { value: '7/7', label: 'ngày có người trả lời' },
      { value: '0đ', label: 'phí kiểm tra ban đầu' },
    ],
  },
  team: {
    visible: false,
    title: 'Đội ngũ',
    description: 'Bạn làm việc trực tiếp với người xử lý, không qua trung gian.',
    items: [
      { name: 'Họ và tên', role: 'Người sáng lập', text: 'Giới thiệu ngắn về kinh nghiệm và vai trò của người đứng đầu.', photo: '' },
      { name: 'Họ và tên', role: 'Phụ trách quảng cáo', text: 'Giới thiệu ngắn về chuyên môn.', photo: '' },
      { name: 'Họ và tên', role: 'Khôi phục tài khoản', text: 'Giới thiệu ngắn về chuyên môn.', photo: '' },
      { name: 'Họ và tên', role: 'Kỹ thuật', text: 'Giới thiệu ngắn về chuyên môn.', photo: '' },
      { name: 'Họ và tên', role: 'Chăm sóc khách hàng', text: 'Giới thiệu ngắn về chuyên môn.', photo: '' },
    ],
  },
  testimonials: {
    visible: false,
    title: 'Khách hàng nói gì',
    items: [
      { name: 'Tên khách hàng', role: 'Chức vụ, công ty', text: 'Thay nội dung này bằng nhận xét thật của khách hàng.', photo: '' },
    ],
  },
  blog: {
    visible: true,
    homeCount: '3',
    title: 'Bài viết và *hướng dẫn*',
    description: 'Những việc bạn có thể tự làm để giữ tài khoản an toàn và chạy quảng cáo đỡ tốn tiền.',
    items: posts,
  },
  policy: {
    visible: true,
    title: 'Cam kết và chính sách',
    items: [
      { title: 'Bảo mật thông tin', text: 'Chúng tôi chỉ thu thập thông tin cần thiết để xử lý yêu cầu và xóa sau khi hoàn tất.\n\nChúng tôi không bao giờ hỏi mã OTP ngân hàng. Nếu có người tự xưng là nhân viên và yêu cầu điều này, hãy gọi ngay vào số điện thoại trên trang.' },
      { title: 'Báo giá và thanh toán', text: 'Chi phí được báo rõ trước khi bắt đầu và chỉ thay đổi khi hai bên cùng đồng ý.\n\nHình thức và thời điểm thanh toán được ghi rõ trong thỏa thuận dịch vụ.' },
      { title: 'Bảo hành', text: 'Thời gian bảo hành phụ thuộc vào từng dịch vụ và được thông báo khi báo giá.\n\nTrong thời gian bảo hành, nếu sự cố cũ lặp lại, chúng tôi tiếp tục hỗ trợ.' },
      { title: 'Phạm vi dịch vụ', text: 'Chúng tôi chỉ hỗ trợ tài khoản chính chủ và làm việc qua kênh chính thức của nền tảng.\n\nKết quả xét duyệt cuối cùng do nền tảng quyết định, vì vậy chúng tôi luôn nói rõ khả năng thành công trước khi nhận việc.' },
    ],
  },
  faq: {
    visible: true,
    title: 'Câu hỏi thường gặp',
    items: [
      { question: 'Khôi phục tài khoản mất bao lâu?', answer: 'Tùy lý do bị khóa và thời gian xét duyệt của nền tảng. Sau khi kiểm tra, chúng tôi sẽ báo thời gian dự kiến cho trường hợp của bạn.' },
      { question: 'Tôi cần chuẩn bị những gì?', answer: 'Đường dẫn tài khoản, email hoặc số điện thoại đã đăng ký và ảnh chụp thông báo lỗi. Nếu cần thêm giấy tờ, chúng tôi sẽ hướng dẫn cụ thể.' },
      { question: 'Ngân sách bao nhiêu thì chạy quảng cáo được?', answer: 'Tùy ngành hàng và mục tiêu. Hãy cho chúng tôi biết con số bạn dự tính, chúng tôi sẽ nói thẳng mức đó có phù hợp hay không.' },
      { question: 'Tôi có phải đưa mật khẩu không?', answer: 'Không cần khi tư vấn. Với quảng cáo, bạn chỉ cần cấp quyền trong Trình quản lý doanh nghiệp và có thể thu hồi bất cứ lúc nào.' },
      { question: 'Có chắc chắn mở khóa được không?', answer: 'Không ai có thể cam kết chắc chắn vì quyết định thuộc về nền tảng. Chúng tôi đánh giá trước và nói rõ khả năng thành công để bạn quyết định.' },
      { question: 'Tôi theo dõi kết quả bằng cách nào?', answer: 'Bạn nhận báo cáo định kỳ và có thể hỏi trực tiếp người phụ trách qua Zalo bất cứ lúc nào trong giờ làm việc.' },
    ],
  },
  cta: {
    visible: true,
    title: 'Chưa biết bắt đầu từ đâu?',
    text: 'Gửi tình trạng tài khoản hoặc sản phẩm bạn đang bán, chúng tôi xem rồi báo lại. Kiểm tra ban đầu miễn phí.',
  },
  contact: {
    title: 'Kể cho chúng tôi *chuyện gì đang xảy ra*',
    description: 'Để lại số điện thoại, chúng tôi sẽ gọi lại trong giờ làm việc. Cần gấp thì nhắn Zalo sẽ nhanh hơn.',
    image: photo('1790597034817-4cc9d668ba40'),
    showMap: true,
    phoneText: 'Trả lời nhanh nhất trong giờ làm việc.',
    zaloText: 'Tiện nhất để gửi ảnh chụp màn hình.',
    messengerText: 'Nhắn từ tài khoản Facebook khác nếu tài khoản chính bị khóa.',
    emailText: 'Hợp khi cần gửi nhiều giấy tờ.',
    visitTitle: 'Ghé văn phòng',
    visitText: 'Hãy gọi trước khi đến để chúng tôi sắp xếp người.',
    prepareTitle: 'Gửi kèm ba thứ này sẽ nhanh hơn',
    prepare: [
      { title: 'Đường dẫn tài khoản', text: 'Link trang cá nhân, Fanpage hoặc tên tài khoản Instagram, TikTok.' },
      { title: 'Ảnh chụp thông báo', text: 'Chụp cả màn hình lỗi bạn đang thấy, đừng cắt bớt.' },
      { title: 'Những gì bạn đã thử', text: 'Đã gửi kháng nghị chưa, vào ngày nào, được trả lời ra sao.' },
    ],
  },
};

const shown = (items) => items.map((item) => ({ ...item, hidden: false }));
vietnamese.services.items = shown(vietnamese.services.items).map((s) => ({ ...s, ...serviceTexts[s.title] }));
english.services.items = english.services.items.map((s, i) => ({ ...s, ...serviceTextsEnglish[vietnamese.services.items[i].title] }));
vietnamese.blog.items = shown(posts);
english.blog.items = postsEnglish;
english.labels = Object.fromEntries(LABELS);

export const defaultContent = withEnglish(vietnamese, english);
