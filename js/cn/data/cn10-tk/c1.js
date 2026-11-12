/* Công nghệ 10 · Thiết kế và Công nghệ · Chương 1 (Bài 1–7). Tên chương/bài phải trùng js/cn/books.js. */
CN.chapter({
  book: 'cn10-tk', ch: 1, title: 'Đại cương về công nghệ',
  lead: 'Khoa học, kĩ thuật và công nghệ là gì và liên quan với nhau ra sao; hệ thống kĩ thuật, các công nghệ phổ biến và công nghệ mới, cách đánh giá công nghệ, các cuộc cách mạng công nghiệp và ngành nghề kĩ thuật, công nghệ.',
  lessons: [
    {
      no: 1, title: 'Công nghệ và đời sống',
      aim: 'Học xong bài này em cần: nêu được khái niệm khoa học, kĩ thuật, công nghệ và mối quan hệ giữa chúng; phân tích được tác động tích cực và tiêu cực của công nghệ đối với tự nhiên, con người và xã hội.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Khoa học trả lời câu hỏi <b>"vì sao?"</b>, kĩ thuật trả lời <b>"làm thế nào để thiết kế và chế tạo?"</b>, còn công nghệ là <b>cách làm cụ thể</b> (giải pháp, quy trình, bí quyết) để biến nguồn lực thành sản phẩm hoặc dịch vụ.</div>

<h3>I. Khái quát về khoa học, kĩ thuật và công nghệ</h3>
<h4>1. Khoa học</h4>
<div class="box">
<p><b>Khoa học</b> là hệ thống tri thức về <b>quy luật vận động</b> của vật chất, của tự nhiên, xã hội và tư duy, được xây dựng từ quan sát và thực nghiệm.</p>
<p>Mục đích của khoa học là <b>nhận thức, mô tả, giải thích và dự đoán</b> các hiện tượng. Khoa học tự nhiên gồm vật lí, hóa học, sinh học, thiên văn học và khoa học Trái Đất.</p>
</div>
<h4>2. Kĩ thuật</h4>
<div class="box">
<p><b>Kĩ thuật</b> là việc <b>vận dụng các nguyên lí khoa học</b> để thiết kế, chế tạo và vận hành máy móc, thiết bị, công trình, hệ thống phục vụ con người.</p>
<p>Các lĩnh vực kĩ thuật thường gặp: cơ khí, điện, xây dựng, kĩ thuật hóa học.</p>
</div>
<h4>3. Công nghệ</h4>
<div class="box">
<p><b>Công nghệ</b> là tập hợp các <b>giải pháp, quy trình và bí quyết kĩ thuật</b>, có hoặc không kèm công cụ, phương tiện, dùng để <b>biến đổi nguồn lực thành sản phẩm hoặc dịch vụ</b>.</p>
</div>
<div class="key"><b class="lbl">Ghi nhớ</b>Công nghệ gồm <b>giải pháp + quy trình + bí quyết</b> (có thể kèm công cụ, phương tiện); mục tiêu là <b>biến đổi nguồn lực thành sản phẩm, dịch vụ</b>. Cụm "có hoặc không kèm công cụ, phương tiện" cho thấy công nghệ <b>không đồng nghĩa</b> với máy móc.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đừng đồng nhất <b>công nghệ</b> với <b>máy móc, thiết bị</b>. Máy móc, thiết bị chỉ là công cụ, phương tiện; còn công nghệ là cách làm (giải pháp, quy trình, bí quyết). Một chiếc máy có thể được dùng trong nhiều công nghệ khác nhau.</div>

<h4>4. Phân biệt ba khái niệm</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Khoa học</th><th>Kĩ thuật</th><th>Công nghệ</th></tr></thead>
<tbody>
<tr><td><b>Là gì</b></td><td>Hệ thống tri thức về quy luật của tự nhiên, xã hội, tư duy</td><td>Vận dụng nguyên lí khoa học để thiết kế, chế tạo, vận hành</td><td>Giải pháp, quy trình, bí quyết biến nguồn lực thành sản phẩm, dịch vụ</td></tr>
<tr><td><b>Trả lời câu hỏi</b></td><td>Vì sao? Quy luật là gì?</td><td>Thiết kế và chế tạo như thế nào?</td><td>Tạo ra sản phẩm bằng cách nào?</td></tr>
<tr><td><b>Ví dụ</b></td><td>Định luật Ôm, cấu tạo nguyên tử</td><td>Thiết kế động cơ điện, cầu, nhà</td><td>Quy trình luyện thép, công nghệ hàn, công nghệ in 3D</td></tr>
</tbody></table></div>

<h4>5. Mối quan hệ giữa khoa học, kĩ thuật và công nghệ</h4>
<div class="cols">
<div class="box"><p><b>Khoa học → kĩ thuật, công nghệ</b></p><p>Khoa học là <b>cơ sở</b> để phát triển kĩ thuật và công nghệ: hiểu quy luật thì mới thiết kế và tạo ra được thiết bị, quy trình.</p></div>
<div class="box"><p><b>Kĩ thuật, công nghệ → khoa học</b></p><p>Kĩ thuật và công nghệ tạo ra thiết bị đo lường, phân tích giúp khoa học phát triển (kính hiển vi điện tử, máy gia tốc hạt, siêu máy tính). Kĩ thuật dựa trên công nghệ hiện có để tạo ra công nghệ mới.</p></div>
</div>

<h3>II. Công nghệ với tự nhiên, con người và xã hội</h3>
<div class="tbl"><table>
<thead><tr><th>Đối tượng</th><th>Tác động tích cực</th><th>Tác động tiêu cực</th></tr></thead>
<tbody>
<tr><td><b>Tự nhiên</b></td><td>Giúp khám phá tự nhiên sâu hơn; xử lí ô nhiễm, phòng chống thiên tai, ứng phó với biến đổi khí hậu</td><td>Khai thác quá mức làm cạn kiệt tài nguyên; gây ô nhiễm, suy thoái môi trường</td></tr>
<tr><td><b>Con người</b></td><td>Mang lại tiện nghi; nâng cao năng suất lao động; giảm lao động nặng nhọc</td><td>Tự động hóa có thể thay thế lao động giản đơn, gây thất nghiệp hoặc buộc phải chuyển nghề</td></tr>
<tr><td><b>Xã hội</b></td><td>Thúc đẩy phát triển kinh tế; hỗ trợ quản lí xã hội</td><td>Nguy cơ lệ thuộc vào công nghệ; ảnh hưởng đến lối sống</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Công nghệ là <b>con dao hai lưỡi</b>: luôn xét <b>cả hai mặt</b> (tích cực, tiêu cực) trên <b>cả ba bình diện</b> (tự nhiên, con người, xã hội). Câu hỏi chỉ nêu một mặt thường là bẫy.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi đề tự luận yêu cầu <b>đánh giá tác động của một công nghệ</b>, trình bày theo bốn ý: (1) công nghệ đó biến đổi nguồn lực gì thành sản phẩm gì; (2) xét lần lượt tự nhiên, con người, xã hội; (3) mỗi bình diện nêu cả mặt tích cực và tiêu cực, kèm ví dụ cụ thể; (4) đề xuất cách phát huy mặt tốt và hạn chế mặt xấu. Ví dụ điện mặt trời: giảm phát thải so với nhiệt điện than (tích cực với tự nhiên) nhưng cần diện tích đất lớn và phải xử lí tấm pin hết hạn (tiêu cực với tự nhiên).</div>
`,
      ex: [
        { q: 'Dùng ví dụ chiếc điện thoại thông minh để phân biệt khoa học, kĩ thuật và công nghệ.',
          a: '<ul><li><b>Khoa học:</b> các quy luật vật lí làm nền tảng như điện từ học, vật lí chất rắn, truyền sóng.</li><li><b>Kĩ thuật:</b> vận dụng các quy luật đó để thiết kế mạch điện, vi xử lí, pin, ăng-ten và chế tạo ra chiếc máy.</li><li><b>Công nghệ:</b> các giải pháp, quy trình để tạo ra và vận hành: quy trình sản xuất chip bán dẫn, công nghệ màn hình cảm ứng, công nghệ mạng di động.</li></ul><p>Chiếc điện thoại là <b>sản phẩm</b>; công nghệ là <b>cách làm ra và vận hành</b> nó.</p>' },
        { q: 'Nêu hai tác động tích cực và hai tác động tiêu cực của công nghệ tự động hóa đối với con người và xã hội.',
          a: '<p><b>Tích cực:</b> tăng năng suất và chất lượng sản phẩm; giảm lao động nặng nhọc, độc hại cho con người.</p><p><b>Tiêu cực:</b> một số công việc giản đơn bị máy thay thế nên người lao động có thể mất việc hoặc phải đào tạo lại; xã hội có nguy cơ lệ thuộc vào công nghệ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công nghệ là', o: ['hệ thống tri thức về quy luật vận động của vật chất, tự nhiên, xã hội và tư duy.', 'việc vận dụng nguyên lí khoa học để thiết kế, chế tạo máy móc, thiết bị, công trình.', 'tập hợp giải pháp, quy trình, bí quyết kĩ thuật, có hoặc không kèm công cụ, phương tiện, dùng để biến đổi nguồn lực thành sản phẩm hoặc dịch vụ.', 'toàn bộ máy móc, thiết bị được dùng trong sản xuất.'], a: 2, why: 'Phương án 1 là định nghĩa khoa học, phương án 2 là kĩ thuật. Phương án 4 sai vì công nghệ có thể không kèm công cụ, phương tiện.' },
        { t: 'mc', lv: 1, q: 'Hệ thống tri thức về quy luật vận động của vật chất, tự nhiên, xã hội và tư duy được gọi là', o: ['Kĩ thuật.', 'Khoa học.', 'Công nghệ.', 'Sản xuất.'], a: 1, why: 'Đó là định nghĩa khoa học; mục đích của khoa học là nhận thức, mô tả, giải thích và dự đoán các hiện tượng.' },
        { t: 'mc', lv: 1, q: 'Vận dụng các nguyên lí khoa học để thiết kế, chế tạo, vận hành máy móc, thiết bị, công trình là', o: ['Khoa học.', 'Công nghệ.', 'Thương mại.', 'Kĩ thuật.'], a: 3, why: 'Đây là định nghĩa kĩ thuật. Công nghệ là giải pháp, quy trình, bí quyết biến nguồn lực thành sản phẩm, dịch vụ.' },
        { t: 'mc', lv: 2, q: 'Phát biểu nào sau đây về mối quan hệ giữa khoa học, kĩ thuật và công nghệ là đúng?', o: ['Khoa học là cơ sở để phát triển kĩ thuật và công nghệ; kĩ thuật và công nghệ cung cấp thiết bị, phương pháp giúp khoa học phát triển.', 'Khoa học phát triển độc lập, không cần công nghệ hỗ trợ.', 'Công nghệ ra đời trước và quyết định các quy luật khoa học.', 'Kĩ thuật là lĩnh vực không liên quan đến khoa học.'], a: 0, why: 'Giữa chúng có quan hệ hai chiều: khoa học là nền tảng, còn kĩ thuật và công nghệ tạo ra thiết bị đo lường, phân tích giúp khoa học tiến lên (ví dụ kính hiển vi điện tử).' },
        { t: 'mc', lv: 2, q: 'Hoạt động nào sau đây là tác động tiêu cực của công nghệ đối với tự nhiên?', o: ['Dùng vệ tinh để dự báo bão.', 'Xử lí nước thải bằng công nghệ sinh học.', 'Khai thác khoáng sản quá mức làm cạn kiệt tài nguyên.', 'Dùng điện mặt trời thay một phần nhiệt điện than.'], a: 2, why: 'Khai thác quá mức làm cạn kiệt tài nguyên là mặt tiêu cực. Ba phương án còn lại là ví dụ về phòng chống thiên tai, xử lí ô nhiễm và giảm phát thải.' },
        { t: 'mc', lv: 3, q: 'Một nhà máy đưa dây chuyền tự động có robot vào sản xuất: năng suất tăng mạnh nhưng một số công nhân làm việc giản đơn phải chuyển nghề. Tình huống này cho thấy', o: ['công nghệ chỉ có tác động tích cực đối với con người.', 'công nghệ có thể vừa mang lại lợi ích vừa gây tác động tiêu cực đối với con người và xã hội.', 'công nghệ luôn làm giảm năng suất lao động.', 'công nghệ không ảnh hưởng đến việc làm của người lao động.'], a: 1, why: 'Năng suất tăng là mặt tích cực; công nhân phải chuyển nghề là mặt tiêu cực. Công nghệ cần được xét cả hai mặt.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về khoa học, kĩ thuật và công nghệ.', it: [
          ['Công nghệ luôn phải gắn với máy móc, thiết bị cụ thể.', 0, 'Sai. Công nghệ là giải pháp, quy trình, bí quyết kĩ thuật có hoặc không kèm công cụ, phương tiện.'],
          ['Khoa học tự nhiên gồm vật lí, hóa học, sinh học, thiên văn học và khoa học Trái Đất.', 1, 'Đúng. Đây là các lĩnh vực của khoa học tự nhiên.'],
          ['Mục đích của khoa học là nhận thức, mô tả, giải thích và dự đoán các hiện tượng.', 1, 'Đúng. Đó là mục đích của khoa học, dựa trên quan sát và thực nghiệm.'],
          ['Công nghệ chỉ mang lại tác động tích cực đối với xã hội.', 0, 'Sai. Công nghệ còn có thể gây lệ thuộc, ảnh hưởng đến lối sống và việc làm.']
        ] }
      ]
    },
    {
      no: 2, title: 'Hệ thống kĩ thuật',
      aim: 'Học xong bài này em cần: nêu được khái niệm và cấu trúc của hệ thống kĩ thuật (đầu vào, bộ phận xử lí, đầu ra); phân biệt được hệ thống kĩ thuật mạch hở và mạch kín; lấy được ví dụ và vẽ được sơ đồ khối.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Máy sấy tóc nhận <b>điện năng</b> (đầu vào), <b>biến đổi</b> thành gió nóng nhờ động cơ và dây nung (bộ phận xử lí) rồi cho ra <b>luồng khí nóng</b> (đầu ra). Hệ thống kĩ thuật nào cũng có ba phần như vậy; hệ thống nào còn có đường <b>phản hồi</b> từ đầu ra quay về để tự điều chỉnh thì gọi là <b>mạch kín</b>.</div>

<h3>I. Khái niệm hệ thống kĩ thuật</h3>
<div class="box"><p><b>Hệ thống kĩ thuật</b> là một tập hợp các <b>bộ phận có liên hệ với nhau</b> (gồm <b>đầu vào</b>, <b>bộ phận xử lí</b> và <b>đầu ra</b>) cùng thực hiện một <b>nhiệm vụ cụ thể</b>.</p></div>

<h3>II. Cấu trúc của hệ thống kĩ thuật</h3>
<div class="tbl"><table>
<thead><tr><th>Bộ phận</th><th>Vai trò</th><th>Ví dụ: máy sấy tóc</th><th>Ví dụ: xe đạp</th></tr></thead>
<tbody>
<tr><td><b>Đầu vào</b></td><td>Nhận vật liệu, năng lượng hoặc thông tin cần xử lí</td><td>Điện năng từ ổ cắm, không khí lạnh</td><td>Sức đạp của chân người (cơ năng)</td></tr>
<tr><td><b>Bộ phận xử lí</b></td><td>Biến đổi, truyền hoặc lưu trữ để tạo ra đầu ra</td><td>Động cơ điện, cánh quạt, dây điện trở nung</td><td>Bộ truyền động: đĩa, xích, líp</td></tr>
<tr><td><b>Đầu ra</b></td><td>Kết quả hệ thống tạo ra: vật liệu, năng lượng hoặc thông tin</td><td>Luồng khí nóng</td><td>Chuyển động quay của bánh xe</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Mô hình chung: <b>Đầu vào → Bộ phận xử lí → Đầu ra</b>. Đầu vào và đầu ra có thể là <b>vật liệu, năng lượng hoặc thông tin</b>. Khi cần phân tích một thiết bị, hãy tự hỏi lần lượt: cái gì đi vào, cái gì biến đổi nó, cái gì đi ra.</div>

<h3>III. Phân loại hệ thống kĩ thuật</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Mạch hở</th><th>Mạch kín</th></tr></thead>
<tbody>
<tr><td><b>Tín hiệu phản hồi</b></td><td>Không có</td><td>Có: đầu ra được đưa trở lại để so sánh với yêu cầu</td></tr>
<tr><td><b>Cách hoạt động</b></td><td>Làm theo lệnh đã đặt, không tự điều chỉnh khi kết quả lệch</td><td>Tự điều chỉnh để đầu ra đạt giá trị mong muốn</td></tr>
<tr><td><b>Ví dụ</b></td><td>Quạt điện chạy ở một tốc độ cố định, đèn bàn bật tắt bằng công tắc</td><td>Điều hòa giữ nhiệt độ đã đặt, tủ lạnh, nồi cơm điện tự ngắt khi cơm chín, bàn là có rơ-le nhiệt</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 640 200" role="img" aria-label="Sơ đồ khối hệ thống kĩ thuật mạch kín">
<defs><marker id="arw-l2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker><marker id="arw-l2r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c8301a"/></marker></defs>
<rect x="20" y="50" width="160" height="76" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/><text x="100" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="#2a0a14">Đầu vào</text>
<rect x="240" y="50" width="160" height="76" fill="#ffe6ee" stroke="#2a0a14" stroke-width="3"/><text x="320" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="#2a0a14">Bộ phận xử lí</text>
<rect x="460" y="50" width="160" height="76" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/><text x="540" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="#2a0a14">Đầu ra</text>
<line x1="180" y1="88" x2="238" y2="88" stroke="#2a0a14" stroke-width="3" marker-end="url(#arw-l2)"/>
<line x1="400" y1="88" x2="458" y2="88" stroke="#2a0a14" stroke-width="3" marker-end="url(#arw-l2)"/>
<path d="M540 126 V168 H320 V128" fill="none" stroke="#c8301a" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#arw-l2r)"/>
<text x="430" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="#c8301a">Tín hiệu phản hồi (chỉ có ở mạch kín)</text>
</svg><figcaption>Sơ đồ khối: mạch hở chỉ có đường nét liền; mạch kín có thêm đường phản hồi nét đứt từ đầu ra về bộ phận xử lí.</figcaption></figure>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Thao tác <b>bật, tắt, vặn nút bằng tay</b> của người dùng là lệnh đưa vào đầu vào, <b>không phải</b> tín hiệu phản hồi. Phản hồi là tín hiệu <b>từ đầu ra quay về</b> (ví dụ cảm biến nhiệt báo nhiệt độ thực tế) để hệ thống tự điều chỉnh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Hệ thống phức tạp gồm nhiều <b>hệ thống con</b> (ô tô gồm hệ thống truyền lực, hệ thống lái, hệ thống phanh…). Khi phân tích một hệ thống: (1) xác định ranh giới hệ thống; (2) liệt kê đầu vào, xử lí, đầu ra; (3) tìm đường phản hồi và mục đích của nó (giữ đầu ra ổn định khi có nhiễu, ví dụ mở cửa làm nhiệt độ phòng thay đổi).</div>
`,
      ex: [
        { q: 'Phân tích nồi cơm điện tự chuyển sang chế độ giữ ấm khi cơm chín theo đầu vào, bộ phận xử lí, đầu ra và cho biết hệ thống thuộc loại nào.',
          a: '<ul><li><b>Đầu vào:</b> điện năng, gạo và nước.</li><li><b>Bộ phận xử lí:</b> mâm nhiệt, nồi nấu, bộ điều khiển cùng cảm biến nhiệt.</li><li><b>Đầu ra:</b> cơm chín (nhiệt năng được chuyển cho gạo và nước).</li></ul><p>Cảm biến nhiệt báo nhiệt độ đáy nồi <b>về bộ điều khiển</b>; khi nước cạn, nhiệt độ tăng, bộ điều khiển chuyển sang giữ ấm. Có tín hiệu phản hồi nên là hệ thống <b>mạch kín</b>.</p>' },
        { q: 'Vì sao hệ thống kĩ thuật mạch kín thường cho kết quả ổn định hơn mạch hở?',
          a: '<p>Nhờ <b>tín hiệu phản hồi</b>, hệ thống so sánh đầu ra thực tế với giá trị mong muốn rồi <b>tự điều chỉnh</b> khi có nhiễu (ví dụ nhiệt độ phòng đổi khi mở cửa). Hệ thống mạch hở không biết kết quả đầu ra nên không tự sửa được sai lệch.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hệ thống kĩ thuật gồm các phần chính nào?', o: ['Đầu vào, bộ phận xử lí, đầu ra.', 'Chỉ có đầu vào và đầu ra.', 'Bộ phận xử lí và tín hiệu phản hồi.', 'Nguồn điện, dây dẫn và tải.'], a: 0, why: 'Hệ thống kĩ thuật có ba phần: đầu vào, bộ phận xử lí và đầu ra; tín hiệu phản hồi chỉ có ở hệ thống mạch kín.' },
        { t: 'mc', lv: 1, q: 'Bộ phận nào của hệ thống kĩ thuật biến đổi, truyền hoặc lưu trữ để tạo ra đầu ra?', o: ['Đầu vào.', 'Đầu ra.', 'Bộ phận xử lí.', 'Môi trường bên ngoài.'], a: 2, why: 'Bộ phận xử lí thực hiện việc biến đổi, truyền hoặc lưu trữ vật liệu, năng lượng, thông tin.' },
        { t: 'mc', lv: 2, q: 'Điểm khác biệt của hệ thống kĩ thuật mạch kín so với mạch hở là có', o: ['nhiều bộ phận xử lí hơn.', 'tín hiệu phản hồi từ đầu ra về để điều chỉnh hoạt động.', 'nguồn năng lượng lớn hơn.', 'công suất đầu ra lớn hơn.'], a: 1, why: 'Mạch kín có tín hiệu phản hồi từ đầu ra quay về để hệ thống tự điều chỉnh; mạch hở không có.' },
        { t: 'mc', lv: 2, q: 'Hệ thống nào sau đây là hệ thống kĩ thuật mạch kín?', o: ['Đèn bàn bật tắt bằng công tắc.', 'Quạt điện chạy ở tốc độ cố định.', 'Điều hòa không khí tự duy trì nhiệt độ đã đặt.', 'Đèn pin cầm tay.'], a: 2, why: 'Điều hòa có cảm biến nhiệt độ gửi tín hiệu phản hồi về bộ điều khiển để duy trì nhiệt độ đã đặt.' },
        { t: 'mc', lv: 2, q: 'Trong máy sấy tóc, luồng khí nóng thổi ra thuộc bộ phận nào của hệ thống kĩ thuật?', o: ['Đầu vào.', 'Đầu ra.', 'Bộ phận xử lí.', 'Tín hiệu phản hồi.'], a: 1, why: 'Luồng khí nóng là kết quả mà máy sấy tạo ra nên là đầu ra.' },
        { t: 'mc', lv: 3, q: 'Nồi cơm điện chuyển sang giữ ấm khi cơm chín nhờ cảm biến nhiệt báo nhiệt độ đáy nồi về bộ điều khiển. Tín hiệu từ cảm biến nhiệt đó là', o: ['tín hiệu đầu vào.', 'tín hiệu phản hồi.', 'năng lượng đầu ra.', 'nhiễu của hệ thống.'], a: 1, why: 'Tín hiệu đi từ phần đầu ra (nhiệt độ thực tế của nồi) quay về bộ điều khiển là tín hiệu phản hồi.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về hệ thống kĩ thuật.', it: [
          ['Đầu vào của hệ thống kĩ thuật chỉ có thể là năng lượng.', 0, 'Sai. Đầu vào có thể là vật liệu, năng lượng hoặc thông tin.'],
          ['Hệ thống kĩ thuật mạch hở không có tín hiệu phản hồi.', 1, 'Đúng. Mạch hở làm theo lệnh đã đặt, không có đường phản hồi.'],
          ['Ở hệ thống mạch kín, kết quả đầu ra được đưa trở lại để so sánh và điều chỉnh.', 1, 'Đúng. Đó là vai trò của tín hiệu phản hồi.'],
          ['Người dùng bật công tắc bằng tay chứng tỏ hệ thống đó là mạch kín.', 0, 'Sai. Bật tắt bằng tay là lệnh vào đầu vào; mạch kín cần tín hiệu phản hồi tự động từ đầu ra.']
        ] }
      ]
    },
    {
      no: 3, title: 'Công nghệ phổ biến',
      aim: 'Học xong bài này em cần: nêu được khái niệm, sản phẩm và các phương pháp chính của một số công nghệ phổ biến trong lĩnh vực luyện kim, cơ khí (luyện kim, đúc, gia công cắt gọt, gia công áp lực, hàn) và trong lĩnh vực điện – điện tử (sản xuất điện năng, điện – quang, điện – cơ, điều khiển và tự động hóa, truyền thông không dây).',
      html: `
<h3>I. Công nghệ trong lĩnh vực luyện kim, cơ khí</h3>
<div class="tbl"><table>
<thead><tr><th>Công nghệ</th><th>Nội dung chính</th><th>Sản phẩm</th><th>Loại / phương pháp</th></tr></thead>
<tbody>
<tr><td><b>Luyện kim</b></td><td>Điều chế kim loại và hợp kim từ quặng hoặc nguyên liệu khác</td><td>Kim loại đen, kim loại màu</td><td>Luyện kim đen, luyện kim màu</td></tr>
<tr><td><b>Đúc</b></td><td>Nấu chảy kim loại rồi rót vào khuôn có hình dạng, kích thước của sản phẩm</td><td>Chi tiết đúc, phôi đúc</td><td>Đúc trong khuôn cát; khuôn kim loại; đúc li tâm; đúc áp lực; đúc khuôn mẫu chảy</td></tr>
<tr><td><b>Gia công cắt gọt</b></td><td>Dùng dụng cụ cắt và máy cắt lấy đi một phần kim loại dưới dạng <b>phoi</b></td><td>Chi tiết máy</td><td>Tiện, phay, bào, mài…</td></tr>
<tr><td><b>Gia công áp lực</b></td><td>Dùng ngoại lực làm kim loại (ở trạng thái dẻo) <b>biến dạng</b> theo hình dạng yêu cầu</td><td>Phôi</td><td>Cán, kéo, rèn, dập</td></tr>
<tr><td><b>Hàn</b></td><td>Nối các chi tiết kim loại thành khối không tháo rời được</td><td>Sản phẩm hàn (khung, đồ gia dụng, công trình…)</td><td>Hàn nóng chảy, hàn áp lực</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba cách tạo hình kim loại cần phân biệt: <b>đúc</b> (rót kim loại lỏng vào khuôn) · <b>gia công áp lực</b> (làm kim loại dẻo biến dạng, không lấy phoi) · <b>gia công cắt gọt</b> (lấy bớt kim loại thành phoi để được kích thước chính xác).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Luyện kim</b> là điều chế kim loại <b>từ quặng</b>; <b>đúc</b> là tạo hình sản phẩm <b>từ kim loại đã có</b>. Rèn, cán, kéo, dập thuộc gia công <b>áp lực</b>, không thuộc cắt gọt.</div>

<h3>II. Công nghệ trong lĩnh vực điện – điện tử</h3>
<div class="tbl"><table>
<thead><tr><th>Công nghệ</th><th>Biến đổi / nội dung</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Sản xuất điện năng</b></td><td>Biến các dạng năng lượng khác thành điện năng</td><td>Thủy điện, nhiệt điện, điện gió, điện mặt trời, điện hạt nhân</td></tr>
<tr><td><b>Điện – quang</b></td><td>Biến điện năng thành quang năng (ánh sáng)</td><td>Đèn sợi đốt, đèn phóng điện, đèn LED</td></tr>
<tr><td><b>Điện – cơ</b></td><td>Biến điện năng thành cơ năng</td><td>Động cơ điện (chuyển động quay), van điện từ (chuyển động tịnh tiến)</td></tr>
<tr><td><b>Điều khiển và tự động hóa</b></td><td>Thiết kế, xây dựng, vận hành hệ thống điều khiển để tự động hóa sản xuất</td><td>Dây chuyền sản xuất tự động: tăng năng suất, giảm nhân công, thời gian và chi phí</td></tr>
<tr><td><b>Truyền thông không dây</b></td><td>Truyền thông tin đi xa mà không dùng dây dẫn làm môi trường truyền</td><td>Wi-Fi, Bluetooth, mạng di động</td></tr>
</tbody></table></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Một chi tiết máy thường đi qua chuỗi: <b>luyện kim</b> (tạo thép, gang) → <b>đúc hoặc gia công áp lực</b> (tạo phôi) → <b>gia công cắt gọt</b> (đạt kích thước chính xác) → <b>hàn, lắp ráp</b> (ghép thành cụm). Khi đề yêu cầu chọn công nghệ, hãy dựa vào hình dạng sản phẩm, vật liệu, độ chính xác và số lượng cần làm.</div>
`,
      ex: [
        { q: 'Chọn công nghệ phù hợp: (a) chế tạo thân máy bằng gang có hình dạng phức tạp; (b) làm thanh thép hình từ phôi thép nung nóng; (c) tiện trục từ phôi thép; (d) nối hai tấm thép thành một khối.',
          a: '<ul><li>(a) <b>Đúc</b> (rót gang lỏng vào khuôn).</li><li>(b) <b>Gia công áp lực</b> (cán, rèn).</li><li>(c) <b>Gia công cắt gọt</b> (tiện).</li><li>(d) <b>Hàn</b>.</li></ul>' },
        { q: 'So sánh đúc và gia công áp lực.',
          a: '<p><b>Đúc:</b> kim loại ở trạng thái lỏng, rót vào khuôn, tạo được hình dạng phức tạp. <b>Gia công áp lực:</b> kim loại ở trạng thái dẻo, dùng ngoại lực làm biến dạng, thường cho phôi có cơ tính tốt hơn và ít hao kim loại. Cả hai thường tạo ra <b>phôi</b>, sau đó mới gia công cắt gọt.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công nghệ nào dùng ngoại lực làm kim loại biến dạng dẻo để có hình dạng yêu cầu?', o: ['Công nghệ đúc.', 'Công nghệ hàn.', 'Công nghệ gia công áp lực.', 'Công nghệ gia công cắt gọt.'], a: 2, why: 'Gia công áp lực tận dụng tính dẻo của kim loại: cán, kéo, rèn, dập.' },
        { t: 'mc', lv: 1, q: 'Nấu chảy kim loại rồi rót vào khuôn có hình dạng, kích thước của sản phẩm là công nghệ', o: ['gia công cắt gọt.', 'đúc.', 'hàn.', 'luyện kim.'], a: 1, why: 'Đó là định nghĩa của công nghệ đúc; sản phẩm là chi tiết đúc, phôi đúc.' },
        { t: 'mc', lv: 1, q: 'Phương pháp nào sau đây thuộc gia công cắt gọt?', o: ['Rèn.', 'Cán.', 'Tiện.', 'Dập.'], a: 2, why: 'Tiện lấy bớt kim loại dưới dạng phoi nên thuộc gia công cắt gọt; rèn, cán, dập thuộc gia công áp lực.' },
        { t: 'mc', lv: 2, q: 'Công nghệ biến điện năng thành quang năng là', o: ['điện – cơ.', 'điện – quang.', 'sản xuất điện năng.', 'truyền thông không dây.'], a: 1, why: 'Điện – quang: biến điện năng thành ánh sáng, ví dụ đèn sợi đốt, đèn phóng điện, đèn LED.' },
        { t: 'mc', lv: 2, q: 'Động cơ điện là ứng dụng của công nghệ', o: ['điện – quang.', 'truyền thông không dây.', 'điện – cơ.', 'luyện kim.'], a: 2, why: 'Động cơ điện biến điện năng thành cơ năng (chuyển động quay) nên thuộc công nghệ điện – cơ.' },
        { t: 'mc', lv: 3, q: 'Để chế tạo một trục có kích thước chính xác từ phôi thép, người ta thường dùng công nghệ nào để lấy bớt kim loại dưới dạng phoi?', o: ['Gia công cắt gọt.', 'Đúc trong khuôn cát.', 'Gia công áp lực.', 'Luyện kim.'], a: 0, why: 'Muốn đạt kích thước chính xác, ta lấy bớt kim loại bằng gia công cắt gọt (ví dụ tiện).' },
        { t: 'tf', lv: 2, q: 'Xét các công nghệ phổ biến.', it: [
          ['Luyện kim là điều chế kim loại và hợp kim từ quặng hoặc nguyên liệu khác.', 1, 'Đúng. Đó là nội dung của công nghệ luyện kim.'],
          ['Hàn nóng chảy và hàn áp lực đều là các phương pháp hàn.', 1, 'Đúng. Hàn được chia thành hàn nóng chảy và hàn áp lực.'],
          ['Gia công cắt gọt làm kim loại biến dạng dẻo mà không tạo ra phoi.', 0, 'Sai. Gia công cắt gọt lấy bớt kim loại dưới dạng phoi.'],
          ['Wi-Fi, Bluetooth và mạng di động là ví dụ của công nghệ truyền thông không dây.', 1, 'Đúng. Các công nghệ này truyền thông tin không dùng dây dẫn.']
        ] }
      ]
    },
    {
      no: 4, title: 'Một số công nghệ mới',
      aim: 'Học xong bài này em cần: nêu được khái niệm công nghệ mới và đặc điểm, ứng dụng của một số công nghệ mới (công nghệ nano, CAD/CAM/CNC, in 3D, năng lượng tái tạo, trí tuệ nhân tạo, Internet vạn vật, robot thông minh).',
      html: `
<h3>I. Khái quát về công nghệ mới</h3>
<div class="box"><p><b>Công nghệ mới</b> là công nghệ có <b>giải pháp kĩ thuật tiến bộ hơn</b> công nghệ hiện tại trong một lĩnh vực của sản xuất hoặc đời sống.</p></div>

<h3>II. Một số công nghệ mới</h3>
<div class="tbl"><table>
<thead><tr><th>Công nghệ</th><th>Là gì</th><th>Ứng dụng</th></tr></thead>
<tbody>
<tr><td><b>Công nghệ nano</b></td><td>Phân tích, chế tạo và ứng dụng vật liệu, cấu trúc có kích thước cỡ nanomét (1 nm = 10<sup>−9</sup> m)</td><td>Chế tạo vật liệu mới, y học, điện tử</td></tr>
<tr><td><b>CAD/CAM/CNC</b></td><td>Ba khâu nối tiếp: <b>CAD</b> thiết kế (bản vẽ, mô hình) → <b>CAM</b> lập quy trình gia công → <b>CNC</b> máy điều khiển số gia công chi tiết thực tế</td><td>Thiết kế và chế tạo sản phẩm cơ khí</td></tr>
<tr><td><b>In 3D</b></td><td>Tách mô hình 3D thành nhiều lớp 2D rồi xếp chồng từng lớp để tạo vật thể</td><td>Thời trang, y học, cơ khí, thực phẩm, xây dựng, mĩ thuật</td></tr>
<tr><td><b>Năng lượng tái tạo</b></td><td>Sản xuất năng lượng từ nguồn liên tục, gần như vô hạn, ít tác động tiêu cực đến môi trường (mặt trời, gió, nước…)</td><td>Sản xuất điện, sưởi ấm, đun nước nóng</td></tr>
<tr><td><b>Trí tuệ nhân tạo (AI)</b></td><td>Mô phỏng hoạt động trí tuệ của con người bằng máy móc, đặc biệt là hệ thống máy tính</td><td>Y tế, kinh doanh, giáo dục, sản xuất</td></tr>
<tr><td><b>Internet vạn vật (IoT)</b></td><td>Kết nối, thu thập và trao đổi dữ liệu giữa thiết bị, máy móc và con người qua Internet</td><td>Công nghiệp, y tế, tài chính, nhà thông minh</td></tr>
<tr><td><b>Robot thông minh</b></td><td>Robot có "bộ não" là AI, nhận thức, ra quyết định và thực hiện nhiệm vụ linh hoạt hơn robot truyền thống</td><td>Y tế, giáo dục, sản xuất, quân sự, giải trí</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Chuỗi <b>CAD → CAM → CNC</b>: thiết kế trên máy tính, lập quy trình gia công, rồi máy điều khiển số cắt gọt ra chi tiết. <b>AI</b> là "trí tuệ" (phần mềm), <b>robot thông minh</b> là robot có tích hợp AI, <b>IoT</b> là kết nối "vật" với Internet.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Năng lượng tái tạo là nguồn <b>liên tục, gần như vô hạn</b> (mặt trời, gió, nước), khác với than đá, dầu mỏ, khí đốt là nguồn hữu hạn. In 3D <b>cộng thêm</b> vật liệu từng lớp, ngược với gia công cắt gọt là <b>bớt</b> vật liệu.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>So sánh in 3D với gia công cắt gọt: in 3D thường ít phế liệu và tạo được hình dạng phức tạp, rỗng bên trong; nhưng tốc độ thường chậm hơn và độ bền, độ nhẵn bề mặt phụ thuộc vật liệu và máy in. Khi đề hỏi "nên chọn công nghệ nào", hãy xét số lượng sản phẩm, độ phức tạp, vật liệu và chi phí.</div>
`,
      ex: [
        { q: 'Mô tả chuỗi CAD – CAM – CNC khi chế tạo một chi tiết cơ khí.',
          a: '<ol><li><b>CAD:</b> kĩ sư vẽ và thiết kế chi tiết trên máy tính (bản vẽ, mô hình 3D).</li><li><b>CAM:</b> từ mô hình đó, phần mềm lập quy trình gia công (đường chạy dao, chế độ cắt) và xuất chương trình cho máy.</li><li><b>CNC:</b> máy công cụ điều khiển số chạy theo chương trình để gia công ra chi tiết thực tế.</li></ol>' },
        { q: 'Nêu hai ví dụ ứng dụng của Internet vạn vật (IoT) trong đời sống.',
          a: '<p>Ví dụ: ngôi nhà thông minh (đèn, điều hòa, khóa cửa kết nối Internet và điều khiển từ xa bằng điện thoại); thiết bị đeo theo dõi sức khỏe gửi dữ liệu về điện thoại hoặc cho bác sĩ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công nghệ nào tách mô hình 3D thành nhiều lớp 2D rồi xếp chồng từng lớp để tạo vật thể?', o: ['Công nghệ nano.', 'Công nghệ in 3D.', 'Công nghệ CNC.', 'Công nghệ IoT.'], a: 1, why: 'Đó là nguyên lí của công nghệ in 3D: tạo vật thể bằng cách xếp chồng từng lớp vật liệu.' },
        { t: 'mc', lv: 1, q: 'Trong chuỗi CAD/CAM/CNC, CAM có nhiệm vụ', o: ['tạo bản vẽ, mô hình thiết kế.', 'lập quy trình gia công trên máy.', 'trực tiếp cắt gọt ra chi tiết thực tế.', 'đo kiểm sản phẩm sau cùng.'], a: 1, why: 'CAD thiết kế; CAM lập quy trình gia công; CNC là máy điều khiển số gia công chi tiết thực tế.' },
        { t: 'mc', lv: 1, q: 'Nguồn năng lượng nào sau đây là năng lượng tái tạo?', o: ['Than đá.', 'Dầu mỏ.', 'Năng lượng gió.', 'Khí đốt.'], a: 2, why: 'Gió là nguồn liên tục, gần như vô hạn. Than đá, dầu mỏ, khí đốt là nguồn hữu hạn.' },
        { t: 'mc', lv: 2, q: 'Công nghệ mô phỏng hoạt động trí tuệ của con người bằng máy móc, đặc biệt là hệ thống máy tính, gọi là', o: ['Internet vạn vật.', 'Trí tuệ nhân tạo.', 'Công nghệ nano.', 'Công nghệ in 3D.'], a: 1, why: 'Đó là định nghĩa trí tuệ nhân tạo (AI).' },
        { t: 'mc', lv: 2, q: 'Điểm khác nhau chính giữa robot thông minh và robot truyền thống là robot thông minh', o: ['có kích thước nhỏ hơn.', 'chỉ làm việc trong nhà máy.', 'được tích hợp trí tuệ nhân tạo để nhận thức và ra quyết định.', 'không cần nguồn năng lượng.'], a: 2, why: 'Robot thông minh có "bộ não" là AI nên nhận thức, ra quyết định và làm việc linh hoạt hơn.' },
        { t: 'mc', lv: 3, q: 'Một nhà máy muốn kết nối cảm biến, máy móc với nhau và với người quản lí qua Internet để thu thập, trao đổi dữ liệu và giám sát từ xa. Công nghệ phù hợp nhất là', o: ['In 3D.', 'Internet vạn vật (IoT).', 'Công nghệ nano.', 'Đúc áp lực.'], a: 1, why: 'IoT kết nối, thu thập và trao đổi dữ liệu giữa thiết bị, máy móc và con người qua Internet.' },
        { t: 'tf', lv: 2, q: 'Xét các công nghệ mới.', it: [
          ['Công nghệ mới là công nghệ có giải pháp kĩ thuật tiến bộ hơn công nghệ hiện tại trong một lĩnh vực.', 1, 'Đúng. Đó là khái niệm công nghệ mới.'],
          ['Máy CNC là máy gia công được điều khiển bằng chương trình số.', 1, 'Đúng. CNC là điều khiển số bằng máy tính.'],
          ['Năng lượng tái tạo có nguồn hạn chế và gây nhiều ô nhiễm môi trường.', 0, 'Sai. Năng lượng tái tạo có nguồn liên tục, gần như vô hạn và ít tác động tiêu cực đến môi trường.'],
          ['In 3D tạo vật thể bằng cách xếp chồng từng lớp vật liệu theo mô hình 3D.', 1, 'Đúng. Đó là nguyên lí in 3D.']
        ] }
      ]
    },
    {
      no: 5, title: 'Đánh giá công nghệ',
      aim: 'Học xong bài này em cần: nêu được khái niệm và mục đích của đánh giá công nghệ; trình bày được các nhóm tiêu chí đánh giá công nghệ và sản phẩm công nghệ; vận dụng tiêu chí để nhận xét một công nghệ hoặc sản phẩm cụ thể.',
      html: `
<h3>I. Khái quát về đánh giá công nghệ</h3>
<div class="box"><p><b>Đánh giá công nghệ</b> là đưa ra <b>nhận định</b> về công nghệ dựa trên việc <b>phân tích thông tin thu thập được</b> và <b>đối chiếu với các tiêu chí</b> đã đặt ra. Kết quả dùng để quyết định lựa chọn, phát triển hoặc kiểm soát công nghệ.</p></div>
<h4>Mục đích</h4>
<ul>
<li>Phát huy mặt tích cực và hạn chế mặt tiêu cực của công nghệ.</li>
<li>Lựa chọn thiết bị, công nghệ phù hợp.</li>
<li>Chọn công nghệ để áp dụng vào dự án khoa học kĩ thuật.</li>
</ul>

<h3>II. Tiêu chí đánh giá</h3>
<h4>1. Đánh giá công nghệ: bốn nhóm tiêu chí</h4>
<div class="tbl"><table>
<thead><tr><th>Nhóm tiêu chí</th><th>Nội dung thường xét</th><th>Câu hỏi gợi ý</th></tr></thead>
<tbody>
<tr><td><b>Hiệu quả</b></td><td>Năng suất; chất lượng (và tính thẩm mĩ) của sản phẩm</td><td>Làm ra bao nhiêu sản phẩm, tốt đến đâu?</td></tr>
<tr><td><b>Độ tin cậy</b></td><td>Độ chính xác; khả năng hoạt động ổn định</td><td>Có chính xác và chạy ổn định không?</td></tr>
<tr><td><b>Kinh tế</b></td><td>Chi phí đầu tư, chi phí vận hành; lợi nhuận thu được</td><td>Tốn bao nhiêu, lãi bao nhiêu?</td></tr>
<tr><td><b>Môi trường</b></td><td>Tác động của công nghệ đến môi trường</td><td>Có gây ô nhiễm, tốn tài nguyên không?</td></tr>
</tbody></table></div>
<h4>2. Đánh giá sản phẩm công nghệ</h4>
<p>Với một <b>sản phẩm</b> (vật làm ra), các tiêu chí thường dùng là: <b>cấu tạo, tính năng, độ bền, tính thẩm mĩ, giá thành, tác động đến môi trường</b>.</p>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đánh giá <b>công nghệ</b> xét <b>cách làm</b> (quy trình, hệ thống tạo ra sản phẩm) còn đánh giá <b>sản phẩm</b> xét <b>vật được làm ra</b>. Chi phí đầu tư, vận hành là tiêu chí của công nghệ; <b>giá thành</b> là tiêu chí của sản phẩm. Cách gom nhóm tiêu chí có thể khác nhau chút ít giữa các sách, hãy bám sách của em khi làm bài kiểm tra.</div>
<div class="key"><b class="lbl">Ghi nhớ</b>Một công nghệ tốt phải <b>đạt cả bốn nhóm</b>: hiệu quả, độ tin cậy, kinh tế, môi trường. Năng suất cao nhưng thải nhiều chất độc thì vẫn bị đánh giá thấp về môi trường.</div>

<h3>III. Ví dụ vận dụng: so sánh hai công nghệ sản xuất điện</h3>
<div class="tbl"><table>
<thead><tr><th>Tiêu chí</th><th>Nhiệt điện than</th><th>Điện mặt trời</th></tr></thead>
<tbody>
<tr><td><b>Hiệu quả</b></td><td>Công suất lớn, phát được liên tục</td><td>Công suất phụ thuộc cường độ nắng, chủ yếu ban ngày</td></tr>
<tr><td><b>Độ tin cậy</b></td><td>Ổn định hơn, ít phụ thuộc thời tiết</td><td>Phụ thuộc thời tiết, cần lưu trữ hoặc nguồn bổ sung</td></tr>
<tr><td><b>Kinh tế</b></td><td>Phải mua nhiên liệu liên tục</td><td>Vốn đầu tư ban đầu lớn, chi phí vận hành thấp</td></tr>
<tr><td><b>Môi trường</b></td><td>Phát thải CO<sub>2</sub>, bụi</td><td>Gần như không phát thải khi vận hành; cần diện tích đất, phải xử lí tấm pin hết hạn</td></tr>
</tbody></table></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bài đánh giá tự luận nên có bốn bước: (1) nêu công nghệ và mục đích đánh giá; (2) chọn tiêu chí phù hợp; (3) nhận xét từng tiêu chí kèm dẫn chứng cụ thể; (4) kết luận nên hay không nên áp dụng và đề xuất cách cải thiện. Tránh kết luận một chiều khi chỉ xét một tiêu chí.</div>
`,
      ex: [
        { q: 'Phân loại tiêu chí vào nhóm: (a) số sản phẩm làm ra mỗi giờ; (b) chi phí điện năng cho mỗi sản phẩm; (c) sai số kích thước sản phẩm; (d) lượng khí thải ra môi trường.',
          a: '<ul><li>(a) Năng suất: nhóm <b>hiệu quả</b>.</li><li>(b) Chi phí vận hành: nhóm <b>kinh tế</b>.</li><li>(c) Độ chính xác: nhóm <b>độ tin cậy</b>.</li><li>(d) Tác động đến môi trường: nhóm <b>môi trường</b>.</li></ul>' },
        { q: 'Đánh giá ngắn gọn công nghệ in 3D dùng để làm chi tiết nhựa đơn chiếc theo bốn nhóm tiêu chí.',
          a: '<ul><li><b>Hiệu quả:</b> tạo được hình dạng phức tạp, nhưng tốc độ làm một chi tiết thường chậm.</li><li><b>Độ tin cậy:</b> độ chính xác tốt ở mức chi tiết nhỏ nhưng phụ thuộc máy và vật liệu.</li><li><b>Kinh tế:</b> hợp với sản xuất đơn chiếc, loạt nhỏ vì không cần làm khuôn; làm hàng loạt lớn thì kém lợi thế.</li><li><b>Môi trường:</b> ít phế liệu hơn cắt gọt, nhưng cần xử lí nhựa thải.</li></ul><p><b>Kết luận:</b> phù hợp làm mẫu thử, chi tiết riêng lẻ; không phù hợp sản xuất hàng loạt lớn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đánh giá công nghệ là', o: ['đưa ra nhận định về công nghệ dựa trên phân tích thông tin thu thập và đối chiếu với các tiêu chí đã đặt ra.', 'việc mua bán, chuyển giao công nghệ giữa các doanh nghiệp.', 'quá trình nghiên cứu để tạo ra công nghệ mới.', 'việc kiểm tra an toàn lao động trong nhà máy.'], a: 0, why: 'Đánh giá công nghệ là đưa ra nhận định dựa trên thông tin thu thập được và các tiêu chí đã đặt ra.' },
        { t: 'mc', lv: 1, q: 'Năng suất thuộc nhóm tiêu chí đánh giá công nghệ nào?', o: ['Hiệu quả.', 'Độ tin cậy.', 'Kinh tế.', 'Môi trường.'], a: 0, why: 'Năng suất, chất lượng sản phẩm là nội dung của nhóm tiêu chí hiệu quả.' },
        { t: 'mc', lv: 2, q: 'Độ chính xác và khả năng hoạt động ổn định của một công nghệ thuộc nhóm tiêu chí', o: ['hiệu quả.', 'kinh tế.', 'độ tin cậy.', 'môi trường.'], a: 2, why: 'Độ chính xác và tính ổn định là nội dung của nhóm độ tin cậy.' },
        { t: 'mc', lv: 2, q: 'Chi phí đầu tư, chi phí vận hành và lợi nhuận thu được thuộc nhóm tiêu chí', o: ['môi trường.', 'độ tin cậy.', 'hiệu quả.', 'kinh tế.'], a: 3, why: 'Các yếu tố tiền bạc (chi phí, lợi nhuận) thuộc nhóm kinh tế.' },
        { t: 'mc', lv: 2, q: 'Mục đích của đánh giá công nghệ KHÔNG bao gồm', o: ['phát huy mặt tích cực và hạn chế mặt tiêu cực của công nghệ.', 'lựa chọn thiết bị, công nghệ phù hợp.', 'chọn công nghệ để áp dụng vào dự án khoa học kĩ thuật.', 'chứng minh công nghệ nào cũng chỉ có tác động tích cực.'], a: 3, why: 'Đánh giá phải khách quan, xét cả mặt tích cực và tiêu cực; không nhằm chứng minh một chiều.' },
        { t: 'mc', lv: 3, q: 'Một xưởng dùng công nghệ mới làm tăng số sản phẩm mỗi giờ nhưng thải nhiều bụi và nước thải chưa xử lí. Nhận xét đúng khi đánh giá là', o: ['công nghệ tốt về hiệu quả nhưng chưa đạt về môi trường.', 'công nghệ tốt về cả hiệu quả và môi trường.', 'công nghệ chưa đạt về hiệu quả nhưng tốt về môi trường.', 'không cần đánh giá môi trường vì năng suất đã tăng.'], a: 0, why: 'Số sản phẩm mỗi giờ tăng là hiệu quả tốt; bụi và nước thải chưa xử lí là chưa đạt về môi trường.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về đánh giá công nghệ.', it: [
          ['Đánh giá công nghệ giúp lựa chọn công nghệ phù hợp để áp dụng.', 1, 'Đúng. Đó là một mục đích của đánh giá công nghệ.'],
          ['Tác động đến môi trường là một nhóm tiêu chí đánh giá công nghệ.', 1, 'Đúng. Bốn nhóm: hiệu quả, độ tin cậy, kinh tế, môi trường.'],
          ['Chi phí đầu tư thuộc nhóm tiêu chí độ tin cậy.', 0, 'Sai. Chi phí đầu tư thuộc nhóm kinh tế.'],
          ['Một công nghệ có năng suất cao thì chắc chắn tốt về mọi tiêu chí.', 0, 'Sai. Cần xét đủ các nhóm tiêu chí; năng suất cao vẫn có thể gây ô nhiễm hoặc tốn kém.']
        ] }
      ]
    },
    {
      no: 6, title: 'Cách mạng công nghiệp',
      aim: 'Học xong bài này em cần: nêu được khái niệm cách mạng công nghiệp; trình bày được đặc trưng, thành tựu tiêu biểu và tác động của bốn cuộc cách mạng công nghiệp.',
      html: `
<h3>I. Khái quát về cách mạng công nghiệp</h3>
<div class="box"><p><b>Cách mạng công nghiệp</b> là sự thay đổi lớn trong sản xuất nhờ ứng dụng các thành tựu khoa học và công nghệ, làm thay đổi sâu sắc đời sống xã hội. Cho đến nay có <b>bốn</b> cuộc cách mạng công nghiệp.</p></div>
<figure class="fig"><svg viewBox="0 0 720 170" role="img" aria-label="Đường thời gian bốn cuộc cách mạng công nghiệp">
<line x1="40" y1="62" x2="680" y2="62" stroke="#2a0a14" stroke-width="4"/>
<circle cx="100" cy="62" r="15" fill="#ff8fb3" stroke="#2a0a14" stroke-width="3"/><circle cx="280" cy="62" r="15" fill="#ff8fb3" stroke="#2a0a14" stroke-width="3"/><circle cx="460" cy="62" r="15" fill="#ff8fb3" stroke="#2a0a14" stroke-width="3"/><circle cx="640" cy="62" r="15" fill="#ffd166" stroke="#2a0a14" stroke-width="3"/>
<text x="100" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#7a1633">Lần 1</text><text x="280" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#7a1633">Lần 2</text><text x="460" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#7a1633">Lần 3</text><text x="640" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#7a1633">Lần 4</text>
<text x="100" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0a14">Cuối TK XVIII</text><text x="100" y="122" text-anchor="middle" font-size="14" fill="#2a0a14">Hơi nước, cơ giới hóa</text>
<text x="280" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0a14">Cuối TK XIX</text><text x="280" y="122" text-anchor="middle" font-size="14" fill="#2a0a14">Điện, dây chuyền lớn</text>
<text x="460" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0a14">Khoảng thập niên 1970</text><text x="460" y="122" text-anchor="middle" font-size="14" fill="#2a0a14">CNTT, tự động hóa</text>
<text x="640" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#2a0a14">Đầu TK XXI</text><text x="640" y="122" text-anchor="middle" font-size="14" fill="#2a0a14">Công nghệ số, AI, IoT</text>
</svg><figcaption>Mỗi cuộc cách mạng gắn với một bước tiến về nguồn năng lượng hoặc cách điều khiển sản xuất.</figcaption></figure>

<h3>II. Bốn cuộc cách mạng công nghiệp</h3>
<div class="tbl"><table>
<thead><tr><th>Lần</th><th>Thời gian</th><th>Đặc trưng</th><th>Thành tựu tiêu biểu</th><th>Tác động</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td>Cuối thế kỉ XVIII, bắt đầu ở nước Anh</td><td>Năng lượng hơi nước, cơ giới hóa sản xuất</td><td>Máy hơi nước, máy dệt, luyện thép</td><td>Tăng mạnh năng suất; chuyển từ lao động thủ công sang cơ khí</td></tr>
<tr><td class="c"><b>2</b></td><td>Cuối thế kỉ XIX, đầu thế kỉ XX</td><td>Năng lượng điện, sản xuất dây chuyền quy mô lớn</td><td>Nhà máy điện, động cơ đốt trong, ô tô sản xuất hàng loạt</td><td>Mở đầu kỉ nguyên điện khí hóa; hình thành ngành nghề, lực lượng lao động mới</td></tr>
<tr><td class="c"><b>3</b></td><td>Từ khoảng thập niên 1970</td><td>Công nghệ thông tin, máy tính, tự động hóa</td><td>Máy tính, Internet, bộ điều khiển lập trình được, robot công nghiệp</td><td>Năng suất nhảy vọt; tự động hóa; lao động giản đơn có nguy cơ bị máy thay thế</td></tr>
<tr><td class="c"><b>4</b></td><td>Đầu thế kỉ XXI</td><td>Công nghệ số, kết nối và trí tuệ nhân tạo</td><td>AI, Internet vạn vật, dữ liệu lớn, robot thế hệ mới, xe tự lái, vật liệu thông minh</td><td>Thay đổi cách sống, làm việc, sản xuất; hình thành kinh tế số, xã hội số</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Cách nhớ nhanh theo đặc trưng: <b>hơi nước</b> (lần 1) → <b>điện</b> (lần 2) → <b>công nghệ thông tin + tự động hóa</b> (lần 3) → <b>công nghệ số + AI + kết nối vạn vật</b> (lần 4).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Điện khí hóa</b> là của lần <b>thứ hai</b>, không phải lần thứ nhất. Lần thứ ba (máy tính, tự động hóa theo chương trình có sẵn) khác lần thứ tư ở chỗ lần thứ tư nhấn mạnh <b>kết nối vạn vật, dữ liệu lớn và trí tuệ nhân tạo</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Qua các cuộc cách mạng, vai trò của người lao động chuyển từ <b>làm thủ công</b> sang <b>vận hành máy</b> rồi <b>lập trình, giám sát, bảo trì</b> hệ thống tự động. Vì vậy cách mạng công nghiệp lần thứ tư vừa mở ra việc làm mới (CNTT, dữ liệu, tự động hóa) vừa đặt ra yêu cầu <b>học tập suốt đời</b> và chuyển đổi nghề cho người làm công việc giản đơn.</div>
`,
      ex: [
        { q: 'Xếp các thành tựu sau vào đúng cuộc cách mạng công nghiệp: máy dệt chạy bằng hơi nước; dây chuyền lắp ráp ô tô chạy bằng điện; robot công nghiệp chạy theo chương trình lập trình sẵn; xe tự lái dùng trí tuệ nhân tạo.',
          a: '<ul><li>Máy dệt chạy bằng hơi nước: lần <b>1</b>.</li><li>Dây chuyền lắp ráp ô tô chạy bằng điện: lần <b>2</b>.</li><li>Robot công nghiệp chạy theo chương trình lập trình sẵn: lần <b>3</b> (tự động hóa).</li><li>Xe tự lái dùng AI: lần <b>4</b>.</li></ul>' },
        { q: 'Nêu hai cơ hội và hai thách thức của cách mạng công nghiệp lần thứ tư đối với người lao động.',
          a: '<p><b>Cơ hội:</b> xuất hiện nhiều việc làm mới (CNTT, dữ liệu, tự động hóa, bảo trì robot); năng suất cao hơn, dễ học tập và làm việc từ xa.</p><p><b>Thách thức:</b> nhiều công việc giản đơn có thể bị máy thay thế nên phải đào tạo lại; yêu cầu kĩ năng số và tự học liên tục; nguy cơ lộ lọt dữ liệu cá nhân.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cuộc cách mạng công nghiệp lần thứ nhất gắn với nguồn năng lượng nào?', o: ['Điện.', 'Hơi nước.', 'Năng lượng hạt nhân.', 'Năng lượng mặt trời.'], a: 1, why: 'Lần thứ nhất: máy hơi nước và cơ giới hóa sản xuất.' },
        { t: 'mc', lv: 1, q: 'Cuộc cách mạng công nghiệp lần thứ hai có đặc trưng', o: ['dùng năng lượng điện và sản xuất dây chuyền quy mô lớn.', 'dùng máy hơi nước để cơ giới hóa sản xuất.', 'công nghệ thông tin và tự động hóa.', 'trí tuệ nhân tạo và kết nối vạn vật.'], a: 0, why: 'Lần thứ hai: năng lượng điện, dây chuyền sản xuất quy mô lớn, mở đầu kỉ nguyên điện khí hóa.' },
        { t: 'mc', lv: 1, q: 'Máy tính, Internet và tự động hóa sản xuất là thành tựu tiêu biểu của cuộc cách mạng công nghiệp lần thứ', o: ['nhất.', 'hai.', 'ba.', 'tư.'], a: 2, why: 'Lần thứ ba (từ khoảng thập niên 1970) gắn với công nghệ thông tin và tự động hóa.' },
        { t: 'mc', lv: 2, q: 'Trí tuệ nhân tạo, Internet vạn vật và dữ liệu lớn là đặc trưng của cuộc cách mạng công nghiệp lần thứ', o: ['hai.', 'ba.', 'tư.', 'nhất.'], a: 2, why: 'Lần thứ tư dựa trên công nghệ số, kết nối và trí tuệ nhân tạo.' },
        { t: 'mc', lv: 2, q: 'Cuộc cách mạng công nghiệp nào mở đầu kỉ nguyên điện khí hóa?', o: ['Lần thứ nhất.', 'Lần thứ hai.', 'Lần thứ ba.', 'Lần thứ tư.'], a: 1, why: 'Điện năng và dây chuyền sản xuất lớn là đặc trưng của lần thứ hai.' },
        { t: 'mc', lv: 3, q: 'Một nhà máy dùng robot công nghiệp chạy theo chương trình lập trình sẵn, điều khiển bằng máy tính để tự động hóa dây chuyền. Đây là đặc trưng của cuộc cách mạng công nghiệp lần', o: ['thứ nhất.', 'thứ hai.', 'thứ ba.', 'thứ tư.'], a: 2, why: 'Tự động hóa bằng máy tính và công nghệ thông tin là đặc trưng lần thứ ba; lần thứ tư nhấn mạnh AI, kết nối vạn vật và dữ liệu lớn.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về cách mạng công nghiệp.', it: [
          ['Cách mạng công nghiệp lần thứ nhất bắt đầu ở nước Anh.', 1, 'Đúng. Lần thứ nhất bắt đầu ở Anh rồi lan sang các nước khác.'],
          ['Điện năng là đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất.', 0, 'Sai. Lần thứ nhất là hơi nước và cơ giới hóa; điện năng là đặc trưng của lần thứ hai.'],
          ['Cách mạng công nghiệp lần thứ ba gắn với công nghệ thông tin và tự động hóa.', 1, 'Đúng. Đó là đặc trưng của lần thứ ba.'],
          ['Cách mạng công nghiệp lần thứ tư không làm thay đổi cách sống và làm việc của con người.', 0, 'Sai. Lần thứ tư thay đổi sâu sắc cách sống, làm việc và sản xuất; hình thành kinh tế số, xã hội số.']
        ] }
      ]
    },
    {
      no: 7, title: 'Ngành nghề kĩ thuật, công nghệ',
      aim: 'Học xong bài này em cần: nêu được vai trò của ngành nghề kĩ thuật, công nghệ; trình bày được đặc điểm, yêu cầu và thị trường lao động của một số ngành (cơ khí; điện, điện tử và viễn thông); biết cách tìm hiểu để định hướng nghề nghiệp.',
      html: `
<h3>I. Khái quát về ngành nghề kĩ thuật, công nghệ</h3>
<p>Ngành nghề kĩ thuật, công nghệ gồm các ngành thuộc lĩnh vực <b>công nghiệp, nông nghiệp, thủy sản</b>… Vai trò chính:</p>
<ul>
<li>Tạo ra của cải vật chất, phát triển kinh tế.</li>
<li>Tạo ra các dịch vụ phục vụ đời sống, nâng cao chất lượng cuộc sống.</li>
<li>Phục vụ nghiên cứu và liên tục cải tiến sản phẩm.</li>
</ul>

<h3>II. Một số ngành nghề tiêu biểu</h3>
<div class="tbl"><table>
<thead><tr><th>Ngành</th><th>Công việc điển hình</th><th>Yêu cầu</th><th>Nơi làm việc</th></tr></thead>
<tbody>
<tr><td><b>Cơ khí</b></td><td>Thiết kế, chế tạo, vận hành, sửa chữa máy móc, thiết bị cơ khí; chế tạo khuôn mẫu; hàn</td><td>Đọc bản vẽ, lập quy trình công nghệ; vận hành dụng cụ, thiết bị; dùng phần mềm thiết kế, mô phỏng; giải quyết vấn đề kĩ thuật; tự học, sáng tạo</td><td>Trường học, viện nghiên cứu; nhà máy, công ty, cơ sở sản xuất</td></tr>
<tr><td><b>Điện, điện tử và viễn thông</b></td><td>Thiết kế, lắp đặt, vận hành hệ thống điện, điện tử, viễn thông; điều khiển tự động; vận hành nhà máy điện gió, điện mặt trời</td><td>Hiểu thiết bị điện; lập trình thiết bị điều khiển trong sản xuất; dùng phần mềm thiết kế, mô phỏng; tự học, tư duy sáng tạo</td><td>Trường học, viện nghiên cứu, phòng thí nghiệm; công ty điện lực, viễn thông; nhà máy trong khu công nghiệp</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Yêu cầu chung của người làm kĩ thuật, công nghệ: <b>kiến thức nền</b> (toán, lí, vẽ kĩ thuật), <b>kĩ năng thực hành</b>, <b>dùng phần mềm thiết kế và mô phỏng</b>, <b>tự học và sáng tạo</b>, <b>tuân thủ an toàn lao động</b>.</div>

<h3>III. Thị trường lao động và định hướng nghề nghiệp</h3>
<div class="box">
<p>Nhiều công việc giản đơn trong cơ khí dần được <b>máy móc, tự động hóa thay thế</b>, trong khi nhu cầu nhân lực điều khiển, lập trình, bảo trì và nhân lực ngành điện, điện tử, viễn thông có xu hướng <b>tăng</b>.</p>
</div>
<div class="tip"><b class="lbl">Cách định hướng</b>Đối chiếu ba điều: <b>sở thích</b> của em, <b>năng lực</b> (môn học mạnh, kĩ năng thực hành) và <b>nhu cầu thị trường</b> (ngành đang cần nhân lực, nơi làm việc, yêu cầu tuyển dụng). Tìm hiểu qua tài liệu hướng nghiệp, trường nghề, buổi tham quan doanh nghiệp.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi trả lời câu hỏi "chọn ngành nghề", nêu đủ: (1) đặc điểm công việc; (2) phẩm chất, năng lực cần có; (3) cơ hội và thách thức do tự động hóa, trí tuệ nhân tạo; (4) kế hoạch rèn luyện của bản thân (môn học, kĩ năng, hoạt động ngoại khóa).</div>
`,
      ex: [
        { q: 'Một học sinh thích tháo lắp đồ dùng, vẽ kĩ thuật và học tốt toán, lí. Hãy gợi ý nhóm ngành phù hợp và nêu ba yêu cầu cần rèn luyện.',
          a: '<p>Phù hợp với nhóm ngành <b>cơ khí</b> (hoặc điện, điện tử).</p><ol><li>Đọc bản vẽ kĩ thuật và lập quy trình công nghệ.</li><li>Dùng thành thạo phần mềm thiết kế, mô phỏng.</li><li>Rèn kĩ năng thực hành, tuân thủ an toàn lao động và thường xuyên tự học công nghệ mới.</li></ol>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công việc thiết kế, chế tạo, vận hành và sửa chữa máy móc, thiết bị thuộc ngành', o: ['cơ khí.', 'ngân hàng.', 'kế toán.', 'du lịch.'], a: 0, why: 'Đây là đặc điểm công việc của ngành cơ khí.' },
        { t: 'mc', lv: 1, q: 'Vai trò của ngành nghề kĩ thuật, công nghệ KHÔNG gồm', o: ['tạo ra của cải vật chất, phát triển kinh tế.', 'tạo ra các dịch vụ phục vụ đời sống.', 'nâng cao chất lượng cuộc sống.', 'thay thế hoàn toàn con người trong mọi công việc.'], a: 3, why: 'Công nghệ hỗ trợ con người chứ không thay thế hoàn toàn con người trong mọi công việc.' },
        { t: 'mc', lv: 2, q: 'Yêu cầu nào sau đây phù hợp với người làm trong ngành cơ khí?', o: ['Đọc được bản vẽ kĩ thuật và lập được quy trình công nghệ.', 'Chỉ cần biết dùng máy tính văn phòng.', 'Không cần biết sử dụng dụng cụ, thiết bị.', 'Không cần cập nhật công nghệ mới.'], a: 0, why: 'Người làm cơ khí cần đọc bản vẽ, lập quy trình công nghệ, vận hành dụng cụ, thiết bị và dùng phần mềm thiết kế.' },
        { t: 'mc', lv: 2, q: 'Công việc nào sau đây thuộc ngành điện, điện tử và viễn thông?', o: ['Vận hành nhà máy điện gió, điện mặt trời.', 'Chế tạo khuôn mẫu bằng phương pháp đúc.', 'Hàn các kết cấu khung thép.', 'Sửa chữa động cơ đốt trong.'], a: 0, why: 'Vận hành nhà máy điện gió, điện mặt trời là công việc của ngành điện. Các phương án còn lại thuộc cơ khí.' },
        { t: 'mc', lv: 2, q: 'Người làm kĩ thuật, công nghệ cần thường xuyên tự học vì', o: ['công nghệ luôn thay đổi và phát triển.', 'công việc không đòi hỏi kiến thức.', 'mọi công việc đều đã được máy thay thế.', 'bản vẽ kĩ thuật không bao giờ thay đổi.'], a: 0, why: 'Công nghệ phát triển nhanh nên người lao động phải tự học để theo kịp.' },
        { t: 'mc', lv: 3, q: 'Một học sinh muốn làm việc trong lĩnh vực điều khiển, tự động hóa dây chuyền sản xuất. Nhóm kĩ năng cần ưu tiên rèn luyện là', o: ['hiểu thiết bị điện, lập trình thiết bị điều khiển và dùng phần mềm mô phỏng.', 'chỉ rèn kĩ năng bán hàng.', 'chỉ rèn kĩ năng soạn thảo văn bản hành chính.', 'chỉ cần sức khỏe, không cần kiến thức.'], a: 0, why: 'Ngành điện, điện tử cần hiểu thiết bị điện, lập trình thiết bị điều khiển và dùng phần mềm thiết kế, mô phỏng.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về ngành nghề kĩ thuật, công nghệ.', it: [
          ['Ngành nghề kĩ thuật, công nghệ có vai trò tạo ra của cải vật chất và dịch vụ phục vụ đời sống.', 1, 'Đúng. Đó là vai trò của các ngành nghề kĩ thuật, công nghệ.'],
          ['Người làm nghề cơ khí cần đọc được bản vẽ kĩ thuật.', 1, 'Đúng. Đọc bản vẽ là yêu cầu cơ bản của ngành cơ khí.'],
          ['Nhu cầu nhân lực ngành điện, điện tử, viễn thông ngày càng giảm.', 0, 'Sai. Nhu cầu nhân lực của ngành này có xu hướng tăng.'],
          ['Khi chọn ngành nghề, chỉ cần xét sở thích, không cần quan tâm đến thị trường lao động.', 0, 'Sai. Cần xét cả sở thích, năng lực và nhu cầu thị trường lao động.']
        ] }
      ]
    }
  ]
});
