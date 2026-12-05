/* Công nghệ 12 · Điện – điện tử · Chương 5 Giới thiệu chung về kĩ thuật điện tử (Bài 13–14). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn12-ddt', ch: 5, title: 'Giới thiệu chung về kĩ thuật điện tử',
  lead: 'Khái niệm, vai trò, triển vọng của kĩ thuật điện tử; năm nhóm ngành nghề và các dịch vụ xã hội có ứng dụng điện tử.',
  lessons: [
    {
      no: 13, title: 'Khái quát về kĩ thuật điện tử',
      aim: 'Học xong bài này em cần: nêu khái niệm và phân loại kĩ thuật điện tử; trình bày vị trí, vai trò và triển vọng của kĩ thuật điện tử trong sản xuất và đời sống.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Kĩ thuật điện lo đưa <b>năng lượng</b> tới nơi cần dùng. Kĩ thuật điện tử lo <b>xử lí tín hiệu</b>: đo, khuếch đại, tính toán, điều khiển bằng linh kiện và mạch tích hợp.</div>

<h3>I. Khái niệm và phân loại</h3>
<div class="box"><p><b>Kĩ thuật điện tử</b> là lĩnh vực kĩ thuật nghiên cứu và ứng dụng <b>linh kiện điện tử, mạch tích hợp</b>... để thiết kế, chế tạo các <b>thiết bị điện tử</b> phục vụ sản xuất và đời sống.</p></div>
<div class="tbl narrow"><table>
<thead><tr><th>Nhánh</th><th>Làm việc với</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Điện tử tương tự</b></td><td>Tín hiệu biến đổi <b>liên tục</b> theo thời gian</td><td>Máy tăng âm, micro, radio AM</td></tr>
<tr><td><b>Điện tử số</b></td><td>Tín hiệu <b>rời rạc</b> hai mức 0 và 1</td><td>Máy tính, mạch đếm, vi điều khiển</td></tr>
</tbody></table></div>
<p>Một hệ thống điện tử thường đi theo chuỗi:</p>
<div class="eq">Cảm biến (tín hiệu vào) → Mạch xử lí → Cơ cấu chấp hành (đầu ra)<span class="nm">ví dụ: quang trở nhận ánh sáng → mạch so sánh → bật đèn đường</span></div>

<h3>II. Vị trí, vai trò</h3>
<h4>1. Đối với sản xuất</h4>
<ul>
<li>Tạo ra <b>hệ thống điều khiển, tự động hoá</b>: máy công cụ tự động, đóng vai trò <b>trung tâm</b> trong dây chuyền sản xuất tự động.</li>
<li>Tạo ra <b>hệ thống giám sát, điều hành từ xa</b>: thu thập dữ liệu, hình ảnh của quá trình sản xuất để điều phối và kiểm soát sự cố.</li>
</ul>
<h4>2. Đối với đời sống</h4>
<ul>
<li><b>Trong gia đình:</b> đồ điện gia dụng hoạt động hiệu quả hơn và <b>thông minh</b> hơn.</li>
<li><b>Trong cộng đồng:</b> xây dựng <b>thành phố thông minh</b>, kết nối cộng đồng, <b>hiện đại hoá thiết bị y tế</b>, phát triển khám chữa bệnh từ xa.</li>
</ul>

<h3>III. Triển vọng</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Trong sản xuất</th><th>Trong đời sống</th></tr></thead>
<tbody>
<tr><td><b>Robot và máy thông minh</b> là thành phần chính của hệ thống sản xuất tự động</td><td>Robot, máy thông minh <b>hỗ trợ, thay thế con người</b> trong nhiều hoạt động, kể cả việc cần suy luận</td></tr>
<tr><td><b>Sản xuất thông minh</b> ứng dụng công nghệ số</td><td>Công nghệ số được triển khai <b>rộng rãi</b> trong mọi lĩnh vực</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Hai nhánh: <b>tương tự</b> (liên tục) và <b>số</b> (0/1). Sản xuất: <b>tự động hoá + giám sát từ xa</b>. Đời sống: <b>gia đình thông minh + cộng đồng thông minh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Thiết bị cắm điện chưa chắc là thiết bị điện tử "thông minh". Bàn là cơ chỉnh bằng rơle nhiệt chủ yếu là <b>thiết bị điện</b>; máy giặt có bo mạch vi điều khiển là ứng dụng rõ của <b>kĩ thuật điện tử</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Công nghiệp <b>bán dẫn</b> (thiết kế chip, đóng gói, kiểm thử) là nền của kĩ thuật điện tử hiện đại; Việt Nam đã đặt chiến lược phát triển lĩnh vực này đến năm 2030. Điện tử kết hợp mạng và dữ liệu tạo ra <b>IoT</b>: thiết bị đo, gửi dữ liệu và nhận lệnh qua Internet.</div>
`,
      ex: [
        { q: 'Nêu ba đồ dùng trong gia đình có ứng dụng kĩ thuật điện tử và chỉ ra vai trò của phần điện tử trong từng đồ.',
          a: '<p>Máy giặt: vi điều khiển chọn chu trình, đo mực nước, điều khiển động cơ. Điều hoà: cảm biến đo nhiệt độ, mạch điều khiển máy nén chạy vừa đủ. Tivi: giải mã và khuếch đại tín hiệu hình, tiếng.</p>' },
        { q: 'Một nhà máy muốn theo dõi nhiệt độ các lò từ phòng điều hành. Mô tả chuỗi tín hiệu của hệ thống.',
          a: '<p>Cảm biến nhiệt ở lò → mạch khuếch đại và biến đổi tín hiệu → bộ xử lí truyền dữ liệu → màn hình giám sát; khi vượt ngưỡng thì phát cảnh báo hoặc điều khiển giảm nhiệt. Đây là vai trò <b>giám sát, điều hành từ xa</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Kĩ thuật điện tử nghiên cứu, ứng dụng chủ yếu', o: ['linh kiện điện tử và mạch tích hợp để chế tạo thiết bị điện tử.', 'phương pháp đúc và rèn kim loại.', 'cách trồng cây trong nhà kính.', 'việc xây dựng đập thuỷ điện.'], a: 0, why: 'Đúng khái niệm: linh kiện, mạch tích hợp để làm thiết bị điện tử.' },
        { t: 'mc', lv: 1, q: 'Điện tử số làm việc chủ yếu với tín hiệu', o: ['hình sin liên tục.', 'rời rạc gồm các mức 0 và 1.', 'âm thanh tự nhiên chưa xử lí.', 'dòng điện công suất lớn 220 kV.'], a: 1, why: 'Tín hiệu số chỉ nhận hai mức logic.' },
        { t: 'mc', lv: 2, q: 'Việc dùng camera và cảm biến gửi dữ liệu dây chuyền về phòng điều hành thể hiện vai trò', o: ['tạo ra nguyên liệu mới.', 'thay thế nguồn năng lượng.', 'giám sát, điều hành sản xuất từ xa.', 'tăng độ cứng của sản phẩm.'], a: 2, why: 'Thu thập dữ liệu, hình ảnh để điều phối từ xa.' },
        { t: 'mc', lv: 2, q: 'Vai trò của kĩ thuật điện tử đối với sinh hoạt cộng đồng là', o: ['giảm số trường học.', 'hạn chế trao đổi thông tin.', 'chỉ phục vụ nhà máy.', 'góp phần xây dựng thành phố thông minh.'], a: 3, why: 'Thành phố thông minh, y tế hiện đại, khám chữa bệnh từ xa.' },
        { t: 'mc', lv: 3, q: 'Trong hệ thống đèn đường tự bật khi trời tối, quang trở đóng vai trò', o: ['cơ cấu chấp hành.', 'cảm biến nhận tín hiệu vào.', 'nguồn phát điện.', 'thiết bị bảo vệ ngắn mạch.'], a: 1, why: 'Quang trở cảm nhận ánh sáng, đưa tín hiệu vào mạch xử lí.' },
        { t: 'tf', lv: 2, q: 'Xét triển vọng của kĩ thuật điện tử.', it: [
          ['Robot và máy thông minh ngày càng là thành phần chính của hệ thống sản xuất tự động.', 1, 'Đúng.'],
          ['Sản xuất thông minh gắn với ứng dụng công nghệ số.', 1, 'Đúng.'],
          ['Trong tương lai công nghệ số sẽ bị thu hẹp trong đời sống.', 0, 'Sai. Công nghệ số được ứng dụng ngày càng rộng.'],
          ['Kĩ thuật điện tử chỉ có điện tử tương tự, không có nhánh nào khác.', 0, 'Sai. Gồm điện tử tương tự và điện tử số.']
        ] }
      ]
    },
    {
      no: 14, title: 'Ngành nghề và dịch vụ trong lĩnh vực kĩ thuật điện tử',
      aim: 'Học xong bài này em cần: kể tên các ngành nghề chính của kĩ thuật điện tử cùng yêu cầu của từng nghề; nêu các dịch vụ phổ biến trong xã hội có ứng dụng kĩ thuật điện tử.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Theo vòng đời một thiết bị: <b>thiết kế → chế tạo → lắp đặt → vận hành → bảo dưỡng, sửa chữa</b>. Năm khâu ấy là năm nhóm nghề.</div>

<h3>I. Một số ngành nghề</h3>
<div class="tbl"><table>
<thead><tr><th>Nghề</th><th>Công việc</th><th>Ai làm, trình độ</th><th>Năng lực nổi bật</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế</b> thiết bị điện tử</td><td>Tạo bản thiết kế <b>mạch nguyên lí</b>, thử nghiệm, thiết kế <b>mạch in</b></td><td>Kĩ sư (đại học), kĩ thuật viên (trung cấp, cao đẳng)</td><td>Hiểu linh kiện, quy trình thiết kế; thạo <b>phần mềm thiết kế, mô phỏng</b>; sáng tạo</td></tr>
<tr><td><b>Sản xuất, chế tạo</b></td><td>Dùng dây chuyền, máy, công cụ tạo thiết bị theo thiết kế và quy trình <b>kiểm soát chất lượng</b></td><td>Kĩ sư điện tử, kĩ sư sản xuất, kĩ sư chất lượng, thợ</td><td>Am hiểu quy chuẩn sản xuất; dùng được máy, dụng cụ đo, bảo hộ</td></tr>
<tr><td><b>Lắp đặt</b></td><td>Kết nối và <b>kiểm tra hoạt động</b> của thiết bị theo tiêu chuẩn kĩ thuật, an toàn</td><td>Kĩ sư, kĩ thuật viên, thợ (sơ cấp)</td><td><b>Đọc sơ đồ lắp đặt</b>, dùng công cụ hỗ trợ và bảo hộ</td></tr>
<tr><td><b>Vận hành</b></td><td>Duy trì chế độ làm việc bình thường, đạt chất lượng, tin cậy, kinh tế</td><td>Kĩ sư, kĩ thuật viên</td><td>Nắm <b>thông số và quy trình vận hành</b>, quy định an toàn điện</td></tr>
<tr><td><b>Bảo dưỡng, sửa chữa</b></td><td>Kiểm tra, <b>chẩn đoán</b>, theo dõi, ngăn ngừa và khắc phục hỏng hóc</td><td>Kĩ sư, kĩ thuật viên, thợ</td><td>Thạo dụng cụ đo, sửa chữa; tuân thủ an toàn</td></tr>
</tbody></table></div>
<p><b>Nơi làm việc</b> trải từ phòng kĩ thuật, trung tâm nghiên cứu của doanh nghiệp, trường đại học, viện, cơ quan quản lí (nghề thiết kế) đến nhà xưởng sản xuất, hiện trường lắp đặt và công ti dịch vụ bảo dưỡng, sửa chữa.</p>

<h3>II. Dịch vụ xã hội có ứng dụng kĩ thuật điện tử</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Dịch vụ</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Viễn thông</b></td><td>Thoại, nhắn tin, fax, thư điện tử, Internet</td></tr>
<tr><td><b>Tài chính</b></td><td>Thẻ điện tử, ngân hàng điện tử, thương mại điện tử</td></tr>
<tr><td><b>Đào tạo</b></td><td>Giáo dục trực tuyến, học liệu điện tử</td></tr>
<tr><td><b>Giao thông</b></td><td>Đặt vé trực tuyến, giám sát phương tiện, <b>thu phí tự động</b> không dừng</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Năm nghề: <b>thiết kế, sản xuất, lắp đặt, vận hành, bảo dưỡng – sửa chữa</b>. Yêu cầu chung ở mọi nghề: kiến thức điện tử và <b>an toàn điện</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Vận hành</b> là giữ cho thiết bị đang tốt chạy đúng chế độ; <b>bảo dưỡng, sửa chữa</b> là kiểm tra, ngăn ngừa và khắc phục hỏng. Đề hay mô tả công việc rồi hỏi tên nghề.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi hỏi "em phù hợp nghề nào", trả lời theo ba ý: <b>sở thích, năng lực</b> (ví dụ tỉ mỉ, tư duy logic), <b>yêu cầu trình độ</b> của nghề và <b>nhu cầu xã hội</b>, rồi nêu hướng học cụ thể.</div>
`,
      ex: [
        { q: 'Anh Nam kiểm tra định kì tủ điều khiển của dây chuyền, phát hiện tụ phồng và thay trước khi máy dừng. Anh đang làm nghề gì, cần năng lực nào?',
          a: '<p>Nghề <b>bảo dưỡng, sửa chữa</b> thiết bị điện tử. Cần kiến thức chuyên môn về điện tử, thạo dụng cụ đo, kiểm tra; biết chẩn đoán trạng thái kĩ thuật; tuân thủ an toàn điện.</p>' },
        { q: 'Nêu một dịch vụ em dùng hằng ngày dựa trên kĩ thuật điện tử và một lợi ích, một lưu ý khi sử dụng.',
          a: '<p>Ví dụ ngân hàng điện tử: chuyển tiền nhanh, không cần tới quầy. Lưu ý bảo mật: không chia sẻ mật khẩu, mã xác thực; cẩn thận đường dẫn lạ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công việc tạo bản thiết kế mạch nguyên lí và mạch in thuộc nghề', o: ['vận hành thiết bị điện tử.', 'lắp đặt thiết bị điện tử.', 'thiết kế thiết bị điện tử.', 'bán hàng điện tử.'], a: 2, why: 'Thiết kế gồm mạch nguyên lí, thử nghiệm, mạch in.' },
        { t: 'mc', lv: 1, q: 'Thu phí tự động không dừng là ứng dụng kĩ thuật điện tử trong dịch vụ', o: ['giao thông.', 'đào tạo.', 'tài chính cá nhân ở nhà.', 'trồng trọt.'], a: 0, why: 'Hệ thống thanh toán tự động qua trạm thu phí thuộc giao thông.' },
        { t: 'mc', lv: 2, q: 'Người thực hiện việc kết nối, kiểm tra thiết bị điện tử tại nhà khách hàng theo sơ đồ là người làm nghề', o: ['nghiên cứu vật liệu.', 'lắp đặt thiết bị điện tử.', 'thiết kế mạch tích hợp.', 'quản lí trạm biến áp.'], a: 1, why: 'Kết nối và kiểm tra hoạt động theo tiêu chuẩn là lắp đặt.' },
        { t: 'mc', lv: 2, q: 'Yêu cầu trình độ đối với kĩ sư thiết kế thiết bị điện tử là', o: ['chỉ cần chứng chỉ ngắn hạn.', 'không cần đào tạo.', 'tốt nghiệp sơ cấp nghề.', 'tốt nghiệp đại học ngành kĩ thuật điện tử.'], a: 3, why: 'Kĩ sư cần bằng đại học ngành kĩ thuật điện tử.' },
        { t: 'mc', lv: 3, q: 'Một công nhân theo dõi thông số, giữ cho máy siêu âm công nghiệp chạy ổn định theo đúng quy trình. Đó là công việc', o: ['sản xuất, chế tạo.', 'vận hành thiết bị điện tử.', 'thiết kế sản phẩm.', 'tư vấn tài chính.'], a: 1, why: 'Duy trì chế độ làm việc bình thường là vận hành.' },
        { t: 'tf', lv: 2, q: 'Xét ngành nghề và dịch vụ.', it: [
          ['Học liệu điện tử và giáo dục trực tuyến là dịch vụ có ứng dụng kĩ thuật điện tử.', 1, 'Đúng.'],
          ['Người lắp đặt thiết bị điện tử không cần biết đọc sơ đồ.', 0, 'Sai. Đọc hiểu sơ đồ lắp đặt là yêu cầu cơ bản.'],
          ['Bảo dưỡng giúp ngăn ngừa sự cố, giữ thiết bị hoạt động ổn định.', 1, 'Đúng.'],
          ['Sản xuất thiết bị điện tử không cần quy trình kiểm soát chất lượng.', 0, 'Sai. Phải theo thiết kế và quy trình kiểm soát chất lượng.']
        ] }
      ]
    }
  ]
});
