// Phần chữ của trang riêng từng dịch vụ, gắn theo tên dịch vụ trong default-content.js.
// problems và prepare: mỗi dòng "Tên: mô tả". questions: mỗi dòng "Câu hỏi? Câu trả lời".
export const serviceTexts = {
  'Mở khóa tài khoản': {
    problems: `Bị đình chỉ, vô hiệu hóa: Nền tảng báo tài khoản vi phạm quy định và bạn không vào dùng như trước được nữa.
Kẹt ở checkpoint: Facebook yêu cầu xác minh danh tính nhưng mã không về, hoặc ảnh giấy tờ gửi lên không được chấp nhận.
Bị người khác chiếm quyền: Mật khẩu, email hoặc số điện thoại đã bị đổi, trên trang có bài đăng không phải của bạn.
Mất quyền quản trị Fanpage: Tài khoản cá nhân vẫn vào được nhưng Fanpage không còn trong danh sách trang bạn quản lý.
TikTok báo bị cấm: Ứng dụng báo tài khoản bị cấm hoặc hạn chế, bạn không đăng được video hay trả lời khách.
Không nhận được mã đăng nhập: SIM cũ đã bỏ hoặc email đăng ký không còn dùng, nên bạn không đặt lại được mật khẩu.`,
    prepare: `Chụp lại thông báo: Chụp cả màn hình, thấy rõ nội dung và ngày giờ, trước khi bấm tiếp vào nút nào khác.
Tìm thiết bị từng đăng nhập: Giữ lại điện thoại hoặc máy tính bạn từng dùng với tài khoản này và khôi phục trên đó.
Kiểm tra email và SIM: Xem email và số điện thoại đã đăng ký còn dùng được không, đổi mật khẩu email nếu nghi bị lộ.
Ghi lại diễn biến: Viết ra ngày bị khóa, việc xảy ra trước đó và những lần kháng nghị đã gửi, kèm phản hồi.`,
    questions: `Kháng nghị có thời hạn không? Có, và mỗi nền tảng một khác. Với tài khoản Facebook bị đình chỉ, trang trợ giúp của Facebook ghi 180 ngày và lưu ý thời hạn thay đổi theo khu vực. Bạn nên gửi sớm, vì quá hạn thì tài khoản bị vô hiệu hóa vĩnh viễn.
Tôi đã kháng nghị và bị từ chối thì còn làm được gì không? Tùy thông báo bạn nhận được. Có trường hợp còn bước xem xét tiếp, có trường hợp nền tảng đã đóng hồ sơ. Bạn gửi ảnh phản hồi, chúng tôi xem và nói thẳng nếu không còn cách.
Tài khoản mua lại của người khác có làm được không? Chúng tôi không nhận. Chúng tôi chỉ hỗ trợ chủ thật của tài khoản, và bước xác minh cũng cần đúng người đó.
Có người hứa mở khóa ngay nếu tôi gửi mã OTP, có nên tin không? Không. Đừng gửi mật khẩu hay mã đăng nhập cho ai, kể cả người tự xưng là nhân viên của nền tảng. Có mã đó, họ có thể lấy luôn tài khoản của bạn.`,
  },
  'Quảng cáo Facebook': {
    problems: `Nhiều lượt xem, ít tin nhắn: Bài quảng cáo có người xem và bấm thích nhưng hộp thư vẫn vắng, tiền thì vẫn trừ mỗi ngày.
Khách hỏi giá rồi im: Tin nhắn có đến nhưng ít người mua, bạn chưa rõ do mẫu quảng cáo hay do cách trả lời.
Quảng cáo bị từ chối: Mẫu quảng cáo không được duyệt và bạn chưa hiểu phần nào vướng chính sách của Meta.
Chi phí tăng dần: Mẫu cũ từng ra khách đều, nay mỗi tin nhắn tốn nhiều tiền hơn mà bạn không biết vì sao.
Chạy lần đầu: Bạn đã có Fanpage nhưng chưa có tài khoản quảng cáo, cần người dựng chiến dịch đầu tiên.
Không có thời gian theo dõi: Bạn bận bán hàng, cần người xem số liệu mỗi ngày và dừng những mẫu không ra khách.`,
    prepare: `Chọn món bán trước: Chọn vài sản phẩm còn đủ hàng, kèm giá bán và phần lãi, để hai bên tính mức chi hợp lý.
Gom ảnh và video thật: Gửi ảnh sản phẩm, cửa hàng, khách đang dùng nếu họ đồng ý, chưa đẹp cũng không sao.
Kiểm tra quyền quản trị: Xem ai có toàn quyền với Fanpage và tài khoản quảng cáo, vì cần người đó cấp quyền cho chúng tôi.
Phân người trả lời tin: Chọn người trực tin nhắn khi chạy quảng cáo, soạn sẵn câu trả lời về giá, giao hàng và đổi trả.`,
    questions: `Quảng cáo bị từ chối thì xử lý thế nào? Trước hết xem lý do Meta đưa ra, sửa phần bị vướng rồi gửi duyệt lại. Nếu mẫu không vi phạm, có thể yêu cầu Meta xem xét lần nữa.
Chưa có website thì chạy được không? Được. Quảng cáo có thể dẫn khách vào tin nhắn hoặc vào biểu mẫu để lại số điện thoại. Bạn cần website khi muốn khách đặt hàng ngay trên đó.
Sao không sửa quảng cáo ngay khi thấy đắt? Quảng cáo mới cần thời gian để hệ thống tìm đúng người xem, nên số liệu lúc đầu hay lên xuống. Sửa lớn quá sớm có thể khiến giai đoạn này bắt đầu lại.
Tôi tự bấm quảng cáo trên bài viết thì khác gì? Cách đó nhanh nhưng ít lựa chọn hơn. Trong Trình quản lý quảng cáo, chúng tôi chọn được mục tiêu, chia nhóm khách và so các mẫu với nhau kỹ hơn.`,
  },
  'Quảng cáo TikTok': {
    problems: `Chưa biết quay gì: Bạn có sản phẩm nhưng không có ý tưởng video, hoặc quay vài lần rồi bỏ vì mất thời gian.
Người xem lướt qua nhanh: Video chỉ giữ người xem vài giây đầu, đa số lướt đi trước khi thấy sản phẩm.
Có lượt xem, chưa có đơn: Video được xem nhiều nhưng ít người bấm vào sản phẩm hoặc nhắn tin hỏi mua.
Không ai muốn lên hình: Chủ quán và nhân viên đều ngại máy quay, nên trang TikTok để trống đã lâu.
Video tốt muốn đẩy thêm: Một video đang có tương tác tốt và bạn muốn nhiều khách phù hợp xem được nó.
Quảng cáo không được duyệt: TikTok từ chối mẫu quảng cáo và bạn chưa biết phải sửa video hay sửa trang bán hàng.`,
    prepare: `Chọn sản phẩm dễ quay: Ưu tiên món nhìn vào là hiểu ngay, ví dụ món quay được cách dùng, cách làm hoặc cách mặc.
Sắp xếp buổi quay: Chọn giờ cửa hàng vắng, chỗ đủ sáng và để sẵn vài sản phẩm còn mới cho chúng tôi quay.
Lưu video bạn thích: Gửi vài đường dẫn video có cách nói, cách quay hợp ý bạn để chúng tôi hiểu bạn muốn kiểu nào.
Kiểm tra trang bán hàng: Bấm thử đường dẫn khách sẽ vào, xem có mở được, đúng sản phẩm và đúng giá như trong video.`,
    questions: `Dùng nhạc đang thịnh hành cho quảng cáo được không? Không phải bài nào cũng được. Với nội dung bán hàng, TikTok khuyên chỉ dùng nhạc trong Thư viện nhạc thương mại của họ. Nhạc ngoài thư viện này chưa được cấp phép cho mục đích thương mại.
Video đã đăng rồi có chạy quảng cáo được không? Được, TikTok có định dạng Spark Ads dùng ngay bài đã đăng. Nếu video là của người khác, họ phải cho phép trước.
Tôi không muốn lên hình thì sao? Vẫn làm được. Có thể quay tay người làm, quay cận sản phẩm rồi lồng tiếng hoặc chèn chữ.
Trang ít người theo dõi có chạy được không? Được, vì quảng cáo hiện cho cả người chưa theo dõi bạn. Bạn không cần mua người theo dõi, và chúng tôi cũng không bán.`,
  },
  'Mở khóa Instagram': {
    problems: `Tài khoản bị vô hiệu hóa: Khi đăng nhập, Instagram báo tài khoản không tuân thủ quy định và bạn không vào được trang.
Bị hack và đổi email: Người lạ đã đổi email, mật khẩu hoặc tên người dùng, có khi còn nhắn tin lừa bạn bè của bạn.
Mất email hoặc số điện thoại: Bạn nhớ tên tài khoản nhưng mã đăng nhập gửi về nơi bạn không còn mở được.
Mất mã xác thực hai lớp: Bạn đổi hoặc mất điện thoại, ứng dụng tạo mã không còn và cũng không lưu mã dự phòng.
Video selfie không được chấp nhận: Bạn đã quay video xác minh theo yêu cầu nhưng Instagram trả lời là chưa xác nhận được.`,
    prepare: `Tìm thư báo đổi email: Tìm cả trong mục thư rác thư từ security@mail.instagram.com, vì trong đó có thể có đường dẫn hoàn tác.
Thử trang khôi phục chính thức: Tự gõ instagram.com/hacked trên điện thoại bạn hay dùng, làm theo hướng dẫn và chụp lại chỗ bị kẹt.
Nhớ lại lúc đăng ký: Ghi email, số điện thoại đã dùng khi lập tài khoản và loại điện thoại lúc đó, vì Instagram có thể hỏi.
Tìm ảnh của bạn trên trang: Nếu trang còn xem được, nhờ bạn bè kiểm tra có ảnh rõ mặt bạn không, vì cách xác minh sẽ khác nhau.`,
    questions: `Instagram bắt quay video selfie để làm gì? Để xác nhận bạn là người thật và đúng là chủ tài khoản. Theo trang trợ giúp của Instagram, video này không hiện trên Instagram và được xóa trong vòng 30 ngày.
Trang bán hàng không có ảnh mặt tôi thì xác minh cách nào? Instagram có thể hỏi email hoặc số điện thoại lúc đăng ký và loại thiết bị bạn đã dùng. Bạn nhớ càng đúng thì càng dễ xác minh.
Các bạn quay video hoặc xác minh thay tôi được không? Không. Chính chủ phải tự quay và tự gửi. Chúng tôi chỉ hướng dẫn cách quay cho rõ và xem lại các bước với bạn.
Video selfie bị từ chối thì có gửi lại được không? Theo Instagram, một số trường hợp được gửi lại video mới trong ứng dụng. Nên quay ở chỗ đủ sáng, thấy rõ cả khuôn mặt và quay đầu đúng theo hướng dẫn.`,
  },
  'Quảng cáo Instagram': {
    problems: `Trang nhìn rời rạc: Ảnh mỗi bài một kiểu, phần giới thiệu thiếu địa chỉ hoặc cách đặt hàng, khách vào xem rồi thoát.
Có người thích, ít người hỏi: Bài đăng đều đặn có tương tác nhưng ít ai nhắn tin hay bấm vào website.
Chưa quen làm Reels: Bạn chỉ có ảnh tĩnh, chưa biết quay và dựng video ngắn cho sản phẩm của mình.
Không quảng bá được bài viết: Instagram báo lỗi khi bấm quảng bá, có thể do loại tài khoản hoặc nhạc trong video.
Muốn khách quay lại: Nhiều người đã xem trang hoặc từng nhắn tin mà chưa mua, bạn muốn nhắc họ thêm lần nữa.`,
    prepare: `Đổi sang tài khoản chuyên nghiệp: Bạn đổi trong phần cài đặt của Instagram, vì phải là tài khoản chuyên nghiệp mới quảng bá được bài viết.
Gom ảnh gốc: Gửi ảnh chưa qua chỉnh màu, chưa chèn chữ, kèm tên và giá của từng sản phẩm trong ảnh.
Xem lại phần giới thiệu: Kiểm tra địa chỉ, giờ mở cửa, số điện thoại và đường dẫn trên trang còn đúng hay không.
Chọn trang tham khảo: Gửi vài trang Instagram bạn thích và nói rõ thích điểm nào, như màu ảnh hay cách viết.`,
    questions: `Reels dùng nhạc nổi tiếng có quảng bá được không? Thường là không, vì Instagram không cho dùng nhạc có bản quyền trong Reels được quảng bá. Nên dùng âm thanh gốc hoặc nhạc miễn phí bản quyền, chẳng hạn trong kho âm thanh của Meta.
Nên chạy riêng Instagram hay chung với Facebook? Tùy khách của bạn hay ở đâu. Hai nơi dùng chung Trình quản lý quảng cáo của Meta, nên có thể chạy thử cả hai rồi so kết quả.
Trang mới có ít bài thì chạy được chưa? Chạy được, nhưng khách hay vào xem trang trước khi nhắn. Nên có sẵn vài bài cho thấy rõ sản phẩm, giá và cách đặt hàng.
Chạy quảng cáo có tăng người theo dõi không? Có thể có thêm, nhưng con số nên nhìn là tin nhắn và đơn hàng. Chúng tôi không mua bán người theo dõi.`,
  },
  'Gian hàng Shopee': {
    problems: `Mới mở gian hàng: Bạn đã có hàng nhưng chưa biết chia danh mục, đặt tên và trình bày sản phẩm ra sao.
Ít người thấy sản phẩm: Bạn gõ tìm món mình bán mà không thấy shop, chỉ thấy sản phẩm của nơi khác.
Có người xem, ít người mua: Khách mở trang sản phẩm rồi thoát, có thể do ảnh chưa rõ hoặc mô tả thiếu thông tin.
Sản phẩm bị khóa: Shopee tạm khóa hoặc xóa sản phẩm vì thông tin đăng bán chưa đúng quy định của sàn.
Gian hàng lộn xộn: Đăng nhiều món qua nhiều năm, tên mỗi kiểu một khác, phân loại sai và nhiều món đã hết hàng.`,
    prepare: `Lập danh sách sản phẩm: Ghi tên, giá, màu, kích thước, cân nặng và số lượng còn của từng món vào một bảng.
Chụp ảnh thật: Mỗi món chụp vài góc ở chỗ đủ sáng, thêm một ảnh cận chất liệu hoặc nhãn trên sản phẩm.
Giữ hóa đơn nhập hàng: Gom hóa đơn và giấy tờ nguồn gốc, nhất là hàng có thương hiệu, vì Shopee có thể yêu cầu chứng minh.
Kiểm tra định danh và thuế: Xem thông tin định danh, mã số thuế và tài khoản ngân hàng trên Shopee đã khớp nhau chưa.`,
    questions: `Các bạn có làm đơn ảo hay đánh giá ảo không? Không. Shopee cấm việc này và có thể gỡ lượt bán, gỡ đánh giá, xóa sản phẩm hoặc tính điểm phạt cho shop.
Đưa thật nhiều từ khóa vào tên sản phẩm có tốt hơn không? Không. Shopee không cho đặt tên có từ khóa hoặc nhãn hiệu không liên quan. Tên nên ghi loại sản phẩm, thương hiệu nếu có và vài đặc điểm khách hay tìm.
Sản phẩm bị khóa có sửa lại được không? Nếu bị tạm khóa vì thông tin sai, thường sửa lại được. Nếu đã bị xóa thì theo hướng dẫn của Shopee, bạn không sửa hay khôi phục sản phẩm đó được nữa.
Tôi dùng ảnh của shop khác hoặc của hãng được không? Đừng lấy ảnh khi chưa được phép, vì bạn có thể bị báo cáo bản quyền. Shopee cũng yêu cầu mỗi sản phẩm có ít nhất một ảnh thật do chính người bán chụp.`,
  },
  'Hỗ trợ tick xanh': {
    problems: `Muốn có tick Facebook, Instagram: Bạn chưa rõ Meta có những loại xác minh nào, loại nào dùng được cho tài khoản của mình và cần những gì.
Hồ sơ bị từ chối: Bạn đã nộp nhưng không đạt, thông báo lại ngắn nên chưa biết phải sửa chỗ nào.
Tên không khớp giấy tờ: Trang cá nhân đang dùng nghệ danh hoặc tên viết tắt, còn giấy tờ tùy thân ghi tên khác.
Xác minh cho cửa hàng: Trang mang tên cửa hàng hoặc công ty, nên cần giấy tờ kinh doanh để chứng minh ai là chủ.
Xin tick trên TikTok: Bạn chưa biết nộp đơn ở đâu và tài khoản của mình còn thiếu điều kiện nào.
Khách nhầm với trang nhái: Có trang lấy tên và ảnh của bạn, khách phải hỏi đâu là trang thật trước khi đặt hàng.`,
    prepare: `Tìm giấy tờ còn hạn: Chọn giấy tờ tùy thân có ảnh, họ tên và ngày sinh rõ nét, nếu là cửa hàng thì thêm giấy đăng ký kinh doanh.
Bật xác thực hai lớp: Làm việc này trên chính tài khoản muốn xin tick, rồi cất mã dự phòng ở nơi chỉ bạn biết.
Điền đủ trang cá nhân: Để tài khoản công khai, có ảnh đại diện, phần giới thiệu và bài đăng của chính bạn.
Gom bài báo về bạn: Lưu đường dẫn bài báo viết về bạn hoặc thương hiệu, bỏ bài trả tiền và thông cáo báo chí, để nộp đơn TikTok.`,
    questions: `Tick xanh trên Facebook và Instagram có mất phí không? Tùy loại. Tick trong gói thuê bao thì trả phí thẳng cho Meta, còn Facebook Verified là huy hiệu miễn phí cho trang cá nhân, đang mở dần theo từng nơi và không dùng cho Fanpage. Bạn xem trong ứng dụng để biết tài khoản của mình có loại nào.
TikTok có xét số người theo dõi không? Không. TikTok nói rõ họ không xét số người theo dõi hay lượt thích, và việc xác minh là miễn phí.
Có tick rồi thì đổi tên được không? Với gói thuê bao của Meta, đổi tên hoặc ảnh đại diện có thể phải chờ duyệt hoặc xác minh lại. Bạn nên chốt tên muốn dùng lâu dài trước khi nộp.
Có người nhắn bán tick xanh thì sao? Đừng chuyển tiền và đừng gửi mật khẩu hay mã OTP. Việc xác minh chỉ làm trong ứng dụng hoặc trang chính thức của nền tảng.`,
  },
  'Xử lý khủng hoảng': {
    problems: `Bài đăng sai sự thật: Một bài viết nói sai về cửa hàng của bạn đang được nhiều người chia sẻ và bình luận.
Đánh giá xấu dồn dập: Trang của bạn nhận nhiều đánh giá thấp trong thời gian ngắn, phần lớn từ người chưa từng mua hàng.
Video bị cắt ghép: Đoạn video quay tại cửa hàng bị cắt mất đoạn đầu và đoạn cuối, khiến người xem hiểu sai chuyện đã xảy ra.
Lỗi có thật, lan nhanh: Cửa hàng có sai sót với khách, câu chuyện lên mạng và bạn chưa biết nên trả lời ra sao.
Nhân viên trả lời nóng nảy: Một câu cãi lại khách bị chụp màn hình và được chia sẻ nhiều hơn cả góp ý ban đầu.
Bị nhầm với nơi khác: Một cửa hàng trùng tên gặp chuyện và người ta kéo sang trang của bạn để phàn nàn.`,
    prepare: `Lưu lại mọi thứ: Chụp bài đăng, bình luận, ngày giờ và đường dẫn trước khi nội dung bị sửa hoặc bị xóa.
Ghi lại diễn biến: Viết theo thứ tự chuyện gì đã xảy ra, ai có mặt, kể cả phần cửa hàng làm chưa đúng.
Giao một người trả lời: Nhắc nhân viên tạm thời không tự tranh luận, mọi câu trả lời công khai đi qua một người.
Tìm bằng chứng gốc: Gom hóa đơn, tin nhắn với khách và video camera, nhớ sao lưu sớm vì máy có thể tự ghi đè.`,
    questions: `Có gỡ được đánh giá xấu không? Chỉ khi đánh giá đó vi phạm quy định của nền tảng. Google nói rõ không nên báo cáo một đánh giá chỉ vì bạn không đồng ý với nó. Góp ý thật thì nên trả lời và sửa.
Có nên xóa bình luận chê không? Không nên xóa góp ý thật, vì người ta dễ chụp lại và câu chuyện lan thêm. Bình luận chửi bới, lừa đảo hoặc lộ thông tin riêng thì có thể ẩn.
Nên lên tiếng ngay hay chờ? Nên có một câu ngắn báo rằng bạn đã biết chuyện và đang kiểm tra. Phần giải thích chỉ đăng khi đã chắc sự việc.
Khi nào cần luật sư? Khi nội dung vu khống gây thiệt hại rõ, có đe dọa hoặc đòi tiền. Chúng tôi giúp gom tài liệu và gửi yêu cầu gỡ tới nền tảng, không thay cho tư vấn pháp lý.`,
  },
  'Xử lý tài khoản giả mạo': {
    problems: `Lấy tên và ảnh của bạn: Có người lập tài khoản giống hệt bạn rồi kết bạn, nhắn tin với người quen của bạn.
Giả trang cửa hàng: Trang nhái dùng logo và ảnh sản phẩm của bạn để nhận đơn, thu tiền cọc rồi biến mất.
Mượn danh để vay tiền: Người quen báo có tài khoản mang tên bạn đang hỏi vay hoặc gửi đường dẫn lạ.
Lấy lại ảnh và video: Trang khác tải nội dung bạn tự làm về rồi đăng lại như của họ để bán hàng.
Dùng nhãn hiệu của bạn: Có nơi bán hàng dưới tên hoặc logo bạn đã đăng ký mà không hề xin phép.
Đã báo cáo mà chưa gỡ: Bạn bấm báo cáo nhiều lần nhưng nền tảng trả lời là không thấy vi phạm.`,
    prepare: `Lưu đường dẫn, ảnh chụp: Chép đúng đường dẫn tài khoản giả, chụp trang chính, bài đăng và tin nhắn trước khi chúng bị xóa.
Tìm file gốc: Giữ ảnh, video gốc còn ngày tạo, hoặc giấy đăng ký nhãn hiệu nếu bạn báo cáo về bản quyền, nhãn hiệu.
Báo người quen và khách: Đăng một thông báo ngắn trên trang thật, ghi rõ đường dẫn đúng và nhắc mọi người đừng chuyển tiền.
Sẵn giấy tờ tùy thân: Nền tảng có thể yêu cầu người bị mạo danh xác nhận danh tính, nên hãy để giấy tờ ở nơi dễ lấy.`,
    questions: `Ai được đứng tên báo cáo? Với Facebook và Instagram, báo cáo mạo danh cần đến từ người bị mạo danh hoặc người đại diện hợp pháp. Báo cáo bản quyền cũng vậy, phải là chủ sở hữu hoặc người được ủy quyền.
Người bị báo cáo có biết tôi là ai không? Với báo cáo bản quyền hoặc nhãn hiệu, Meta thường gửi tên, email và nội dung báo cáo của bạn cho người đăng. Bạn nên dùng email công việc thay vì email riêng.
Nhờ nhiều người cùng bấm báo cáo có nhanh hơn không? Chúng tôi không làm cách này. Một báo cáo đúng loại, đúng người và có bằng chứng sẽ dễ xét hơn nhiều báo cáo chung chung.
Tôi đã bị lừa tiền thì làm gì trước? Gọi ngay cho ngân hàng và trình báo công an nơi bạn ở, mang theo ảnh chụp và biên lai chuyển tiền. Báo cáo với nền tảng chỉ để gỡ tài khoản giả, không giúp bạn lấy lại tiền.`,
  },
  'Mở lại giỏ hàng TikTok': {
    problems: `Mất nút gắn sản phẩm: Bạn đăng video hoặc mở live như mọi khi nhưng không còn gắn được sản phẩm vào nữa.
Video bị báo vi phạm: Video có gắn sản phẩm bị gỡ vì nội dung bị cho là gây hiểu lầm hoặc không phải bạn tự làm.
Sản phẩm bị gỡ: Món hàng đang bán bị gỡ khỏi shop vì sai danh mục, thiếu giấy tờ hoặc bị nghi là hàng giả.
Hoa hồng bị tạm giữ: TikTok Shop giữ tiền hoa hồng trong lúc xem xét vi phạm và bạn chưa biết phải trả lời thế nào.
Shop bị giới hạn: Điểm tình trạng tài khoản bị trừ sau nhiều lần vi phạm và một số tính năng bán hàng bị khóa.
Kháng nghị bị từ chối: Bạn đã gửi một lần nhưng không được chấp nhận và chưa rõ còn được gửi tiếp hay không.`,
    prepare: `Chụp thông báo vi phạm: Mở mục Hồ sơ vi phạm, chụp đủ lý do, ngày bị xử lý và hạn kháng nghị của từng lỗi.
Giữ lại video gốc: Tìm file quay gốc và vài ảnh lúc quay, vì chúng giúp chứng minh nội dung do bạn làm.
Gom giấy tờ hàng hóa: Tìm hóa đơn nhập hàng, giấy ủy quyền của nhãn hàng và chứng nhận sản phẩm, chỉ dùng giấy tờ thật.
Tạm dừng nội dung tương tự: Đừng đăng lại video hoặc sản phẩm vừa bị báo lỗi khi chưa hiểu rõ lý do vi phạm.`,
    questions: `Còn bao lâu để kháng nghị? Hướng dẫn hiện tại của TikTok Shop Việt Nam ghi 30 ngày cho lần kháng nghị đầu. Hãy làm theo hạn ghi trong thông báo của bạn, vì quy định có thể thay đổi và gửi trễ thì không được xét.
Kháng nghị được mấy lần? Theo hướng dẫn hiện tại, người bán có tối đa hai lần cho một vi phạm, còn nhà sáng tạo chỉ có một. Vì vậy nên gom đủ bằng chứng rồi mới gửi.
Lập tài khoản khác để bán tiếp có được không? Không nên. TikTok Shop có thể xử lý cả các tài khoản liên quan, và chúng tôi không hỗ trợ cách lách này.
Nếu tôi vi phạm thật thì sao? Chúng tôi sẽ nói thẳng là kháng nghị khó được chấp nhận. Khi đó nên sửa nội dung hoặc sản phẩm rồi chờ hết thời gian phạt, nếu mức phạt đó có thời hạn.`,
  },
  'SEO và Google Ads': {
    problems: `Tìm tên không thấy web: Khách gõ tên cửa hàng của bạn trên Google nhưng chỉ thấy trang khác hoặc trang mạng xã hội.
Có web nhưng ít khách: Website đã làm xong từ lâu mà gần như không ai gọi, nhắn tin hay để lại thông tin.
Quảng cáo tốn, khách ít: Tiền Google Ads hết mỗi ngày nhưng nhiều lượt bấm đến từ người tìm thứ bạn không bán.
Không biết khách từ đâu: Có cuộc gọi và đơn hàng nhưng chưa đo được là do quảng cáo, tìm kiếm hay người quen giới thiệu.
Lượt truy cập giảm: Website từng có khách đều từ Google, gần đây giảm hẳn và bạn chưa rõ lý do.
Cần khách ngay: Bạn mới mở dịch vụ, muốn có người gọi sớm trong lúc chờ website lên dần trên Google.`,
    prepare: `Kiểm tra quyền xem số liệu: Xem bạn có đang giữ quyền chủ sở hữu Google Search Console, Google Analytics và tài khoản quảng cáo hay không.
Ghi câu khách hay hỏi: Viết lại đúng lời khách dùng khi gọi hoặc nhắn tin, đó là gợi ý tốt để chọn từ khóa.
Chọn thứ muốn bán trước: Liệt kê vài sản phẩm hoặc dịch vụ bạn cần bán nhất, kèm khu vực bạn phục vụ được.
Thử web trên điện thoại: Mở trang bằng mạng di động, bấm thử nút gọi và gửi thử biểu mẫu xem có nhận được không.`,
    questions: `SEO bao lâu thì thấy thay đổi? Theo Google, có thay đổi thấy sau vài giờ, có thay đổi mất vài tháng. Thường nên chờ ít nhất vài tuần rồi mới đánh giá.
Có cam kết lên vị trí số một không? Không. Chính Google nói không ai có thể bảo đảm vị trí số một, nên hãy cẩn thận với lời hứa như vậy.
Chạy Google Ads có giúp web lên hạng tự nhiên không? Không. Google nói quảng cáo không ảnh hưởng đến kết quả tìm kiếm tự nhiên, vì vậy đây là hai việc cần theo dõi riêng.
Nên làm SEO hay quảng cáo trước? Nếu cần khách sớm thì bắt đầu bằng quảng cáo cho vài từ khóa sát nhu cầu. SEO nên làm song song khi website đã có nội dung rõ ràng.`,
  },
  'Tư vấn chiến lược': {
    problems: `Chưa biết bắt đầu từ đâu: Bạn có sản phẩm và một khoản tiền nhưng chưa biết nên làm kênh nào trước.
Làm nhiều kênh cùng lúc: Trang nào cũng đăng một ít, không kênh nào đủ đều để biết có ra khách hay không.
Doanh thu đứng yên: Quảng cáo vẫn chạy, bài vẫn đăng nhưng mấy tháng nay lượng khách gần như không đổi.
Sắp ra sản phẩm mới: Bạn cần biết nên chuẩn bị nội dung gì, chạy lúc nào và để dành bao nhiêu tiền.
Phụ thuộc một kênh: Phần lớn đơn đến từ một trang duy nhất, nếu trang đó bị khóa thì gần như mất hết khách.
Khó giao việc cho nhân viên: Có người làm nội dung nhưng chưa có kế hoạch chung nên mỗi tuần lại làm một kiểu.`,
    prepare: `Xem lại số bán hàng: Ghi doanh thu và số đơn vài tháng gần đây, kèm sản phẩm bán chạy và sản phẩm có lãi tốt.
Ghi khoản đã chi: Liệt kê tiền quảng cáo, làm nội dung và khuyến mãi theo từng kênh, chỗ nào không nhớ rõ thì ghi con số ước chừng.
Kể tên vài đối thủ: Chọn những nơi khách hay so sánh với bạn, ghi thêm lý do khách chọn họ nếu bạn biết.
Tính người và thời gian: Cho biết ai sẽ quay, viết, trả lời khách và mỗi tuần dành được bao nhiêu giờ cho việc này.`,
    questions: `Cửa hàng nhỏ có cần kế hoạch không? Có, nhưng nên ngắn. Một hai kênh, vài việc mỗi tuần và một con số để theo dõi là đủ để bắt đầu.
Kế hoạch có hứa doanh thu không? Không. Kế hoạch ghi mục tiêu, việc cần làm và cách đo, còn doanh thu phụ thuộc cả vào sản phẩm, giá và cách bán của bạn.
Đang chạy quảng cáo thì có phải dừng không? Thường là không. Chúng tôi xem số liệu đang có trước, rồi mới đề xuất giữ, giảm hay dừng phần nào.
Làm được một thời gian mà không hợp thì sao? Kế hoạch chia theo tháng để dễ sửa. Sau mỗi giai đoạn nên xem lại số liệu, bỏ việc không ra khách và chỉnh phần còn lại.`,
  },
};

