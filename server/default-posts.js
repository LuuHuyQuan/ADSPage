// Bài viết mặc định. Cách soạn: "## " là tiêu đề, "- " gạch đầu dòng, "1. " đánh số, dòng trống tách đoạn, **chữ đậm**, [chữ](địa chỉ) là liên kết.
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

export const posts = [
  {
    slug: '', date: '2026-12-25', image: photo('1700190614797-1054d4c8996e'),
    category: `Khôi phục tài khoản`,
    title: `Facebook bị hack: những việc cần làm trong giờ đầu tiên`,
    excerpt: `Thứ tự các bước nên làm ngay khi thấy tài khoản Facebook có người lạ đăng nhập hoặc bị đổi mật khẩu.`,
    body: `Khi biết có người khác vào tài khoản của mình, nhiều người cứ thử mật khẩu liên tục hoặc vội lên mạng tìm người mở giúp. Làm vậy chỉ mất thêm thời gian. Hãy lấy chiếc điện thoại hoặc máy tính bạn vẫn dùng để vào Facebook rồi làm lần lượt các bước dưới đây.

## Nhận ra tài khoản đã bị chiếm

Bạn nên xử lý ngay nếu thấy một trong các dấu hiệu này:

- Có email báo mật khẩu, email hoặc số điện thoại của tài khoản đã thay đổi mà bạn không làm.
- Có bài viết, bình luận hay tin nhắn bạn không gửi.
- Danh sách đăng nhập có thiết bị hoặc địa điểm lạ.
- Mật khẩu đang dùng bỗng nhiên báo sai.

Chụp màn hình những gì bạn thấy, kèm ngày giờ. Lưu cả đường dẫn trang cá nhân và Trang bạn quản lý, vì kẻ chiếm tài khoản có thể đổi tên hoặc ảnh.

## Lấy lại quyền đăng nhập

1. Mở hộp thư của email đã đăng ký Facebook. Nếu email đó cũng có dấu hiệu lạ, đổi mật khẩu email trước. Ai giữ email thì có thể đặt lại mật khẩu Facebook.
2. Tìm thư báo thay đổi email. Facebook gửi thư này về địa chỉ cũ, trong đó có liên kết để hủy thay đổi. Kiểm tra kỹ tên miền người gửi trước khi bấm.
3. Vào [facebook.com/hacked](https://www.facebook.com/hacked) và làm theo hướng dẫn. Facebook khuyên dùng thiết bị bạn từng đăng nhập trước đây.
4. Khi được yêu cầu xác nhận danh tính, chỉ gửi giấy tờ thật của chính bạn, chụp rõ nét.

Nếu mã xác nhận không đến, xem thư mục thư rác và tin nhắn bị chặn. Đã xin mã nhiều lần thì nên đợi một ngày rồi thử lại.

## Khi đã vào lại được

Đổi mật khẩu thôi chưa đủ, vì kẻ kia có thể vẫn đang đăng nhập ở máy khác. Hãy làm thêm các việc sau:

- Đặt mật khẩu mới, không trùng với bất kỳ nơi nào khác.
- Vào Cài đặt, Trung tâm tài khoản, Mật khẩu và bảo mật, mở mục Nơi bạn đăng nhập rồi đăng xuất mọi thiết bị lạ.
- Xóa email và số điện thoại không phải của bạn khỏi tài khoản.
- Bật xác thực 2 yếu tố và lưu mã khôi phục.
- Gỡ những ứng dụng, trang web lạ đang được liên kết với tài khoản.

Nếu bạn quản lý Trang, kiểm tra danh sách người có quyền truy cập và gỡ người lạ. Nếu bạn vừa mất quyền vào Trang, Facebook có biểu mẫu riêng để khôi phục Trang bị hack. Muốn gửi được, bạn phải đăng nhập bằng trang cá nhân vẫn dùng để quản lý Trang đó.

Nếu tài khoản có gắn thẻ để chạy quảng cáo, xem ngay các chiến dịch và khoản chi gần đây. Tắt chiến dịch lạ. Thấy khoản trừ tiền không phải của mình thì gọi ngân hàng để khóa thẻ.

## Báo cho người quen và tránh bị lừa lần hai

Kẻ chiếm tài khoản hay nhắn tin vay tiền hoặc gửi liên kết cho bạn bè của nạn nhân. Hãy gọi điện hoặc nhắn qua ứng dụng khác để báo cho người thân, nhân viên và khách quen. Dặn họ không chuyển tiền, không bấm liên kết, không đọc mã xác nhận cho ai. Nếu đã có người mất tiền, họ nên liên hệ ngân hàng và trình báo công an sớm, kèm ảnh chụp tin nhắn.

Khi bạn đăng bài nhờ giúp, thường sẽ có người lạ vào nhận mở khóa. Không đưa mật khẩu hay mã OTP cho bất kỳ ai, kể cả người tự nhận là nhân viên Facebook. Cũng đừng tin lời hứa chắc chắn lấy lại được, vì người xét duyệt cuối cùng là Facebook.

Nếu đã làm hết các bước mà vẫn chưa vào được, hãy giữ lại ảnh chụp thông báo và email liên quan. Bạn có thể gửi cho FagePage xem giúp, chúng tôi không cần mật khẩu của bạn.

Đọc thêm: [Bật xác thực 2 yếu tố cho Facebook, Instagram và TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Dịch vụ liên quan: [Mở khóa tài khoản](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1593733925160-6f78dc0be8b6'),
    category: `Bảo mật`,
    title: `Nhận ra tin nhắn giả danh Meta báo vi phạm bản quyền`,
    excerpt: `Cách kiểm tra một thông báo vi phạm có đúng là của Meta trước khi bạn bấm vào liên kết trong đó.`,
    body: `Bạn đang quản lý một Trang và nhận được tin nhắn: Trang vi phạm bản quyền, sẽ bị xóa nếu không xác minh ngay. Người gửi có biểu tượng của Meta, câu chữ trông nghiêm túc, bên dưới là một liên kết. Đây là một kiểu lừa để lấy mật khẩu và mã đăng nhập của người quản trị.

## Dấu hiệu của tin nhắn giả

- Tin đến từ một tài khoản hoặc Trang lạ, đặt tên kiểu như bộ phận hỗ trợ hay trung tâm bản quyền. Tên và ảnh đại diện thì ai cũng đặt được.
- Đặt hạn rất ngắn để bạn cuống lên, kèm lời dọa xóa Trang.
- Không nói rõ bài viết nào vi phạm.
- Liên kết dẫn tới địa chỉ không phải của Meta, hoặc viết gần giống nhưng sai vài chữ.
- Yêu cầu nhập mật khẩu, mã xác thực, thông tin thẻ, hoặc tải một tệp về máy.
- Bạn bị gắn thẻ trong một bài viết công khai nói Trang sắp bị khóa.

Chỉ cần một dấu hiệu là đủ để dừng lại. Tin nhắn viết đúng chính tả chưa chứng minh được điều gì.

## Kiểm tra thông báo ở đâu

Đừng bấm liên kết trong tin nhắn. Tự mở ứng dụng Facebook hoặc gõ facebook.com vào trình duyệt, rồi xem ở những chỗ sau:

1. **Hộp thư hỗ trợ.** Bấm ảnh đại diện, chọn Trợ giúp và hỗ trợ, rồi chọn Hộp thư hỗ trợ. Muốn xem phần của Trang, bạn cần đăng nhập với vai trò quản trị.
2. **Trạng thái trang cá nhân.** Mở trang cá nhân, bấm dấu ba chấm dưới tên rồi chọn mục này. Ở đây có cả tình trạng của Trang và nhóm bạn quản lý.
3. **Email gần đây.** Vào Cài đặt, Trung tâm tài khoản, Mật khẩu và bảo mật, rồi chọn Email gần đây. Ở đây có các email bảo mật Facebook đã gửi trong một năm qua, còn email loại khác chỉ hiện trong hai ngày. Bạn cũng có thể mở thẳng [facebook.com/recent_emails/security](https://www.facebook.com/recent_emails/security).
4. **Trang hỗ trợ doanh nghiệp của Meta.** Nếu bạn chạy quảng cáo, mở [facebook.com/accountquality](https://www.facebook.com/accountquality) để xem tài khoản quảng cáo và Trang có đang bị hạn chế không.

Với email, hãy nhìn phần sau dấu @. Meta cho biết thư của họ chỉ đến từ fb.com, facebook.com, facebookmail.com, instagram.com, meta.com, metamail.com và các tên miền con của những địa chỉ này. Facebook cũng không hỏi mật khẩu qua email.

Nếu không nơi nào có thông báo tương ứng, hãy coi tin nhắn đó là giả. Báo cáo người gửi rồi xóa tin. Email đáng ngờ có thể chuyển tiếp đến phish@fb.com.

## Thông báo bản quyền thật thì xử lý ra sao

Vẫn có trường hợp nội dung bị gỡ vì bản quyền thật. Khi đó thông báo có thể kèm tên và email của người báo cáo. Nếu bạn có quyền dùng nội dung, hãy kháng nghị bằng liên kết trong thông báo nằm ngay trên tài khoản của bạn. Nếu bạn dùng nhạc hoặc ảnh của người khác khi chưa được phép, nên gỡ các bài tương tự và liên hệ chủ sở hữu.

## Nếu đã lỡ bấm hoặc nhập thông tin

Chỉ mở liên kết mà chưa nhập gì thì đóng trang lại và không tải tệp nào. Nếu đã nhập mật khẩu hoặc mã, hãy làm ngay:

1. Đổi mật khẩu Facebook, và đổi cả những nơi dùng chung mật khẩu đó.
2. Đăng xuất các thiết bị lạ trong mục Nơi bạn đăng nhập.
3. Kiểm tra người có quyền truy cập Trang và tài khoản quảng cáo.
4. Không vào được nữa thì mở [facebook.com/hacked](https://www.facebook.com/hacked).
5. Đã nhập thông tin thẻ thì gọi ngân hàng để khóa thẻ.

Nếu đã tải và mở tệp lạ, hãy ngắt máy đó khỏi mạng, quét virus, và đổi mật khẩu từ một máy khác.

Trang có nhiều người quản lý thì nên gửi bài này cho cả nhóm. Chỉ một người bấm nhầm là cả Trang gặp rủi ro, nên hãy thống nhất với nhau: thấy thông báo vi phạm thì tự mở Facebook kiểm tra trước, không bấm liên kết.

Đọc thêm: [Bật xác thực 2 yếu tố cho Facebook, Instagram và TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Dịch vụ liên quan: [Xử lý tài khoản giả mạo](/dich-vu/xu-ly-tai-khoan-gia-mao)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1587337657836-5084db88308c'),
    category: `Quảng cáo`,
    title: `Cửa hàng cần chuẩn bị gì trước lần đầu chạy quảng cáo Facebook`,
    excerpt: `Trang, quyền quản lý, thanh toán, đo lường, món hàng và ngân sách: sáu việc nên xong trước khi bấm chạy.`,
    body: `Tạo một quảng cáo Facebook không mất nhiều thời gian. Tiền thường mất ở đoạn sau: khách bấm vào mà trang còn trống, tin nhắn không ai trả lời, hoặc không ai biết khách từ đâu tới. Bạn nên làm xong các việc dưới đây trước.

## Trang và người trả lời tin nhắn

Hãy mở trang của mình bằng điện thoại, như một người chưa từng nghe tên cửa hàng.

- Ảnh đại diện, địa chỉ, giờ mở cửa và số điện thoại đã đúng chưa?
- Có vài bài gần đây cho thấy hàng thật, cửa hàng thật không?
- Giá có dễ tìm không, hay khách phải hỏi mới biết?

Sau đó chọn người trực tin nhắn. Viết sẵn câu trả lời cho những câu khách hay hỏi như giá, kích cỡ, phí giao hàng, đổi trả. Nếu buổi tối không có ai trực, hãy đặt tin nhắn tự động báo giờ bạn sẽ trả lời.

## Tài khoản quảng cáo và thanh toán

Meta có trang quản lý tài sản doanh nghiệp, tiếng Anh là Business portfolio, trước đây quen gọi là Business Manager. Nó gom trang Facebook, tài khoản Instagram và tài khoản quảng cáo về một chỗ. Bạn tạo và quản lý trong Meta Business Suite tại [business.facebook.com](https://business.facebook.com).

1. Để chủ cửa hàng tự tạo và giữ toàn quyền. Đừng để người chạy thuê đứng tên thay bạn.
2. Thêm trang của bạn vào. Mỗi trang chỉ thuộc về một doanh nghiệp, nên nếu trang đang nằm ở chỗ người khác, hãy giải quyết việc đó trước.
3. Thêm một người tin cậy nữa có toàn quyền, phòng khi bạn mất quyền vào Facebook cá nhân.
4. Nhân viên và đối tác chỉ cần quyền đúng với việc họ làm. Không ai cần mật khẩu của bạn.
5. Bật xác thực hai lớp cho tất cả những người có quyền.

Khi tạo tài khoản quảng cáo, xem kỹ múi giờ và loại tiền. Đổi hai mục này về sau khá phiền, vì Meta sẽ tạo một tài khoản quảng cáo mới. Hãy dùng thẻ của chính bạn hoặc của doanh nghiệp, kiểm tra hạn mức và hạn thẻ. Nếu một lần thanh toán thất bại, quảng cáo sẽ tạm dừng cho tới khi trả xong.

## Cách biết khách đến từ đâu

Nếu bán qua tin nhắn, một bảng tính là đủ để bắt đầu. Mỗi ngày ghi số người nhắn, số người hỏi mua thật và số đơn chốt được. Nhớ hỏi khách mới biết cửa hàng qua đâu.

Nếu bán trên website, cài Meta Pixel và kiểm tra trong Trình quản lý sự kiện trước khi chạy. Hãy tự đặt thử một đơn để xem sự kiện mua hàng có được ghi nhận không. Website có thu thập dữ liệu khách thì cần nói rõ trong chính sách quyền riêng tư.

## Một món hàng, một lời mời rõ ràng

Lần đầu nên chọn một món thay vì cả cửa hàng. Món hợp để thử thường là món khách cũ hay mua lại, còn hàng để giao và còn lãi sau khi trừ các chi phí.

Lời mời cần nói được khách nhận gì, giá bao nhiêu và phải làm gì tiếp theo. Ví dụ: "Áo sơ mi linen đủ size, giá ghi trên từng ảnh. Thử tại cửa hàng hoặc giao tận nhà. Nhắn chiều cao, cân nặng để được tư vấn size." Chỉ hứa điều bạn làm được. Ảnh chụp hàng thật bằng điện thoại ở nơi đủ sáng là dùng được.

## Nghĩ về ngân sách

Không có một con số đúng cho mọi cửa hàng. Bạn có thể tự tính theo thứ tự này:

1. Một đơn hàng còn lãi bao nhiêu sau tiền hàng, đóng gói và giao hàng?
2. Trong khoản lãi đó, bạn chấp nhận chi tối đa bao nhiêu để có một khách mới?
3. Khoản nào bạn có thể mất hết mà cửa hàng vẫn hoạt động bình thường? Đó là mức trần cho lần thử đầu.

Meta khuyên cho quảng cáo chạy ít nhất 7 ngày để hệ thống có thời gian học. Vì vậy hãy chia khoản thử cho đủ số ngày, và hạn chế sửa liên tục. Hết đợt, so tiền đã chi với số đơn trong bảng ghi của bạn rồi quyết định chạy tiếp, đổi nội dung hay dừng.

Đọc thêm: [Tài khoản quảng cáo Facebook bị hạn chế: lý do và cách gửi xem xét](/bai-viet/tai-khoan-quang-cao-facebook-bi-han-che-ly-do-va-cach-gui-xem-xet)
Dịch vụ liên quan: [Quảng cáo Facebook](/dich-vu/quang-cao-facebook)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1717390758666-97dc77ef7a8c'),
    category: `Khôi phục tài khoản`,
    title: `Checkpoint hay bị vô hiệu hóa: cách phân biệt và xử lý`,
    excerpt: `Đọc đúng thông báo của Facebook để biết tài khoản cần xác minh, cần kháng nghị hay không còn được xem xét lại.`,
    body: `Nhiều người gọi chung mọi trường hợp không vào được Facebook là bị khóa. Thật ra có những tình trạng rất khác nhau, và mỗi loại cần một cách làm riêng. Trước khi gửi bất cứ thứ gì, hãy đăng nhập tại facebook.com, đọc hết thông báo và chụp màn hình lại.

## Checkpoint: Facebook muốn biết đó có phải là bạn

Checkpoint là cách gọi quen thuộc của bước kiểm tra bảo mật. Facebook có thể tạm khóa tài khoản khi thấy hoạt động bất thường, ví dụ có người đăng nhập từ nơi lạ. Màn hình thường có nút Bắt đầu và các bước để bạn xác nhận danh tính.

Tình trạng này chưa có nghĩa là bạn vi phạm. Việc cần làm là chứng minh bạn là chủ tài khoản:

1. Dùng thiết bị và mạng bạn vẫn hay đăng nhập.
2. Bấm Bắt đầu rồi làm đúng bước Facebook đưa ra. Các bước có thể khác nhau giữa từng tài khoản.
3. Nếu chờ mã mà không thấy, kiểm tra đúng số điện thoại, đúng email, thư rác và tin nhắn bị chặn.
4. Đã xin mã nhiều lần thì đợi một ngày rồi thử lại.
5. Vào được rồi thì đổi mật khẩu và xem lại các thiết bị đang đăng nhập.

## Đình chỉ: vẫn còn thời hạn để kháng nghị

Nếu màn hình ghi "Chúng tôi đã đình chỉ tài khoản của bạn", lý do thường liên quan đến Tiêu chuẩn cộng đồng. Lúc này người khác không thấy trang cá nhân của bạn và bạn cũng không dùng được.

Theo Trung tâm trợ giúp của Facebook, bạn có **180 ngày** để kháng nghị, và thời hạn này có thể khác tùy khu vực. Hãy xem ngày ghi trong thông báo của chính bạn và đừng để sát hạn mới làm. Để bắt đầu, đăng nhập và làm theo phần kháng nghị hiện ra.

Khi viết kháng nghị, nên giữ ngắn gọn:

- Nói rõ bạn không đồng ý với quyết định nào.
- Kể đúng việc đã xảy ra, theo thứ tự thời gian.
- Nếu tài khoản từng bị người khác chiếm, ghi thời điểm và gửi kèm bằng chứng nếu có chỗ tải lên.
- Nếu bạn có đăng nội dung sai quy định, nên nói thật. Không đổ cho người khác.

## Vô hiệu hóa: kiểm tra xem còn được xem xét lại không

Tài khoản bị đình chỉ sẽ bị vô hiệu hóa vĩnh viễn nếu quá hạn mà không kháng nghị, hoặc kháng nghị không được chấp nhận. Facebook cho biết khi đó bạn không thể yêu cầu xem xét lại nữa. Với vi phạm nghiêm trọng, tài khoản có thể bị vô hiệu hóa ngay mà không qua bước đình chỉ.

Vì vậy, câu chữ trên màn hình rất quan trọng. Nếu vẫn có nút yêu cầu xem xét, hãy dùng nút đó. Nếu thông báo ghi quyết định là cuối cùng, bạn nên thận trọng với người nói có đường riêng để mở. Hãy dành thời gian báo cho khách quen và kiểm tra xem Trang của bạn còn quản trị viên nào khác không.

## Chuẩn bị giấy tờ cho đúng

Không phải trường hợp nào cũng cần giấy tờ. Chỉ gửi khi Facebook yêu cầu, và chỉ gửi loại được hỏi, vì gửi thừa có thể làm việc xét duyệt chậm hơn.

- Dùng giấy tờ thật của bạn, ví dụ căn cước, hộ chiếu hoặc giấy phép lái xe.
- Giấy tờ cần có tên và ngày sinh, hoặc tên và ảnh, tùy Facebook đang hỏi gì.
- Chụp đủ bốn góc, đủ sáng, không lóa, chữ và ảnh đọc được rõ.
- Không chỉnh sửa ảnh bằng phần mềm. Muốn che thông tin không cần thiết thì che trên giấy trước khi chụp.
- Giấy tờ giả hoặc mượn của người khác chỉ làm mọi chuyện khó hơn.

Sau khi gửi, theo dõi email đã đăng ký và đừng gửi lặp lại nhiều lần. Nếu đọc thông báo mà vẫn chưa rõ mình ở trường hợp nào, bạn có thể gửi ảnh chụp cho FagePage xem giúp.

Đọc thêm: [Facebook bị hack: những việc cần làm trong giờ đầu tiên](/bai-viet/facebook-bi-hack-nhung-viec-can-lam-trong-gio-dau-tien)
Dịch vụ liên quan: [Mở khóa tài khoản](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1584433144859-1fc3ab64a957'),
    category: `Bảo mật`,
    title: `Bật xác thực 2 yếu tố cho Facebook, Instagram và TikTok`,
    excerpt: `Các bước bật lớp bảo vệ thứ hai trên ba nền tảng và cách cất mã khôi phục để đổi điện thoại vẫn vào được.`,
    body: `Mật khẩu có thể bị lộ mà bạn không biết. Khi bật xác thực 2 yếu tố, người có mật khẩu vẫn cần thêm một mã hoặc một thiết bị của bạn mới đăng nhập được. Bạn nên làm trên chiếc điện thoại chính của mình, và làm luôn phần lưu mã khôi phục ở cuối.

## Chọn cách nhận mã

- **Ứng dụng xác thực**, ví dụ Google Authenticator hoặc Duo Mobile. Mã hiện ngay trong ứng dụng, không cần chờ tin nhắn. Instagram khuyên dùng cách này.
- **Tin nhắn SMS.** Dễ dùng, nhưng bạn phải giữ được số điện thoại và có sóng.
- **Khóa bảo mật.** Đây là một thiết bị nhỏ cắm hoặc chạm vào máy, Facebook có hỗ trợ. Khóa chỉ dùng được trên một số thiết bị và trình duyệt, nên hãy bật thêm một cách khác để dự phòng.

Nếu được, hãy dùng ứng dụng xác thực. Trước khi bật, kiểm tra email và số điện thoại trong tài khoản vẫn là của bạn.

## Bật trên Facebook và Instagram

Hai nền tảng này dùng chung Trung tâm tài khoản nên các bước gần giống nhau. Meta đang chuyển dần Trung tâm tài khoản sang Tài khoản Meta, nên tên mục trên máy bạn có thể khác một chút.

1. Mở Cài đặt. Trên Facebook, mục này nằm trong Cài đặt và quyền riêng tư.
2. Chọn Trung tâm tài khoản, rồi chọn Mật khẩu và bảo mật.
3. Chọn Xác thực 2 yếu tố, sau đó chọn tài khoản muốn bật.
4. Chọn cách nhận mã và làm theo hướng dẫn trên màn hình.
5. Quay lại bước 3 và làm tiếp cho tài khoản còn lại. Bật cho Facebook không có nghĩa là Instagram cũng đã bật.

Với Instagram, bạn cần làm trong ứng dụng trên điện thoại nếu muốn dùng ứng dụng xác thực.

## Bật trên TikTok

1. Mở Hồ sơ, bấm nút Menu ở góc trên, chọn Cài đặt và quyền riêng tư.
2. Chọn Bảo mật và quyền, rồi chọn Xác minh 2 bước.
3. Chọn ít nhất hai phương thức, ví dụ ứng dụng xác thực và email.
4. Làm theo hướng dẫn rồi bấm Bật.

Trong lúc cài ứng dụng xác thực, nếu TikTok đưa cho bạn một mã khôi phục, hãy lưu lại ngay. Mã này có thể cần đến khi bạn đặt lại phương thức xác thực. Tài khoản TikTok dùng để chạy quảng cáo có phần cài đặt riêng trong Trình quản lý quảng cáo, nên hãy kiểm tra cả ở đó.

## Lưu mã khôi phục ở nơi tìm lại được

Mã khôi phục giúp bạn vào tài khoản khi mất điện thoại hoặc không nhận được tin nhắn. Nhiều người bỏ qua bước này, đến lúc đổi máy mới biết là cần.

- **Facebook:** trong mục Xác thực 2 yếu tố, chọn Phương thức khác, rồi Mã khôi phục. Bạn nhận được 10 mã, mỗi mã dùng một lần.
- **Instagram:** cũng trong mục đó, chọn Phương thức khác, rồi Mã dự phòng.

Dùng gần hết hoặc nghi mã bị lộ thì bấm Nhận mã mới. Trên Instagram, bộ mã cũ sẽ bị hủy khi bạn lấy bộ mới.

Hãy chép mã ra giấy và cất cùng giấy tờ quan trọng, hoặc lưu trong một ứng dụng quản lý mật khẩu. Đừng chỉ để ảnh chụp trong chính chiếc điện thoại đó, vì mất máy là mất luôn mã. Cũng đừng gửi mã vào nhóm chat của cửa hàng.

Trước khi đổi điện thoại hoặc bỏ số cũ, hãy chuyển ứng dụng xác thực sang máy mới, cập nhật số điện thoại và đăng nhập thử. Khi mọi thứ đã chạy tốt thì mới xóa máy cũ.

Cuối cùng, mã đăng nhập và mã khôi phục chỉ dành cho bạn. Nếu có người gọi hoặc nhắn xin mã, dù họ tự nhận là nhân viên nền tảng hay bên dịch vụ, hãy từ chối.

Đọc thêm: [Nhận ra tin nhắn giả danh Meta báo vi phạm bản quyền](/bai-viet/nhan-ra-tin-nhan-gia-danh-meta-bao-vi-pham-ban-quyen)
Dịch vụ liên quan: [Mở khóa tài khoản](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1753162661640-f52723dde6a6'),
    category: `Quảng cáo`,
    title: `Quay video quảng cáo TikTok bằng điện thoại: giữ người xem từ đầu`,
    excerpt: `Cách chọn cảnh mở đầu, quay ngay tại cửa hàng và đọc số liệu để biết đoạn nào làm người xem lướt đi.`,
    body: `Người xem TikTok lướt rất nhanh. Nếu video mở đầu bằng logo, nhạc dạo và câu "xin chào các bạn", nhiều người đã đi trước khi thấy món hàng. TikTok khuyên nhà quảng cáo nói được nội dung chính trong 3 giây đầu và dồn sức giữ người xem trong 6 giây đầu. Cửa hàng nhỏ làm được việc này bằng một chiếc điện thoại.

## Chọn cảnh mở đầu

Cảnh đầu nên khiến người xem hiểu ngay video nói về cái gì, hoặc muốn biết chuyện gì xảy ra tiếp theo. Vài cách dễ quay tại cửa hàng:

- **Bắt đầu giữa hành động.** Nước sốt đang rưới lên bát mì, kéo đang cắt vải, hộp hàng đang mở.
- **Nêu đúng điều khách hay than phiền.** "Giày trắng đi mưa một lần là ố." Vừa nói vừa đưa chiếc giày lên trước máy.
- **Trả lời một câu khách hay hỏi.** "Mình cao một mét rưỡi mặc quần này có dài không?" Rồi cho người mặc thử bước ra.
- **Cho xem kết quả trước.** Chiếc bánh đã trang trí xong, sau đó mới quay lại từ đầu.

Lời mở đầu phải đúng với phần sau. Mở đầu gây sốc rồi nói sang chuyện khác sẽ làm người xem khó chịu. Quảng cáo nói quá công dụng hoặc không khớp với sản phẩm cũng có thể bị từ chối.

## Quay tại cửa hàng

1. Lau ống kính. Vết dầu tay làm hình mờ mà lúc quay rất dễ bỏ qua.
2. Quay dọc, khung 9:16, độ phân giải từ 720p trở lên.
3. Đứng quay mặt về phía cửa ra vào hoặc cửa sổ để ánh sáng chiếu vào người và sản phẩm. Tắt bớt đèn nếu màu bị ám vàng.
4. Kê điện thoại lên giá đỡ hoặc chồng hộp. Nếu cầm tay, giữ hai khuỷu tay sát người.
5. Đưa máy lại gần sản phẩm, đừng phóng to bằng hai ngón tay.
6. Quay thử vài giây rồi nghe lại. Nếu quạt hoặc tiếng xe quá to, đổi chỗ hoặc thu lời riêng.

Để chữ và sản phẩm ở khoảng giữa khung hình. Mép phải và phần dưới thường bị nút bấm, tên tài khoản và chú thích che mất. Thêm phụ đề ngắn cho người xem không bật tiếng.

## Một kịch bản ngắn để thử

Giả sử bạn bán hộp cơm giữ nhiệt. Mỗi dòng là một cảnh quay:

1. Mở nắp, hơi nóng bốc lên. Lời: "Cơm nấu từ sáng, giờ là trưa."
2. Tay xếp từng ngăn vào hộp, thấy rõ kích thước so với bàn tay.
3. Nghiêng hộp trên bồn rửa để người xem thấy nắp có kín hay không. Quay một lần, không cắt.
4. Nói giá, màu đang có và cách mua.

Nếu hơi nóng không bốc lên thật thì đừng dựng cảnh đó. Hãy chọn một điểm khác mà sản phẩm làm được thật.

## Quay nhiều mở đầu cho một video

Giữ nguyên phần thân, chỉ thay cảnh đầu. Quay ba cảnh mở đầu trong cùng một buổi thì gần như không tốn thêm công, mà bạn có ba video để so sánh.

Khi quảng cáo đã chạy, xem trong TikTok Ads Manager:

- Số lượt xem 2 giây và 6 giây so với số lần hiển thị. Nếu thấp hơn các video khác của bạn, hãy đổi cảnh mở đầu.
- Thời gian phát trung bình. Nếu người xem qua được đoạn đầu rồi bỏ đi, hãy cắt bớt phần giữa.
- Số tin nhắn hoặc đơn hàng. Video nhiều người xem mà không ai mua thì cần xem lại món hàng, giá hoặc lời mời.

## Âm nhạc và người trong video

Doanh nghiệp không được dùng kho nhạc chung của TikTok cho mục đích thương mại. Hãy chọn nhạc trong Thư viện nhạc thương mại, tiếng Anh là Commercial Music Library, hoặc dùng tiếng thật tại cửa hàng. Hỏi ý khách và nhân viên trước khi quay rõ mặt họ. Đừng tải video của người khác về dùng lại khi chưa được phép.

Đọc thêm: [Cửa hàng cần chuẩn bị gì trước lần đầu chạy quảng cáo Facebook](/bai-viet/cua-hang-can-chuan-bi-gi-truoc-lan-dau-chay-quang-cao-facebook)
Dịch vụ liên quan: [Quảng cáo TikTok](/dich-vu/quang-cao-tiktok)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1638687110777-b3fcdf2f9c57'),
    category: `Khôi phục tài khoản`,
    title: `Instagram bị hack hoặc bị vô hiệu hóa: lấy lại theo cách chính thức`,
    excerpt: `Cách phân biệt tài khoản bị hack với bị vô hiệu hóa, và các bước Instagram chỉ dẫn cho từng trường hợp.`,
    body: `Khi không vào được Instagram, nhiều người thử mật khẩu liên tục hoặc nhắn cho một người lạ nhận mở khóa. Hãy dừng lại vài phút để xem chuyện gì đã xảy ra. Bị hack và bị vô hiệu hóa là hai việc khác nhau.

## Phân biệt hai trường hợp

**Bị hack** là có người khác đã vào tài khoản. Dấu hiệu thường gặp là mật khẩu không còn đúng, email hoặc số điện thoại bị đổi, có bài đăng hay tin nhắn bạn không gửi.

**Bị vô hiệu hóa** là Instagram đã khóa tài khoản. Khi đăng nhập đúng thông tin, bạn sẽ thấy thông báo nói rõ điều đó.

Hãy chụp lại màn hình thông báo và ghi ngày giờ. Nếu không đăng nhập được mà cũng không thấy thông báo nào, đó có thể chỉ là lỗi đăng nhập, cũng có thể có người đã vào tài khoản. Bạn cứ làm theo phần bị hack bên dưới.

## Nếu tài khoản bị hack

1. Mở hộp thư email đã đăng ký và tìm thư từ security@mail.instagram.com. Nếu thư báo địa chỉ email vừa bị đổi, hãy bấm mục bảo mật tài khoản trong thư (tiếng Anh là Secure my account). Bạn có thể hoàn tác được thay đổi đó.
2. Nếu không hoàn tác được, vào màn hình đăng nhập, chọn quên mật khẩu rồi nhập tên người dùng, email hoặc số điện thoại để nhận liên kết đăng nhập.
3. Nếu email và số điện thoại đều không còn dùng được, mở [instagram.com/hacked](https://www.instagram.com/hacked) và làm theo hướng dẫn. Nên làm trên điện thoại bạn vẫn hay dùng.
4. Khi được hỏi, nhập một địa chỉ email mà chỉ mình bạn truy cập được. Instagram sẽ gửi các bước tiếp theo về đó.
5. Xác minh bạn là chủ tài khoản. Nếu tài khoản có ảnh của bạn, Instagram có thể yêu cầu bạn quay video selfie, trong đó bạn xoay đầu theo nhiều hướng. Nếu không có ảnh, họ có thể hỏi email hoặc số điện thoại lúc đăng ký và loại thiết bị bạn đã dùng.

Theo Instagram, video selfie không hiện trên nền tảng và được xóa trong vòng 30 ngày. Nếu lần đầu chưa xác minh được, bạn có thể gửi video khác. Hãy quay ở nơi đủ sáng, không đeo khẩu trang hay kính râm.

## Nếu tài khoản bị vô hiệu hóa

Mở ứng dụng, nhập tên người dùng và mật khẩu, rồi làm theo hướng dẫn trên màn hình để yêu cầu xem xét lại. Đây là đường Instagram chỉ dẫn khi bạn cho rằng họ khóa nhầm.

Trước khi gửi, hãy đọc lại lý do ghi trong thông báo và so với nội dung bạn từng đăng. Nếu có ô để viết, chỉ cần vài câu:

- Tài khoản này là của ai, dùng để làm gì.
- Vì sao bạn cho rằng quyết định chưa đúng, nhắc tới bài đăng cụ thể nếu biết.
- Nếu có lỗi thật, nói bạn đã hiểu và sẽ sửa điều gì.

Chỉ gửi giấy tờ thật của chính bạn, và chỉ gửi trong biểu mẫu của Instagram. Nên gửi sớm, trước thời hạn nếu thông báo có ghi, và giữ lại mọi email phản hồi. Instagram là bên quyết định, và có trường hợp tài khoản không được mở lại. Tài khoản đã bị xóa thì không khôi phục được.

## Khi đã vào lại được

- Đổi sang mật khẩu mới, chưa dùng ở nơi nào khác. Đổi cả mật khẩu của email.
- Bật xác thực hai lớp và cất mã dự phòng ở nơi an toàn.
- Kiểm tra email, số điện thoại và các tài khoản liên kết trong Trung tâm tài khoản. Gỡ những gì bạn không nhận ra.
- Thu hồi quyền của ứng dụng bên thứ ba mà bạn không còn dùng.
- Nếu tài khoản có chạy quảng cáo, xem lại chi tiêu và người có quyền quản lý.

Trong lúc chờ, bạn có thể nhận tin nhắn từ người tự xưng là nhân viên Instagram. Đừng đưa mật khẩu hay mã đăng nhập cho bất kỳ ai, kể cả người nói sẽ mở khóa giúp bạn.

Đọc thêm: [Bật xác thực 2 yếu tố cho Facebook, Instagram và TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Dịch vụ liên quan: [Mở khóa Instagram](/dich-vu/mo-khoa-instagram)`,
  },
  {
    slug: '', date: '2026-12-25', image: photo('1758598497429-6eb3895d5bfa'),
    category: `Quảng cáo`,
    title: `Tài khoản quảng cáo Facebook bị hạn chế: lý do và cách gửi xem xét`,
    excerpt: `Cách tìm đúng lý do bị hạn chế, sửa phần cần sửa rồi gửi yêu cầu xem xét cho Meta.`,
    body: `Quảng cáo đang chạy thì dừng, Meta báo tài khoản bị hạn chế. Phản ứng thường gặp là bấm gửi xem xét ngay, hoặc lập tài khoản khác để chạy tiếp. Cả hai cách đều dễ khiến việc khó gỡ hơn. Trước hết, hãy xem chính xác cái gì đang bị hạn chế.

## Xem đúng thứ đang bị hạn chế

Hạn chế có thể nằm ở tài khoản quảng cáo, ở trang Facebook, ở tài khoản doanh nghiệp hoặc ở chính tài khoản cá nhân của bạn. Mỗi nơi có thông báo riêng.

Mở [facebook.com/accountquality](https://www.facebook.com/accountquality), nơi Meta cho xem tình trạng tài khoản. Tùy trang, Meta gọi mục này là Business Support Home hoặc Account Quality. Chọn doanh nghiệp, chọn tài khoản đang gặp vấn đề, rồi đọc phần lý do và phần việc bạn có thể làm. Chụp lại màn hình trước khi bấm bất cứ nút nào.

Cũng cần phân biệt với hai trường hợp nhẹ hơn:

- **Một quảng cáo bị từ chối.** Tài khoản vẫn dùng được. Bạn thường có thể sửa quảng cáo rồi gửi duyệt lại.
- **Thanh toán thất bại.** Quảng cáo tạm dừng cho tới khi bạn trả hết số dư còn nợ. Hãy kiểm tra thẻ và phần thanh toán trước.

## Những lý do thường gặp

Theo các trang hướng dẫn của Meta, tài khoản có thể bị hạn chế khi:

- Vi phạm Tiêu chuẩn quảng cáo nhiều lần hoặc vi phạm nặng.
- Có hoạt động bất thường, ví dụ dấu hiệu người lạ đã vào tài khoản.
- Tìm cách tránh quy trình duyệt hoặc tránh một lần xử lý trước đó.
- Dùng tài khoản cá nhân không thật để lập tài khoản doanh nghiệp và chạy quảng cáo.

Meta xem cả hình ảnh, video, chữ viết, đối tượng nhắm tới và trang đích. Quảng cáo viết đúng mà trang đích hứa quá mức vẫn có thể bị từ chối. Quảng cáo đã chạy cũng có thể bị xem lại.

## Việc cần làm trước khi gửi

1. Nếu nghi bị xâm nhập, đổi mật khẩu, bật xác thực hai lớp và gỡ người lạ khỏi danh sách quản lý. Kiểm tra xem có chiến dịch nào không phải của bạn.
2. Mở lại các quảng cáo từng bị từ chối. Đối chiếu từng cái với Tiêu chuẩn quảng cáo tại [transparency.meta.com](https://transparency.meta.com).
3. Sửa trang đích. Bỏ lời hứa chắc chắn về kết quả, ghi rõ giá, thông tin liên hệ và chính sách đổi trả.
4. Kiểm tra tên doanh nghiệp, địa chỉ và thông tin thanh toán có khớp với thực tế không.
5. Nếu Meta yêu cầu xác minh danh tính hoặc doanh nghiệp, chỉ dùng giấy tờ thật và còn hạn của chính bạn.

## Gửi yêu cầu xem xét

Bạn cần có quyền quản trị tài khoản quảng cáo. Nếu thấy nút yêu cầu xem xét, hãy bấm và làm theo hướng dẫn. Nếu không thấy, hãy đọc kỹ lại thông báo và email của Meta. Không phải trường hợp nào cũng gửi xem xét được.

Nếu được viết giải thích, viết ngắn và đúng sự thật. Ví dụ: "Cửa hàng chúng tôi bán đồ gia dụng tại Hà Nội. Quảng cáo ngày 3 có câu nói quá về công dụng của máy lọc nước. Chúng tôi đã gỡ quảng cáo và sửa trang sản phẩm. Mong được xem xét lại." Nếu bạn cho rằng Meta nhầm, hãy nói rõ quảng cáo nào và vì sao nó đúng quy định.

Meta cho biết việc xem xét thường xong trong 48 giờ, nhưng có thể lâu hơn. Kết quả được báo qua email. Quyết định là của Meta, và không ai bên ngoài có thể hứa chắc kết quả.

## Trong lúc chờ

Đừng mua hay thuê tài khoản quảng cáo, và đừng lập tài khoản mới để chạy tiếp. Việc đó có thể bị xem là né tránh xử lý và ảnh hưởng tới cả trang của bạn. Hãy đăng bài bình thường nếu trang vẫn hoạt động, trả lời khách cũ và chuẩn bị mẫu quảng cáo mới đúng quy định.

Ai tự xưng là nhân viên Meta rồi nhắn tin xin mật khẩu hoặc mã đăng nhập đều là lừa đảo. Đừng đưa, dù họ có biết tên tài khoản của bạn.

Đọc thêm: [Cửa hàng cần chuẩn bị gì trước lần đầu chạy quảng cáo Facebook](/bai-viet/cua-hang-can-chuan-bi-gi-truoc-lan-dau-chay-quang-cao-facebook)
Dịch vụ liên quan: [Quảng cáo Facebook](/dich-vu/quang-cao-facebook)`,
  },
];

// Cùng thứ tự với bản tiếng Việt ở trên.
export const postsEnglish = [
  {
    category: `Account recovery`,
    title: `Facebook hacked: what to do in the first hour`,
    excerpt: `What to do, and in which order, when a stranger logs in to your Facebook or changes your password.`,
    body: `When people find out someone else is in their account, many keep guessing passwords or go online looking for someone to unlock it. Both waste time. Pick up the phone or computer you normally use for Facebook and work through the steps below in order.

## Know the signs of a takeover

Act straight away if you see any of these:

- An email says your password, email address or phone number was changed, and you did not do it.
- There are posts, comments or messages you never sent.
- Your login list shows a device or place you do not recognise.
- The password you always use suddenly stops working.

Take screenshots of what you see, with the date and time. Save the links to your profile and to any Page you manage, because whoever took the account may change its name or photo.

## Get back in

1. Open the inbox of the email address registered with Facebook. If that email also looks tampered with, change its password first. Whoever controls the email can reset the Facebook password.
2. Look for a message about an email change. Facebook sends it to the old address, with a link to reverse the change. Check the sender's domain carefully before you click.
3. Go to [facebook.com/hacked](https://www.facebook.com/hacked) and follow the instructions. Facebook advises using a device you have logged in on before.
4. If you are asked to confirm your identity, only send your own genuine documents, photographed clearly.

If a code does not arrive, check your spam folder and blocked messages. If you have already asked for several codes, wait a day before trying again.

## Once you are back in

A new password is not enough, because the other person may still be logged in elsewhere. Do these as well:

- Set a new password that you do not use anywhere else.
- Go to Settings, Accounts Center, Password and security, open Where you're logged in and log out every device you do not know.
- Remove any email address or phone number that is not yours.
- Turn on two-factor authentication and save your recovery codes.
- Remove unfamiliar apps and websites connected to the account.

If you manage a Page, check who has access and remove strangers. If you recently lost access to the Page, Facebook has a separate recovery form for hacked Pages. To send it, you need to log in with the profile you use to manage that Page.

If a bank card is attached for advertising, look at recent campaigns and charges right away. Turn off any campaign you did not create. If you see a charge that is not yours, call your bank and have the card blocked.

## Warn people, and avoid a second scam

People who take over accounts often message the victim's friends to borrow money or send links. Call or use another app to tell your family, staff and regular customers. Ask them not to send money, click links or read out a code to anyone. If someone has already lost money, they should contact their bank and the police soon, with screenshots of the messages.

Once you post asking for help, strangers will often offer to unlock the account. Do not give your password or an OTP to anyone, even someone who says they work for Facebook. Be wary of any promise of certain recovery too, because Facebook makes the final decision.

If you have done all of this and still cannot get in, keep your screenshots and the related emails. You can send them to FagePage for a look, and we do not need your password.

Read next: [Turn on two-factor login for Facebook, Instagram and TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Related service: [Account recovery](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    category: `Security`,
    title: `How to spot fake Meta copyright and violation messages`,
    excerpt: `How to check whether a violation notice really comes from Meta before you click the link inside it.`,
    body: `You manage a Page and a message arrives: your Page has infringed copyright and will be deleted unless you verify now. The sender has a Meta logo, the wording looks serious, and there is a link underneath. This is a common type of scam, built to collect an admin's password and login codes.

## Signs of a fake

- It comes from an unknown account or Page with a name like support team or copyright centre. Anyone can choose a name and a profile picture.
- The deadline is very short, with a threat to delete your Page.
- It does not say which post is the problem.
- The link leads to an address that is not Meta's, or one that looks similar with a few letters wrong.
- It asks for a password, a login code or card details, or wants you to download a file.
- You are tagged in a public post saying your Page is about to be locked.

One of these is enough reason to stop. Good spelling proves nothing.

## Where to check a notice

Do not click the link in the message. Open the Facebook app yourself, or type facebook.com into your browser, and look here:

1. **Support Inbox.** Click your profile picture, choose Help & support, then Support Inbox. To see messages for a Page, you need to be logged in as its admin.
2. **Account Status.** Open your profile, click the three dots below your name and choose the status option. It also covers Pages and groups you manage.
3. **Recent emails.** Go to Settings, Accounts Center, Password and security, then Recent emails. It lists security emails Facebook sent in the past year, while other emails only show for two days. You can also open [facebook.com/recent_emails/security](https://www.facebook.com/recent_emails/security) directly.
4. **Meta Business Support Home.** If you run ads, open [facebook.com/accountquality](https://www.facebook.com/accountquality) to see whether your ad account or Page is restricted.

For emails, look at the part after the @ sign. Meta says its emails only come from fb.com, facebook.com, facebookmail.com, instagram.com, meta.com, metamail.com and subdomains of these. Facebook also never asks for your password by email.

If none of these places shows a matching notice, treat the message as fake. Report the sender and delete it. You can forward suspicious emails to phish@fb.com.

## When the copyright notice is real

Sometimes content really is removed for copyright. The notice may then include the name and email address of the person who reported it. If you have the right to use the content, appeal through the link in the notice inside your own account. If you used someone's music or photos without permission, take down similar posts and contact the owner.

## If you already clicked or typed something in

If you only opened the link, close the page and do not download anything. If you entered a password or a code, do this right away:

1. Change your Facebook password, and change it anywhere else you use the same one.
2. Log out unknown devices under Where you're logged in.
3. Check who has access to your Page and ad account.
4. If you can no longer get in, go to [facebook.com/hacked](https://www.facebook.com/hacked).
5. If you entered card details, call your bank and have the card blocked.

If you downloaded and opened a strange file, disconnect that computer from the internet, run a virus scan and change your passwords from another device.

If several people manage your Page, share this with all of them. One wrong click puts the whole Page at risk, so agree on one habit: open Facebook yourself and check there first, without clicking the link.

Read next: [Turn on two-factor login for Facebook, Instagram and TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Related service: [Impersonation reports](/dich-vu/xu-ly-tai-khoan-gia-mao)`,
  },
  {
    category: `Advertising`,
    title: `What a shop should prepare before its first Facebook ads`,
    excerpt: `Page, access, payment, tracking, offer and budget: six things to sort out before you press publish.`,
    body: `Creating a Facebook ad doesn’t take long. The money is usually lost afterwards, when people click and find an empty Page, nobody answers their message, or nobody can tell where they came from. It pays to get the following done first.

## Your Page and the person answering messages

Open your Page on a phone, as if you had never heard of the shop.

- Are the profile picture, address, opening hours and phone number correct?
- Are there a few recent posts showing the real products and the real shop?
- Is the price easy to find, or do people have to ask?

Then decide who answers messages. Prepare replies to the usual questions about price, sizes, delivery fees and returns. If nobody is on duty in the evening, set up an automatic message saying when you will reply.

## Ad account and payment

Meta has something called a business portfolio, which many people still know as Business Manager. It keeps your Facebook Page, Instagram account and ad account in one place. You create and manage it in Meta Business Suite at [business.facebook.com](https://business.facebook.com).

1. The shop owner should create it and keep full control. Don’t let a hired advertiser hold it in their name for you.
2. Add your Page. A Page can belong to only one business, so if yours sits in someone else’s portfolio, sort that out first.
3. Give one more person you trust full control, in case you lose access to your personal Facebook account.
4. Staff and partners only need the access their work requires. Nobody needs your password.
5. Turn on two-factor authentication for everyone who has access.

When you create the ad account, check the time zone and currency carefully. Changing either one later is a nuisance, because Meta creates a new ad account. Use your own card or the company’s, and check its limit and expiry date. If a payment fails, your ads pause until the balance is paid.

## Knowing where customers come from

If you sell through messages, a spreadsheet is enough to begin with. Each day, write down how many people messaged, how many seriously asked to buy and how many ordered. Remember to ask new customers how they found you.

If you sell on a website, install the Meta Pixel and check it in Events Manager before you run anything. Place a test order yourself to see whether the purchase is recorded. If the website collects customer data, say so clearly in your privacy policy.

## One product and a clear offer

For the first round, pick one product instead of the whole shop. A good candidate is something existing customers come back for, that you have in stock and that still makes a profit after costs.

The offer should tell people what they get, what it costs and what to do next. For example: “Linen shirts in all sizes, price shown on each photo. Try one on at the shop or have it delivered. Send us your height and weight and we will suggest a size.” Only promise what you can do. Photos of the real product, taken on a phone in good light, will do.

## Thinking about budget

No single figure is right for every shop. You can work out your own in this order:

1. How much profit is left on one order after the product, packaging and delivery?
2. Out of that profit, what is the most you would pay to gain one new customer?
3. How much could you lose completely while the shop carries on as normal? That is the ceiling for your first test.

Meta suggests running ads for at least 7 days so the system has time to learn. Spread your test money over enough days, and try not to keep changing things. At the end, compare what you spent with the orders in your own records, then decide whether to continue, change the content or stop.

Read next: [Facebook ad account restricted: why, and how to request a review](/bai-viet/tai-khoan-quang-cao-facebook-bi-han-che-ly-do-va-cach-gui-xem-xet)
Related service: [Facebook ads](/dich-vu/quang-cao-facebook)`,
  },
  {
    category: `Account recovery`,
    title: `Checkpoint or disabled account: how to tell and what to do`,
    excerpt: `Read the Facebook notice correctly to know whether to verify, appeal, or accept that no further review is possible.`,
    body: `Many people say "locked" for any situation where they cannot get into Facebook. In fact there are several quite different states, and each needs its own approach. Before you send anything, log in at facebook.com, read the whole notice and take a screenshot.

## Checkpoint: Facebook wants to know it is you

Checkpoint is the everyday name for a security check. Facebook may lock an account for a while when it sees unusual activity, such as a login from an unfamiliar place. The screen usually has a Get started button and steps to confirm your identity.

This does not mean you broke a rule. What you need to do is show that the account is yours:

1. Use the device and network you normally log in with.
2. Press Get started and follow the steps Facebook gives you. They can differ from one account to another.
3. If a code does not arrive, check that the phone number and email are the right ones, then look in spam and blocked messages.
4. If you have asked for several codes, wait a day before trying again.
5. Once you are in, change your password and review the devices that are logged in.

## Suspended: there is still time to appeal

If the screen says "We suspended your account", the reason is usually linked to the Community Standards. Other people cannot see your profile and you cannot use it.

According to the Facebook Help Center, you have **180 days** to appeal, and this can vary by region. Check the date in your own notice and do not leave it to the last moment. To start, log in and follow the appeal prompt.

Keep the appeal short:

- Say which decision you disagree with.
- Describe what happened, truthfully and in order.
- If someone else had taken over the account, give the date and attach evidence if there is a place to upload it.
- If you did post something against the rules, say so. Do not blame someone else.

## Disabled: check whether a review is still possible

A suspended account is permanently disabled if the deadline passes without an appeal, or if the appeal is not accepted. Facebook says you cannot ask for another review after that. For serious violations, an account can be disabled at once without being suspended first.

That is why the exact wording on the screen matters. If there is still a button to request a review, use it. If the notice says the decision is final, be careful with anyone who claims to have a private way in. Spend the time telling your regular customers, and check whether your Page has another admin.

## Get your documents right

Not every case needs documents. Send them only when Facebook asks, and only the type it asks for, because extra files can slow the review down.

- Use your own genuine ID, such as an identity card, passport or driving licence.
- It should show your name and date of birth, or your name and photo, depending on what Facebook asks for.
- Photograph all four corners in good light, without glare, so the text and photo are easy to read.
- Do not edit the photo with software. To hide details Facebook does not need, cover them on the document before you take the picture.
- Fake or borrowed documents only make things harder.

After sending, watch the email address registered with the account and do not submit the same thing over and over. If you have read the notice and still cannot tell which case is yours, you can send FagePage a screenshot and we will take a look.

Read next: [Facebook hacked: what to do in the first hour](/bai-viet/facebook-bi-hack-nhung-viec-can-lam-trong-gio-dau-tien)
Related service: [Account recovery](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    category: `Security`,
    title: `Turn on two-factor login for Facebook, Instagram and TikTok`,
    excerpt: `How to add a second login step on three platforms and store recovery codes for when you change phones.`,
    body: `A password can leak without you knowing. With two-factor authentication on, someone who has your password still needs a code or a device of yours to log in. Set it up on your main phone, and do the recovery code part at the end in the same sitting.

## Choose how you get codes

- **An authenticator app**, such as Google Authenticator or Duo Mobile. The code appears in the app, so there is no text message to wait for. Instagram recommends this option.
- **Text message.** Easy to use, but you need to keep the phone number and have a signal.
- **A security key.** This is a small device you plug in or tap, and Facebook supports it. Keys only work on certain devices and browsers, so set up a second method as a backup.

Use an authenticator app if you can. Before you start, check that the email address and phone number on the account are still yours.

## Facebook and Instagram

Both use Accounts Center, so the steps are nearly the same. Meta is gradually moving Accounts Center to Meta Account, so the menu names you see may differ slightly.

1. Open Settings. On Facebook it is under Settings & privacy.
2. Choose Accounts Center, then Password and security.
3. Choose Two-factor authentication, then the account you want to protect.
4. Pick how you want to get codes and follow the instructions on screen.
5. Go back to step 3 and repeat for the other account. Turning it on for Facebook does not mean it is on for Instagram.

For Instagram, you need to use the phone app if you want to set up an authenticator app.

## TikTok

1. Open Profile, tap the Menu button at the top and choose Settings and privacy.
2. Choose Security & permissions, then 2-step verification.
3. Pick at least two methods, for example an authenticator app and email.
4. Follow the instructions, then tap Turn on.

If TikTok shows you a recovery code while you set up the authenticator app, save it right away. You may need it to reset your verification method later. TikTok accounts used for advertising have their own setting in TikTok Ads Manager, so check there too.

## Keep recovery codes where you can find them

Recovery codes let you in when you lose your phone or cannot receive texts. Many people skip this step and only notice when they change phones.

- **Facebook:** under Two-factor authentication, choose Additional methods, then Recovery codes. You get 10 codes, and each works once.
- **Instagram:** in the same place, choose Additional methods, then Backup codes.

If you are running out, or think someone has seen them, choose Get new codes. On Instagram, the old set is cancelled when you get a new one.

Write the codes on paper and keep them with your important documents, or store them in a password manager. Do not rely on a screenshot on that same phone, because if the phone goes, so do the codes. Do not post them in your shop's group chat either.

Before you change phones or give up an old number, move the authenticator app to the new phone, update your number and try logging in. Only wipe the old phone once everything works.

Finally, login codes and recovery codes are for you alone. If someone calls or messages to ask for one, say no, even if they claim to work for the platform or a service company.

Read next: [How to spot fake Meta copyright and violation messages](/bai-viet/nhan-ra-tin-nhan-gia-danh-meta-bao-vi-pham-ban-quyen)
Related service: [Account recovery](/dich-vu/mo-khoa-tai-khoan)`,
  },
  {
    category: `Advertising`,
    title: `TikTok ads filmed on a phone: hold viewers from the first second`,
    excerpt: `How to choose an opening shot, film it in your shop and read the numbers that show where people leave.`,
    body: `People scroll through TikTok quickly. If a video opens with a logo, an intro tune and “hello everyone”, many viewers are gone before they see the product. TikTok advises advertisers to get the main point across in the first 3 seconds and to work hardest on holding attention in the first 6. A small shop can do that with one phone.

## Choose the opening shot

The first shot should tell viewers what the video is about, or make them want to see what happens next. Some openings that are easy to film in a shop:

- **Start in the middle of the action.** Sauce going over a bowl of noodles, scissors cutting cloth, a parcel being opened.
- **Name something customers complain about.** “White shoes stain after one walk in the rain.” Hold the shoe up to the camera as you say it.
- **Answer a question you often get.** “I’m one metre fifty. Will these trousers be too long?” Then have someone walk out wearing them.
- **Show the result first.** The finished cake, then back to the beginning.

The opening has to match what follows. A shocking first line that leads somewhere else annoys people. Ads that exaggerate what a product does, or that don’t match the product, can also be rejected.

## Filming in the shop

1. Wipe the lens. Finger marks blur the picture and are easy to miss while filming.
2. Film upright in 9:16, at 720p or higher.
3. Face the door or a window so the light falls on you and the product. Turn off some lamps if the colours look yellow.
4. Rest the phone on a stand or a stack of boxes. If you hold it, keep your elbows against your body.
5. Move the phone closer to the product instead of pinching to zoom.
6. Record a few seconds and listen back. If a fan or traffic is too loud, move or record the voice separately.

Keep text and the product near the middle of the frame. The right edge and the bottom are often covered by buttons, the account name and the caption. Add short subtitles for people watching without sound.

## A short script to try

Say you sell insulated lunch boxes. Each line is one shot:

1. Open the lid and let the steam rise. Voice: “I cooked this rice in the morning. It’s lunchtime now.”
2. Hands place each compartment in the box, so the size is clear.
3. Tilt the box over a sink to show whether the lid leaks. Film it in one take, without cuts.
4. Give the price, the colours in stock and how to buy.

If there is no real steam, don’t stage that shot. Pick something else the product really does.

## Film several openings for one video

Keep the main part the same and change only the first shot. Filming three openings in one session is hardly any extra work, and it gives you three videos to compare.

Once the ads are running, look at these in TikTok Ads Manager:

- 2-second and 6-second video views compared with impressions. If they are lower than for your other videos, change the opening.
- Average play time. If people get past the start and then leave, trim the middle.
- Messages or orders. If plenty of people watch and nobody buys, look again at the product, the price or the offer.

## Music and the people in your video

Businesses can’t use TikTok’s general music library for commercial purposes. Choose a track from the Commercial Music Library, or use the real sounds of your shop. Ask customers and staff before you film their faces. Don’t download and reuse other people’s videos without permission.

Read next: [What a shop should prepare before its first Facebook ads](/bai-viet/cua-hang-can-chuan-bi-gi-truoc-lan-dau-chay-quang-cao-facebook)
Related service: [TikTok ads](/dich-vu/quang-cao-tiktok)`,
  },
  {
    category: `Account recovery`,
    title: `Instagram hacked or disabled: the official way to get it back`,
    excerpt: `How to tell a hacked account from a disabled one, and the steps Instagram gives for each.`,
    body: `When Instagram won’t let you in, it is tempting to keep guessing the password or to message a stranger who says they unlock accounts. Take a few minutes first to work out what happened. Being hacked and being disabled are two different problems.

## Work out which one it is

**Hacked** means someone else has got into the account. The usual signs are a password that no longer works, a changed email or phone number, or posts and messages you didn’t send.

**Disabled** means Instagram has closed the account. When you log in with the right details, you see a notice that says so.

Take a screenshot of the notice and write down the date and time. If you can’t log in but see no notice at all, it may just be a login problem, or someone may have got in. Follow the steps for a hacked account below.

## If the account was hacked

1. Open the inbox of your registered email and look for a message from security@mail.instagram.com. If it says your email address was changed, choose “Secure my account” in that message. You may be able to undo the change.
2. If you can’t undo it, go to the login screen, choose the forgotten password option and enter your username, email or phone number to get a login link.
3. If you no longer have access to the email or the phone number, open [instagram.com/hacked](https://www.instagram.com/hacked) and follow the instructions. It is best to do this on the phone you normally use.
4. When asked, enter an email address that only you can open. Instagram sends the next steps there.
5. Confirm that you own the account. If it has photos of you, Instagram may ask for a video selfie in which you turn your head in different directions. If it doesn’t, they may ask for the email or phone number you signed up with and the type of device you used.

Instagram says the video selfie is never shown on the platform and is deleted within 30 days. If the first one doesn’t confirm your identity, you can send another. Film it somewhere bright, without a mask or sunglasses.

## If the account was disabled

Open the app, enter your username and password, then follow the instructions on screen to ask for a review. This is the route Instagram gives for people who think their account was disabled by mistake.

Before you send anything, read the reason in the notice again and compare it with what you have posted. If there is a box to write in, a few sentences are enough:

- Whose account it is and what you use it for.
- Why you think the decision is wrong, naming the post if you know which one it was.
- If you did break a rule, say that you understand it and what you will change.

Only send your own genuine documents, and only through Instagram’s form. Send the request early, before the deadline if the notice gives one, and keep every reply. The decision is Instagram’s, and some accounts are not reopened. An account that has been deleted can’t be restored.

## Once you are back in

- Set a new password you don’t use anywhere else. Change the password of your email too.
- Turn on two-factor authentication and keep the backup codes somewhere safe.
- Check the email, phone number and linked accounts in Accounts Center. Remove anything you don’t recognise.
- Remove access for third-party apps you no longer use.
- If the account runs ads, look over the spending and the list of people who can manage it.

While you wait, you may get messages from people claiming to work for Instagram. Don’t give your password or login code to anyone, including someone who says they will unlock the account for you.

Read next: [Turn on two-factor login for Facebook, Instagram and TikTok](/bai-viet/bat-xac-thuc-2-yeu-to-cho-facebook-instagram-va-tiktok)
Related service: [Instagram recovery](/dich-vu/mo-khoa-instagram)`,
  },
  {
    category: `Advertising`,
    title: `Facebook ad account restricted: why, and how to request a review`,
    excerpt: `How to find the actual reason, fix what needs fixing and then ask Meta for a review.`,
    body: `Your ads stop and Meta says the account is restricted. Most people either press the review button straight away or open another account to keep advertising. Both can make things harder. First, look at what exactly has been restricted.

## Check what is restricted

The restriction may be on the ad account, the Facebook Page, the business account or your own personal account. Each has its own notice.

Open [facebook.com/accountquality](https://www.facebook.com/accountquality), where Meta shows the state of your accounts. Depending on the page, Meta calls this area Business Support Home or Account Quality. Choose the business, choose the account with the problem, then read the reason and the section on what you can do. Take a screenshot before you press anything.

Two milder problems can look similar:

- **A single ad was rejected.** The account still works. You can usually edit the ad and send it for review again.
- **A payment failed.** Ads pause until you clear the outstanding balance. Check your card and the billing section first.

## Common reasons

According to Meta’s help pages, an account can be restricted for:

- Breaking the Advertising Standards repeatedly or seriously.
- Unusual activity, such as signs that a stranger has got in.
- Trying to get around the review process or an earlier penalty.
- Using personal accounts that aren’t genuine to set up business accounts and run ads.

Meta looks at images, video, text, targeting and the page the ad leads to. A careful ad can still be rejected if the landing page promises too much. Ads that are already running can be reviewed again.

## Before you send the request

1. If you suspect a break-in, change your password, turn on two-factor authentication and remove strangers from the list of people with access. Check for campaigns that aren’t yours.
2. Go back through your rejected ads. Compare each one with the Advertising Standards at [transparency.meta.com](https://transparency.meta.com).
3. Fix the landing page. Remove promises of certain results, and state the price, contact details and returns policy.
4. Check that the business name, address and payment details match reality.
5. If Meta asks you to verify your identity or business, use only your own genuine documents that are still valid.

## Requesting the review

You need to be an admin of the ad account. If you see a button to request a review, press it and follow the instructions. If you don’t, read the notice and Meta’s emails again carefully. Not every case can be sent for review.

If you can add an explanation, keep it short and truthful. For example: “We sell household goods in Hanoi. Our ad on the 3rd overstated what a water filter can do. We have removed the ad and corrected the product page. Please review the account again.” If you think Meta got it wrong, say which ad you mean and why it follows the rules.

Meta says reviews are usually finished within 48 hours, though some take longer. The result comes by email. The decision is Meta’s, and nobody outside the company can promise you an outcome.

## While you wait

Don’t buy or rent an ad account, and don’t open a new one to carry on advertising. That can be treated as avoiding enforcement and may affect your Page as well. If the Page still works, post as usual, reply to existing customers and prepare new ads that follow the rules.

Anyone who claims to work for Meta and messages you asking for a password or login code is a scammer. Don’t share it, even if they know the name of your account.

Read next: [What a shop should prepare before its first Facebook ads](/bai-viet/cua-hang-can-chuan-bi-gi-truoc-lan-dau-chay-quang-cao-facebook)
Related service: [Facebook ads](/dich-vu/quang-cao-facebook)`,
  },
];
