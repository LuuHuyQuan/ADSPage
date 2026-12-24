// Nội dung mặc định khi chạy lần đầu. Sau đó mọi thay đổi trong /admin được lưu ở data/content.json.
// Cấu trúc ở đây cũng là khuôn để kiểm tra dữ liệu gửi lên, nên mỗi danh sách cần ít nhất một mục.
import { withEnglish } from '../shared/languages.js';
import { english } from './default-content.en.js';

const photo = (id, width = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

const vietnamese = {
  settings: {
    brand: 'FagePage',
    logo: '',
    seoTitle: 'FagePage | Hỗ trợ Facebook, TikTok và quảng cáo',
    seoDescription: 'Hỗ trợ khôi phục tài khoản Facebook, TikTok, chạy quảng cáo và xây dựng thương hiệu trên mạng xã hội.',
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
  hero: {
    slides: [
      { image: photo('1683721003111-070bcc053d8b', 1920), focus: 'left', title: 'Tài khoản gặp sự cố?', highlight: 'Để chúng tôi lo.', description: 'Hỗ trợ khôi phục Facebook, TikTok bị khóa hoặc bị chiếm quyền. Một người theo việc của bạn từ lúc tiếp nhận đến khi xong.' },
      { image: photo('1611605698323-b1e99cfd37ea', 1920), focus: 'center', title: 'Quảng cáo TikTok', highlight: 'khiến người ta dừng lại.', description: 'Từ ý tưởng, kịch bản, quay dựng đến phân phối. Ba giây đầu tiên là phần chúng tôi làm kỹ nhất.' },
      { image: photo('1662070479020-73f77887c87c', 1920), focus: 'center', title: 'Quảng cáo Facebook', highlight: 'ra khách, không chỉ ra like.', description: 'Tối ưu theo tin nhắn, đơn hàng và khách tiềm năng. Bạn biết mỗi khách mới tốn bao nhiêu.' },
      { image: photo('1518734549841-b417d28c22aa', 1920), focus: 'center', title: 'Nhìn vào số liệu', highlight: 'để biết nên làm gì tiếp.', description: 'Cài đo lường đầy đủ trước khi chi tiền, báo cáo dễ đọc mỗi tuần.' },
    ],
    primaryButton: 'Nhắn Zalo để được tư vấn',
    secondaryButton: 'Xem dịch vụ',
  },
  highlights: {
    visible: true,
    items: [
      { icon: 'unlock', title: 'Mở khóa Facebook', text: 'Checkpoint, vô hiệu hóa, bị hack' },
      { icon: 'shield', title: 'Mở khóa TikTok', text: 'Lấy lại quyền truy cập' },
      { icon: 'megaphone', title: 'Chạy quảng cáo', text: 'Facebook, TikTok, Google' },
      { icon: 'search', title: 'SEO website', text: 'Lên top bền vững' },
    ],
  },
  recovery: {
    visible: true,
    title: 'Hành trình mở khóa một tài khoản',
    description: 'Đây là những gì diễn ra sau khi bạn nhắn tin cho chúng tôi.',
    caseTitle: 'Yêu cầu khôi phục Fanpage',
    items: [
      { title: 'Tiếp nhận thông tin', text: 'Bạn gửi đường dẫn tài khoản và ảnh chụp thông báo lỗi. Chúng tôi không cần mật khẩu của bạn ở bước này.' },
      { title: 'Xác định lý do bị khóa', text: 'Vi phạm chính sách, đăng nhập bất thường, bị báo cáo hay bị chiếm quyền: mỗi trường hợp có một cách xử lý khác nhau. Chúng tôi nói rõ khả năng thành công trước khi nhận việc.' },
      { title: 'Gửi kháng nghị', text: 'Chuẩn bị giấy tờ chính chủ, viết nội dung kháng nghị và gửi qua kênh chính thức của nền tảng. Bạn được cập nhật mỗi khi có phản hồi.' },
      { title: 'Lấy lại quyền truy cập', text: 'Khi tài khoản mở lại, chúng tôi cùng bạn đổi mật khẩu, bật xác thực hai lớp và rà soát quyền quản trị để sự cố không lặp lại.' },
    ],
  },
  ads: {
    visible: true,
    title: 'Mỗi kênh quảng cáo một cách làm',
    description: 'Cùng một sản phẩm nhưng người xem Facebook, TikTok và Google ở ba tâm thế khác nhau.',
    items: [
      { title: 'Facebook Ads', image: photo('1662070479020-73f77887c87c'), text: 'Tìm đúng người dựa trên sở thích, hành vi và những ai đã từng tương tác với bạn.', points: 'Quảng cáo tin nhắn đổ về Messenger, Zalo\nQuảng cáo chuyển đổi trên website\nTiếp cận lại người đã xem sản phẩm\nThử nhiều mẫu nội dung cùng lúc', goodFor: 'cửa hàng, dịch vụ địa phương, sản phẩm cần tư vấn.' },
      { title: 'TikTok Ads', image: photo('1795786492110-f77db7a49643'), text: 'Video ngắn, tự nhiên, trông giống nội dung người dùng vẫn xem hằng ngày.', points: 'Kịch bản ba giây đầu giữ chân người xem\nQuay dựng video tại cửa hàng của bạn\nĐẩy mạnh video đang có tương tác tốt\nQuảng cáo cho TikTok Shop', goodFor: 'thời trang, mỹ phẩm, đồ ăn, sản phẩm dễ trình diễn.' },
      { title: 'Google Ads', image: photo('1460925895917-afdab827c52f'), text: 'Xuất hiện đúng lúc khách đang gõ tìm thứ bạn bán.', points: 'Quảng cáo tìm kiếm theo từ khóa có ý định mua\nLoại trừ từ khóa gây lãng phí\nĐo cuộc gọi và biểu mẫu\nKết hợp SEO cho kết quả lâu dài', goodFor: 'dịch vụ cần gấp, sản phẩm giá trị cao, doanh nghiệp B2B.' },
    ],
  },
  about: {
    visible: true,
    title: 'Làm quảng cáo bằng số liệu, không bằng cảm tính',
    description: 'Mỗi đồng ngân sách đều có lý do. Chúng tôi đo lường từng chiến dịch, giữ lại thứ hiệu quả và cắt bỏ phần còn lại.',
    points: [
      { text: 'Kế hoạch riêng cho từng ngành hàng và mức ngân sách' },
      { text: 'Thống nhất mục tiêu bằng con số trước khi bắt đầu' },
      { text: 'Báo cáo dễ đọc, gửi đều đặn mỗi tuần' },
    ],
    image: photo('1553147324-7f50517efe04'),
  },
  compare: {
    visible: true,
    title: 'Từ bị khóa đến bán hàng trở lại',
    description: 'Kéo thanh ở giữa để xem sự khác biệt.',
    beforeTitle: 'Tài khoản của bạn đã bị khóa',
    beforeText: 'Bạn không thể đăng bài, trả lời tin nhắn hay chạy quảng cáo.',
    afterTitle: 'Trang của bạn đã hoạt động lại',
    afterText: 'Khách nhắn tin, đơn về và quảng cáo tiếp tục chạy.',
  },
  services: {
    visible: true,
    title: 'Bạn đang cần xử lý việc gì?',
    description: 'Chọn dịch vụ để xem chi tiết, hoặc gõ vấn đề bạn đang gặp.',
    items: [
      { icon: 'unlock', title: 'Mở khóa tài khoản', text: 'Khôi phục tài khoản Facebook, TikTok bị vô hiệu hóa, dính checkpoint hoặc bị chiếm quyền.', details: 'Chúng tôi kiểm tra tình trạng tài khoản, xác định lý do bị khóa rồi hướng dẫn bạn chuẩn bị giấy tờ và gửi kháng nghị đúng quy trình của nền tảng.', image: photo('1690883793939-f8cca2f28ee0', 900), includes: 'Đánh giá khả năng khôi phục trước khi nhận việc\nHồ sơ và nội dung kháng nghị\nHướng dẫn bảo mật để không bị mất lại', featured: true },
      { icon: 'megaphone', title: 'Quảng cáo Facebook', text: 'Thiết lập và tối ưu chiến dịch theo tin nhắn, đơn hàng hoặc khách tiềm năng.', details: 'Bao gồm nghiên cứu khách hàng, viết nội dung, thiết kế mẫu quảng cáo, cài đặt đo lường và tối ưu hằng ngày.', image: photo('1611162618071-b39a2ec055fb', 900), includes: 'Nghiên cứu khách hàng và đối thủ\nNội dung, hình ảnh cho từng nhóm quảng cáo\nCài đặt đo lường\nBáo cáo mỗi tuần', featured: false },
      { icon: 'video', title: 'Quảng cáo TikTok', text: 'Sản xuất video ngắn và phân phối đến đúng nhóm người xem.', details: 'Lên kịch bản, quay dựng video ngắn và chạy quảng cáo để đưa nội dung đến khách hàng phù hợp.', image: photo('1596346599094-4dfa5c61fd0d', 900), includes: 'Kịch bản và quay dựng video ngắn\nThử nhiều mẫu mở đầu khác nhau\nTối ưu chi phí theo mục tiêu', featured: false },
      { icon: 'store', title: 'Gian hàng Shopee', text: 'Dựng gian hàng, tối ưu từ khóa, hình ảnh và mô tả sản phẩm.', details: 'Thiết kế gian hàng, chuẩn hóa danh mục và tối ưu trang sản phẩm để dễ được tìm thấy hơn.', image: '', includes: 'Thiết kế gian hàng\nBộ từ khóa cho từng sản phẩm\nẢnh và mô tả theo chuẩn sàn', featured: false },
      { icon: 'badge', title: 'Hỗ trợ tick xanh', text: 'Tư vấn hồ sơ xác minh cho trang cá nhân, Fanpage, Instagram và TikTok.', details: 'Rà soát điều kiện, chuẩn bị hồ sơ và hướng dẫn đăng ký xác minh chính chủ. Quyết định cuối cùng thuộc về nền tảng.', image: '', includes: 'Kiểm tra điều kiện\nChuẩn bị hồ sơ\nHướng dẫn đăng ký chính chủ', featured: false },
      { icon: 'userx', title: 'Xử lý tài khoản giả mạo', text: 'Báo cáo tài khoản mạo danh hoặc vi phạm bản quyền của bạn.', details: 'Thu thập bằng chứng và gửi báo cáo mạo danh, bản quyền qua kênh chính thức của Facebook và TikTok.', image: '', includes: 'Thu thập bằng chứng\nGửi báo cáo qua kênh chính thức\nTheo dõi đến khi có kết quả', featured: false },
      { icon: 'cart', title: 'Mở lại giỏ hàng TikTok', text: 'Xử lý lỗi mất giỏ hàng và kháng nghị vi phạm TikTok Shop.', details: 'Kiểm tra lỗi vi phạm, chuẩn bị nội dung kháng nghị và hướng dẫn cách tránh lặp lại.', image: '', includes: 'Kiểm tra lỗi vi phạm\nNội dung kháng nghị\nDanh sách việc cần tránh', featured: false },
      { icon: 'search', title: 'SEO và Google Ads', text: 'Giúp khách tìm thấy bạn đúng lúc họ đang cần.', details: 'Nghiên cứu từ khóa, tối ưu website và chạy quảng cáo tìm kiếm song song để có kết quả cả ngắn hạn lẫn dài hạn.', image: '', includes: 'Bộ từ khóa theo ý định tìm kiếm\nTối ưu nội dung và tốc độ trang\nChiến dịch quảng cáo tìm kiếm', featured: false },
      { icon: 'trend', title: 'Tư vấn chiến lược', text: 'Lộ trình tiếp thị rõ ràng cho 3 đến 12 tháng tới.', details: 'Phân tích thị trường, đối thủ và nguồn lực hiện có để lập kế hoạch theo từng giai đoạn.', image: '', includes: 'Phân tích thị trường và đối thủ\nKế hoạch theo từng tháng\nNgân sách đề xuất cho từng kênh', featured: false },
      { icon: 'alert', title: 'Xử lý khủng hoảng', text: 'Theo dõi, phản hồi và giảm thiệt hại khi thương hiệu gặp thông tin sai sự thật.', details: 'Đánh giá mức độ lan truyền, soạn phương án phản hồi và gửi yêu cầu gỡ nội dung sai sự thật theo đúng quy định.', image: photo('1724862936518-ae7fcfc052c1', 900), includes: 'Đánh giá mức độ lan truyền\nPhương án phản hồi\nYêu cầu gỡ nội dung sai sự thật', featured: true },
    ],
  },
  process: {
    visible: true,
    title: 'Từ tin nhắn đầu tiên đến kết quả',
    description: 'Bạn luôn biết việc của mình đang ở bước nào.',
    items: [
      { time: 'Ngày 1', title: 'Lắng nghe', text: 'Trao đổi về vấn đề, mục tiêu và ngân sách của bạn.' },
      { time: 'Ngày 2 đến 3', title: 'Lên phương án', text: 'Đánh giá khả năng xử lý, báo giá và thống nhất mục tiêu.' },
      { time: 'Ngày 4 đến 7', title: 'Thực hiện', text: 'Gửi hồ sơ, sản xuất nội dung và thiết lập chiến dịch.' },
      { time: 'Từ tuần 2', title: 'Theo dõi và tối ưu', text: 'Báo cáo đều đặn và điều chỉnh để kết quả tốt hơn.' },
    ],
  },
  stats: {
    visible: true,
    image: photo('1611926653458-09294b3142bf', 1920),
    items: [
      { value: '10', label: 'nhóm dịch vụ cho mạng xã hội và quảng cáo' },
      { value: '4', label: 'bước làm việc rõ ràng, dễ theo dõi' },
      { value: '7/7', label: 'ngày trong tuần đều có người trả lời' },
      { value: '0đ', label: 'phí kiểm tra và tư vấn ban đầu' },
    ],
  },
  team: {
    visible: true,
    title: 'Người thật, chịu trách nhiệm thật',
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
  policy: {
    visible: true,
    title: 'Cam kết và chính sách',
    items: [
      { icon: 'shield', title: 'Bảo mật thông tin', text: 'Chúng tôi chỉ thu thập thông tin cần thiết để xử lý yêu cầu và xóa sau khi hoàn tất.\n\nChúng tôi không bao giờ hỏi mã OTP ngân hàng. Nếu có người tự xưng là nhân viên và yêu cầu điều này, hãy gọi ngay vào số điện thoại trên trang.' },
      { icon: 'file', title: 'Báo giá và thanh toán', text: 'Chi phí được báo rõ trước khi bắt đầu và chỉ thay đổi khi hai bên cùng đồng ý.\n\nHình thức và thời điểm thanh toán được ghi rõ trong thỏa thuận dịch vụ.' },
      { icon: 'wrench', title: 'Bảo hành', text: 'Thời gian bảo hành phụ thuộc vào từng dịch vụ và được thông báo khi báo giá.\n\nTrong thời gian bảo hành, nếu sự cố cũ lặp lại, chúng tôi tiếp tục hỗ trợ.' },
      { icon: 'alert', title: 'Phạm vi dịch vụ', text: 'Chúng tôi chỉ hỗ trợ tài khoản chính chủ và làm việc qua kênh chính thức của nền tảng.\n\nKết quả xét duyệt cuối cùng do nền tảng quyết định, vì vậy chúng tôi luôn nói rõ khả năng thành công trước khi nhận việc.' },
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
    title: 'Nói với chúng tôi hôm nay, biết hướng xử lý ngay hôm nay.',
    text: 'Kiểm tra ban đầu miễn phí. Nếu không giúp được, chúng tôi sẽ nói thẳng.',
    button: 'Gửi yêu cầu kiểm tra',
    image: photo('1795786492065-4c015c47a24f', 1920),
  },
  contact: {
    title: 'Kể cho chúng tôi vấn đề của bạn',
    description: 'Để lại số điện thoại, chúng tôi sẽ gọi lại trong giờ làm việc. Cần gấp thì nhắn Zalo sẽ nhanh hơn.',
    image: photo('1687834208116-6180b0a4c92f'),
    showMap: true,
  },
};

export const defaultContent = withEnglish(vietnamese, english);