export const serviceTextsEnglish = {
  'Mở khóa tài khoản': {
    problems: `Suspended or disabled: The platform says the account broke its rules and you can no longer use it as before.
Stuck at a checkpoint: Facebook asks you to confirm your identity, but the code never arrives or your ID photo is not accepted.
Taken over by someone else: The password, email or phone number has been changed, and there are posts you did not write.
Lost admin access to a Page: Your personal account still works, but the Page is gone from the list of Pages you manage.
Banned on TikTok: The app says the account is banned or restricted, so you cannot post videos or reply to customers.
No login code: You gave up the old SIM or no longer use the registered email, so you cannot reset the password.`,
    prepare: `Screenshot the notice: Capture the whole screen, with the wording and the date readable, before you tap anything else.
Find a device you used before: Keep a phone or computer that has logged in to this account and do the recovery steps there.
Check your email and SIM: See whether the registered email and number still work, and change the email password if it may have leaked.
Write down what happened: Note the date it was locked, what happened before that, and any appeals you sent with their replies.`,
    questions: `Is there a deadline to appeal? Yes, and it differs by platform. For suspended Facebook accounts, Facebook’s help page gives 180 days and notes that this varies by region. Appeal early, because an account left past the deadline is permanently disabled.
My appeal was rejected, so is there anything left to do? It depends on the notice you received. Some cases still have another review step, and in others the platform has closed the case. Send us a screenshot of the reply and we will tell you plainly if there is no way forward.
Can you help with an account I bought from someone? No. We only help the rightful owner, and the identity check needs that person too.
Someone promises to unlock it right away if I send an OTP, should I trust them? No. Never send a password or login code to anyone, including people who say they work for the platform. With that code they may be able to take the account.`,
  },
  'Quảng cáo Facebook': {
    problems: `Plenty of views, few messages: People watch and like the ad, but the inbox stays quiet while money goes out every day.
Customers ask the price, then vanish: Messages come in but few people buy, and you cannot tell whether the ad or the replies are at fault.
Ads get rejected: Your ad was not approved and you do not understand which part goes against Meta’s policies.
Costs keep creeping up: An ad that used to bring steady customers now costs more per message, and you do not know why.
Running ads for the first time: You have a Page but no ad account yet, and need someone to set up the first campaign.
No time to watch the numbers: You are busy selling and need someone to check results daily and stop ads that bring no customers.`,
    prepare: `Pick what to sell first: Choose a few products you have in stock, with prices and margins, so we can work out a sensible spend.
Gather real photos and videos: Send pictures of the products, the shop, and customers using them if they agree. They need not be polished.
Check who has admin rights: Find out who has full control of the Page and ad account, because that person has to grant us access.
Decide who answers messages: Choose someone to reply while ads are running, with answers ready on price, delivery and returns.`,
    questions: `What happens if an ad is rejected? First we read the reason Meta gives, fix that part and submit it again. If the ad does not break the rules, we can ask Meta for another review.
Can I run ads without a website? Yes. Ads can lead people to your messages or to a form where they leave a phone number. You need a website if you want orders placed there.
Why not change an ad as soon as it looks expensive? A new ad needs time for the system to find the right viewers, so early numbers go up and down. A big change too soon can start that stage again.
How is this different from boosting a post myself? Boosting is quick but gives you fewer choices. Ads Manager lets us pick the goal, split audiences and compare ads more carefully.`,
  },
  'Quảng cáo TikTok': {
    problems: `No idea what to film: You have a product but no video ideas, or you tried a few times and stopped because it took too long.
Viewers swipe away: The video holds people for a few seconds, and most of them leave before they see the product.
Views but no orders: Plenty of people watch the video, but few of them tap the product or message you to buy.
Nobody wants to be on camera: The owner and staff are all camera shy, so the TikTok page has sat empty for a long time.
A good video worth pushing: One of your videos is getting a good response and you want more of the right customers to see it.
Ads not approved: TikTok turned the ad down and you do not know whether to fix the video or the sales page.`,
    prepare: `Choose products that film well: Start with items people understand at a glance, where we can film how to use, make or wear them.
Set up the filming day: Pick a quiet hour at the shop and a bright spot, and keep a few new products ready for us to film.
Save videos you like: Send a few links to videos whose way of talking or filming suits you, so we know the style you want.
Test your sales page: Open the link customers will land on and check that it loads and matches the product and price in the video.`,
    questions: `Can I use a trending song in an ad? Not every song. For business content, TikTok recommends using only music from its Commercial Music Library. Its licences for other music do not cover commercial use.
Can you advertise a video I already posted? Yes, TikTok has a format called Spark Ads that uses the existing post. If the video belongs to someone else, they have to allow it first.
What if I don’t want to be on camera? That works too. We can film hands at work or close-ups of the product, then add a voice-over or text.
Can I run ads with few followers? Yes, because ads also reach people who don’t follow you. You don’t need to buy followers, and we don’t sell them.`,
  },
  'Mở khóa Instagram': {
    problems: `Account disabled: When you log in, Instagram says the account did not follow its rules and you cannot reach your profile.
Hacked and the email changed: A stranger changed the email, password or username, and may be messaging your friends to scam them.
Lost email or phone number: You remember the username, but login codes go to an address or number you can no longer open.
Lost two-factor codes: You changed or lost your phone, the authenticator app is gone and you never saved the backup codes.
Video selfie not accepted: You recorded the video Instagram asked for, but the reply says it could not confirm who you are.`,
    prepare: `Look for the email change notice: Search inbox and spam for mail from security@mail.instagram.com, which may include a link to undo the change.
Try the official recovery page: Type instagram.com/hacked yourself on the phone you normally use, follow the steps and screenshot where you get stuck.
Recall how you signed up: Note the email, phone number and type of phone you used at the time, because Instagram may ask.
Check for photos of you: If the profile is still visible, ask a friend whether it shows your face clearly, because the identity check differs.`,
    questions: `Why does Instagram ask for a video selfie? To confirm that you are a real person and that the account is yours. Instagram’s help page says the video is not shown on Instagram and is deleted within 30 days.
How do I verify a shop profile that has no photos of me? Instagram may ask for the email or phone number you signed up with and the type of device you used. The more accurately you remember, the easier it is.
Can you record the video or verify for me? No. The owner has to record and send it personally. We explain how to film it clearly and go through the steps with you.
Can I try again if the video selfie is rejected? Instagram says that in some cases you can submit a new video in the app. Film somewhere bright, keep your whole face visible and turn your head as instructed.`,
  },
  'Quảng cáo Instagram': {
    problems: `A profile that looks scattered: Every post has a different look and the bio lacks an address or how to order, so visitors leave.
Likes but few questions: You post regularly and get some response, but hardly anyone messages you or visits the website.
New to Reels: You only have still photos and are not sure how to film and edit short videos of your products.
Posts can’t be boosted: Instagram shows an error when you try to boost, possibly because of the account type or the music used.
Bringing people back: Many people viewed your profile or messaged without buying, and you want to remind them once more.`,
    prepare: `Switch to a professional account: You can change this in Instagram’s settings, and only professional accounts are able to boost posts.
Collect the original photos: Send files without filters or added text, along with the name and price of each product shown.
Review your bio: Check that the address, opening hours, phone number and link on your profile are still correct.
Pick a few reference profiles: Send Instagram profiles you like and tell us what you like about them, such as the colours or the writing.`,
    questions: `Can I boost a Reel that uses a famous song? Usually not, because Instagram does not allow licensed music in boosted Reels. Use original audio or royalty-free music, such as the tracks in Meta’s Sound Collection.
Should Instagram run on its own or together with Facebook? It depends on where your customers spend time. Both are managed in Meta’s Ads Manager, so we can test the two and compare.
Can I advertise if my profile is new and has few posts? You can, but people often look at the profile before they message. It helps to have a few posts that show the product, the price and how to order.
Will ads bring me more followers? They may, but messages and orders are the numbers to watch. We don’t buy or sell followers.`,
  },
  'Gian hàng Shopee': {
    problems: `Just opened a store: You have stock but are not sure how to group products, name them or lay out the pages.
Products are hard to find: You search for what you sell and only see other stores, with no sign of your own.
Visitors but few buyers: People open the product page and leave, perhaps because photos are unclear or the description lacks details.
Products locked: Shopee has suspended or removed a product because its listing does not follow the marketplace rules.
A messy store: Years of listings with inconsistent names, wrong categories and many items that are no longer in stock.`,
    prepare: `List your products: Put the name, price, colour, size, weight and remaining stock of each item into one spreadsheet.
Take real photos: Shoot each item from a few angles in good light, plus a close-up of the material or the label.
Keep purchase invoices: Gather invoices and proof of origin, especially for branded goods, because Shopee may ask you to show them.
Check identity and tax details: Make sure the identity information, tax code and bank account on Shopee match one another.`,
    questions: `Do you create fake orders or fake reviews? No. Shopee bans this and can remove the sales and reviews, delete products or give the store penalty points.
Is it better to put as many keywords as possible in the product name? No. Shopee does not allow unrelated keywords or brand names there. A good name gives the product type, the brand if there is one, and a few details customers search for.
Can a locked product be fixed? If it was suspended because of wrong information, you can usually correct it. If it was deleted, Shopee’s guidance says you can no longer edit or restore it.
Can I use photos from another store or from the brand? Not without permission, because you could face a copyright report. Shopee also requires at least one real photo of each product taken by the seller.`,
  },
  'Hỗ trợ tick xanh': {
    problems: `Want a Facebook or Instagram badge: You are not sure which kinds of verification Meta offers, which one your account can use, or what it asks for.
Application was rejected: You applied and did not pass, and the short notice did not tell you what needs fixing.
Name does not match your ID: Your profile uses a stage name or a short name, while your ID shows a different one.
Verifying a business: The page carries a shop or company name, so business papers are needed to show who owns it.
Applying on TikTok: You do not know where to apply, or which of the conditions your account still falls short of.
Customers confuse you with copycats: Another page uses your name and photos, and customers have to ask which one is real before ordering.`,
    prepare: `Find valid documents: Pick an ID that clearly shows your photo, name and date of birth, plus your business registration if you run a shop.
Turn on two-factor authentication: Do this on the account you want verified, then keep the backup codes somewhere only you know.
Complete your profile: Make the account public, with a profile photo, a short bio and posts of your own.
Collect news coverage: Save links to articles about you or your brand, leaving out paid pieces and press releases, for a TikTok application.`,
    questions: `Does the badge cost money on Facebook and Instagram? It depends on the type. The subscription badge is paid directly to Meta, while Facebook Verified is a free badge for personal profiles that is opening region by region and does not cover Pages. Check in the app to see what your account is offered.
Does TikTok look at follower numbers? No. TikTok says it does not consider followers or likes, and verification is free.
Can I change my name after getting the badge? With a Meta subscription, changing your name or profile photo may need approval or a new verification. Settle on a name you want to keep before you apply.
What if someone messages me offering to sell a badge? Do not send money, your password or an OTP code. Verification only happens in the platform’s own app or official website.`,
  },
  'Xử lý khủng hoảng': {
    problems: `A false post is spreading: A post that gets the facts about your business wrong is being shared and commented on widely.
A wave of bad reviews: Your page receives many low ratings in a short time, mostly from people who never bought anything.
A misleading video clip: Footage from your shop has been cut at both ends, so viewers get the wrong idea of what happened.
A real mistake, spreading fast: Your shop got something wrong with a customer, the story is online and you are unsure how to reply.
A heated reply from staff: One angry answer to a customer was screenshotted and is being shared more than the original complaint.
Mistaken for someone else: A business with the same name is in trouble, and people have come to your page to complain.`,
    prepare: `Save everything: Screenshot the posts, comments, dates and links before any of the content is edited or taken down.
Write down what happened: Set out the events in order and who was there, including anything your shop did not do well.
Choose one person to reply: Ask staff not to argue online for now, and send every public answer through a single person.
Find the original evidence: Collect receipts, customer messages and camera footage, and back it up early because recorders may overwrite old files.`,
    questions: `Can bad reviews be removed? Only when a review breaks the platform’s rules. Google says not to report a review just because you disagree with it. Honest criticism is better answered and acted on.
Should I delete critical comments? Not honest ones, since people may have screenshots and the story can spread further. Comments with abuse, scams or private information can be hidden.
Should I speak up now or wait? Post a short line saying you know about it and are checking. Save the full explanation until you are sure of the facts.
When do I need a lawyer? When defamatory content causes clear damage, or when there are threats or demands for money. We help gather material and send removal requests to the platform, which does not replace legal advice.`,
  },
  'Xử lý tài khoản giả mạo': {
    problems: `Your name and photos were copied: A lookalike account adds your friends and sends messages to people who know you.
A fake version of your shop: A copycat page uses your logo and product photos to take orders and deposits, then disappears.
Borrowing money in your name: Friends tell you an account with your name is asking for loans or sending strange links.
Your photos and videos reposted: Another page downloads content you made and posts it as its own to sell things.
Your trademark used without permission: Someone is selling under a name or logo you have registered, and never asked you first.
Reported, but still online: You have reported it several times and the platform keeps replying that it found no violation.`,
    prepare: `Save links and screenshots: Copy the exact address of the fake account and capture its profile, posts and messages before they are deleted.
Find the original files: Keep original photos and videos with their creation dates, or your trademark certificate if the report concerns a brand.
Warn friends and customers: Post a short notice on your real page with the correct link, and ask people not to send money.
Have your ID ready: The platform may ask the person being impersonated to confirm who they are, so keep it within reach.`,
    questions: `Who can file the report? On Facebook and Instagram, an impersonation report should come from the person being impersonated or their authorised representative. Copyright reports work the same way and must come from the owner or someone they authorise.
Will the other person know it was me? For copyright and trademark reports, Meta usually passes your name, email and report details to whoever posted the content. A work email is a better choice than a private one.
Is it faster if many people report at once? We do not work that way. One report of the right type, from the right person and with evidence, is easier to review than many vague ones.
I have already lost money, so what comes first? Call your bank straight away and report it to your local police, bringing screenshots and transfer receipts. A platform report only aims to take the account down and cannot get your money back.`,
  },
  'Mở lại giỏ hàng TikTok': {
    problems: `The product button is gone: You post videos or go live as usual, but you can no longer attach products to them.
A video was flagged: A video with a product link was removed because it was seen as misleading or not your own work.
A product was taken down: A listing was removed for a wrong category, missing papers or suspicion that the goods are counterfeit.
Commission is on hold: TikTok Shop is holding your commission while it reviews a violation, and you do not know how to respond.
The shop is restricted: Your account health rating fell after several violations, and some selling features are now locked.
The appeal was rejected: You sent one appeal, it was not accepted, and you are unsure whether you can send another.`,
    prepare: `Capture the violation notice: Open Violation Records and screenshot the reason, the enforcement date and the appeal deadline for each case.
Keep the original footage: Find the raw files and a few photos from the shoot, since they help show the content is yours.
Gather product papers: Look for purchase invoices, brand authorisation letters and product certificates, and only use documents that are real.
Pause similar content: Do not repost the video or product that was just flagged until you understand what the violation was.`,
    questions: `How long do I have to appeal? TikTok Shop’s current guidance for Vietnam gives 30 days for a first appeal. Go by the deadline in your own notice, because rules can change and late appeals are not reviewed.
How many times can I appeal? Under the current guidance, sellers get up to two appeals per violation and creators get one. That is why it pays to gather all your evidence before sending.
Can I open another account and keep selling? We advise against it. TikTok Shop can act on linked accounts too, and we do not help with workarounds like this.
What if I really did break the rule? We will tell you plainly that an appeal is unlikely to succeed. It is then better to fix the content or product and wait out the penalty, if it has an end date.`,
  },
  'SEO và Google Ads': {
    problems: `Your site does not show up: Customers type your shop name into Google and only find other sites or social pages.
A website with few customers: The site has been finished for a long time, yet hardly anyone calls, writes or leaves their details.
Ads cost money, few customers: The Google Ads budget runs out every day, but many clicks come from people looking for something else.
Unsure where customers come from: Calls and orders come in, but you cannot tell whether ads, search or word of mouth brought them.
Traffic has dropped: Google used to send you steady visitors, but lately the numbers fell and you do not know why.
You need customers soon: You have just opened and want calls early, while the website slowly gains ground in search results.`,
    prepare: `Check who holds the data: See whether you have owner access to Google Search Console, Google Analytics and your advertising account.
Write down customer questions: Note the exact words people use when they call or message, since they are good hints for keywords.
Pick what to sell first: List the few products or services you most need to sell, and the areas you can serve.
Test your site on a phone: Open it on mobile data, tap the call button and send a test form to see if it arrives.`,
    questions: `How soon does SEO show a change? Google says some changes take effect in a few hours and others take several months. It is usually worth waiting at least a few weeks before judging.
Do you promise the number one spot? No. Google itself says nobody can guarantee a number one ranking, so be careful with anyone who does.
Do Google Ads lift my organic ranking? No. Google says advertising has no effect on organic results, so the two need to be tracked separately.
Should I start with SEO or ads? If you need customers soon, start with ads on a few closely matched keywords. SEO can run alongside once the website has clear content.`,
  },
  'Tư vấn chiến lược': {
    problems: `Unsure where to start: You have a product and some money set aside, but do not know which channel to try first.
Too many channels at once: You post a little everywhere, and no channel gets enough attention to show whether it brings customers.
Sales are flat: Ads keep running and posts keep going out, but customer numbers have hardly moved for months.
A new product is coming: You need to know what content to prepare, when to launch and how much money to set aside.
Everything depends on one channel: Most orders come from a single page, and if it were locked you would lose nearly all your customers.
Hard to brief your staff: Someone makes your content, but without a shared plan the approach changes from one week to the next.`,
    prepare: `Look over your sales: Note revenue and order numbers for recent months, along with your best sellers and your most profitable products.
List what you have spent: Write down ad, content and promotion costs for each channel, using rough figures where you do not remember exactly.
Name a few competitors: Choose the ones customers compare you with, and add why people pick them if you know.
Count people and hours: Tell us who will film, write and answer customers, and how many hours a week they can give.`,
    questions: `Does a small shop need a plan? Yes, but a short one. One or two channels, a few tasks a week and one number to watch are enough to begin.
Does the plan promise revenue? No. It sets goals, tasks and ways to measure them, while revenue also depends on your product, your prices and how you sell.
Do I have to stop the ads I am running? Usually not. We look at the numbers you already have, then suggest what to keep, reduce or stop.
What if the plan is not working after a while? It is split by month so it can be changed. After each stage, look at the numbers, drop what brings no customers and adjust the rest.`,
  },
};
