/* Công nghệ 11 · Cơ khí · Chương 1 Giới thiệu chung về cơ khí chế tạo (Bài 1–2). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me), đối chiếu trang giải bài loigiaihay. */
CN.chapter({
  book: 'cn11-ck', ch: 1, title: 'Giới thiệu chung về cơ khí chế tạo',
  lead: 'Cơ khí chế tạo là gì, có vai trò và đặc điểm ra sao; quy trình chế tạo cơ khí 5 bước; bốn nhóm công việc và nghề nghiệp trong lĩnh vực này.',
  lessons: [
    {
      no: 1, title: 'Khái quát về cơ khí chế tạo',
      aim: 'Học xong bài này em cần: nêu được khái niệm, vai trò, đặc điểm của cơ khí chế tạo; kể đúng tên và thứ tự 5 bước cơ bản của quy trình chế tạo cơ khí; vận dụng mô tả quy trình làm ra một sản phẩm cơ khí quen thuộc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cái kìm, bu lông, trục xe máy hay cả dây chuyền robot đều do <b>cơ khí chế tạo</b> làm ra. Đi từ bản vẽ đến sản phẩm thật luôn qua một chuỗi việc: đọc bản vẽ, tạo phôi, gia công, xử lí bề mặt rồi lắp ráp.</div>

<h3>I. Khái niệm, vai trò của cơ khí chế tạo</h3>
<div class="box"><p><b>Cơ khí chế tạo</b> là ngành kĩ thuật – công nghệ sử dụng kiến thức <b>toán học, nguyên lí vật lí và công nghệ vật liệu</b> để nghiên cứu và thực hiện việc <b>thiết kế, chế tạo, vận hành, bảo dưỡng, sửa chữa</b> máy, thiết bị, chi tiết phục vụ sản xuất và đời sống.</p></div>
<p><b>Vai trò:</b></p>
<ul>
<li>Chế tạo công cụ, máy giúp <b>nâng cao năng suất lao động</b>, thay thế lao động thủ công.</li>
<li>Chế tạo đồ dùng, dụng cụ giúp cuộc sống <b>tiện nghi, thú vị</b>, nâng cao chất lượng sống.</li>
<li>Chế tạo thiết bị, máy, công cụ phục vụ <b>nghiên cứu, chinh phục thiên nhiên, vũ trụ</b>.</li>
</ul>

<h3>II. Đặc điểm của cơ khí chế tạo</h3>
<div class="tbl"><table>
<thead><tr><th>Đặc điểm</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Đối tượng lao động</b></td><td>Các <b>vật liệu cơ khí</b>: kim loại, hợp kim, vật liệu phi kim loại và vật liệu khác</td></tr>
<tr><td><b>Công cụ lao động</b></td><td>Máy công cụ và thiết bị gia công: máy tiện, phay, bào, hàn…</td></tr>
<tr><td><b>Hồ sơ kĩ thuật</b></td><td>Sản xuất phải dựa trên <b>bản vẽ kĩ thuật và quy trình gia công</b></td></tr>
<tr><td><b>Phạm vi sản phẩm</b></td><td>Rất phổ biến, có mặt trong mọi lĩnh vực đời sống, xã hội, sản xuất</td></tr>
<tr><td><b>Yêu cầu kĩ thuật</b></td><td>Phần lớn sản phẩm là <b>chi tiết máy</b>, đòi hỏi độ chính xác kích thước và độ bóng bề mặt</td></tr>
</tbody></table></div>

<h3>III. Quy trình chế tạo cơ khí</h3>
<p>Quy trình gồm <b>5 bước cơ bản</b>:</p>
<div class="tbl"><table>
<thead><tr><th class="c">Bước</th><th>Việc làm</th><th>Ví dụ: chế tạo kìm nguội</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Đọc bản vẽ chi tiết</b>, nghiên cứu yêu cầu kĩ thuật</td><td>Xem bản vẽ má kìm: kích thước, vật liệu, độ cứng</td></tr>
<tr><td class="c"><b>2</b></td><td><b>Chế tạo phôi</b> bằng đúc, gia công áp lực hoặc hàn, cắt</td><td>Rèn (dập) thép thành phôi má kìm</td></tr>
<tr><td class="c"><b>3</b></td><td><b>Gia công chi tiết</b> theo quy trình công nghệ, xác định bậc thợ</td><td>Phay, khoan lỗ trục, dũa lưỡi cắt</td></tr>
<tr><td class="c"><b>4</b></td><td><b>Xử lí bề mặt</b> bằng công nghệ thích hợp</td><td>Nhiệt luyện lưỡi cắt, đánh bóng, mạ chống gỉ, bọc nhựa tay cầm</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Lắp ráp và kiểm tra</b> chất lượng theo bản vẽ</td><td>Lắp hai má bằng chốt, thử đóng mở, kiểm tra lưỡi cắt</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>5 bước:</b> Đọc bản vẽ → Chế tạo phôi → Gia công chi tiết → Xử lí bề mặt → Lắp ráp, kiểm tra. <b>Đối tượng lao động</b> là vật liệu cơ khí; <b>công cụ lao động</b> là máy công cụ.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><ul>
<li><b>Phôi</b> chưa phải chi tiết: phôi còn phải gia công mới đạt hình dạng, kích thước yêu cầu.</li>
<li><b>Xử lí bề mặt</b> đứng sau gia công chi tiết và trước lắp ráp.</li>
<li>Đối tượng lao động (vật liệu) khác công cụ lao động (máy, dụng cụ).</li>
</ul></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi trình bày quy trình chế tạo một sản phẩm, hãy gắn mỗi bước với <b>phương pháp cụ thể và lí do chọn</b>: phôi kìm chọn rèn, dập vì cần cơ tính cao; lỗ chốt khoan vì cần tròn và đúng vị trí; lưỡi cắt tôi cứng vì phải chịu mài mòn; bọc nhựa tay cầm để cách điện, cầm êm. Câu trả lời có <b>lí do kĩ thuật</b> luôn hơn câu chỉ liệt kê tên bước.</div>
`,
      ex: [
        { q: 'Lập sơ đồ khối quy trình chế tạo một cái bu lông thép theo 5 bước, mỗi bước ghi một phương pháp có thể dùng.',
          a: '<ol><li>Đọc bản vẽ bu lông: đường kính, chiều dài ren, vật liệu thép.</li><li>Chế tạo phôi: cắt đoạn từ thép tròn hoặc dập nguội tạo đầu bu lông.</li><li>Gia công: tiện thân, cắt hoặc cán ren.</li><li>Xử lí bề mặt: nhiệt luyện (nếu cần), mạ kẽm chống gỉ.</li><li>Kiểm tra bằng thước cặp, dưỡng ren; ghép thử với đai ốc.</li></ol>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cơ khí chế tạo chủ yếu vận dụng kiến thức của', o: ['toán học, nguyên lí vật lí và công nghệ vật liệu.', 'sinh học và hóa học thực phẩm.', 'lịch sử, địa lí và kinh tế.', 'chỉ kinh nghiệm thủ công.'], a: 0, why: 'Cơ khí chế tạo dùng toán, nguyên lí vật lí và công nghệ vật liệu để thiết kế, chế tạo, vận hành, bảo dưỡng, sửa chữa máy, thiết bị.' },
        { t: 'mc', lv: 1, q: 'Đối tượng lao động của ngành cơ khí chế tạo là', o: ['máy tiện, máy phay.', 'bản vẽ kĩ thuật.', 'vật liệu cơ khí.', 'sản phẩm đã bán trên thị trường.'], a: 2, why: 'Đối tượng lao động là vật liệu cơ khí (kim loại, hợp kim, phi kim…); máy tiện, phay là công cụ lao động.' },
        { t: 'mc', lv: 1, q: 'Quy trình chế tạo cơ khí gồm mấy bước cơ bản?', o: ['3 bước.', '5 bước.', '6 bước.', '7 bước.'], a: 1, why: 'Có 5 bước: đọc bản vẽ, chế tạo phôi, gia công chi tiết, xử lí bề mặt, lắp ráp và kiểm tra.' },
        { t: 'mc', lv: 2, q: 'Ngay sau khi đọc bản vẽ chi tiết và nghiên cứu yêu cầu kĩ thuật, bước tiếp theo là', o: ['lắp ráp sản phẩm.', 'xử lí bề mặt.', 'gia công chi tiết.', 'chế tạo phôi.'], a: 3, why: 'Bước 2 là chế tạo phôi bằng đúc, gia công áp lực hoặc hàn, cắt.' },
        { t: 'mc', lv: 3, q: 'Sau khi phay, một lưỡi cắt được tôi cứng rồi mạ chống gỉ. Hai việc này thuộc bước', o: ['chế tạo phôi.', 'gia công chi tiết.', 'xử lí bề mặt.', 'lắp ráp và kiểm tra.'], a: 2, why: 'Tôi cứng, mạ là xử lí bề mặt bằng công nghệ thích hợp (bước 4).' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về cơ khí chế tạo.', it: [
          ['Cơ khí chế tạo giúp thay thế lao động thủ công và nâng cao năng suất lao động.', 1, 'Đúng. Đây là một vai trò của cơ khí chế tạo.'],
          ['Sản xuất trong cơ khí chế tạo không cần bản vẽ kĩ thuật.', 0, 'Sai. Sản xuất phải dựa trên hồ sơ kĩ thuật gồm bản vẽ và quy trình gia công.'],
          ['Phần lớn sản phẩm của ngành là các chi tiết máy, đòi hỏi độ chính xác và độ bóng bề mặt.', 1, 'Đúng. Đó là một đặc điểm của ngành.'],
          ['Lắp ráp và kiểm tra chất lượng là bước đầu tiên của quy trình.', 0, 'Sai. Đó là bước cuối (bước 5).']
        ] }
      ]
    },
    {
      no: 2, title: 'Ngành nghề trong lĩnh vực cơ khí chế tạo',
      aim: 'Học xong bài này em cần: kể được bốn nhóm công việc trong lĩnh vực cơ khí chế tạo, nêu nội dung công việc, yêu cầu đối với người làm và nghề tương ứng; tự đánh giá sự phù hợp của bản thân với các nghề này.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một chiếc máy ra đời qua bốn nhóm người: người <b>thiết kế</b>, người <b>gia công</b>, người <b>lắp ráp</b> và người <b>bảo dưỡng, sửa chữa</b>. Mỗi nhóm cần kiến thức, kĩ năng khác nhau.</div>

<h3>I. Thiết kế sản phẩm cơ khí</h3>
<ul>
<li>Nghiên cứu, ứng dụng toán học, khoa học và kĩ thuật để tạo ra sản phẩm đạt <b>yêu cầu kinh tế – kĩ thuật</b> (ví dụ thiết kế trục của hộp giảm tốc).</li>
<li>Phải lập kế hoạch, dùng phần mềm như <b>SolidWorks, AutoCAD</b> để lên phương án, hoàn thiện bản vẽ gia công.</li>
<li>Yêu cầu: kiến thức chuyên sâu về tính toán thiết kế, gia công, quy trình sản xuất; dùng thành thạo phần mềm, sáng tạo, tư duy nhanh nhạy.</li>
</ul>

<h3>II. Gia công cơ khí</h3>
<ul>
<li>Là quá trình chế tạo sản phẩm bằng nhiều phương pháp: <b>đúc, hàn, rèn, khoan, tiện, phay, cắt laser</b>…</li>
<li>Công việc: thiết lập chế độ làm việc và vận hành máy công cụ (tiện, phay, bào, khoan, mài), theo dõi để phát hiện lỗi và điều chỉnh, dùng dụng cụ đo kiểm bảo đảm yêu cầu kĩ thuật, năng suất, an toàn.</li>
<li>Yêu cầu: dùng được máy công cụ thông dụng và <b>máy CNC</b>, chọn dụng cụ cắt, dụng cụ đo, đồ gá; sức khỏe tốt, cẩn thận, bình tĩnh, phản ứng nhanh, sáng tạo, biết hợp tác.</li>
</ul>

<h3>III. Lắp ráp sản phẩm cơ khí</h3>
<ul>
<li><b>Lắp ráp là giai đoạn cuối</b> của quá trình sản xuất: tổ hợp các chi tiết thành sản phẩm hoàn chỉnh.</li>
<li>Người làm phải dựa trên <b>bản vẽ lắp</b> để lập quy trình lắp hợp lí, bảo đảm yêu cầu kĩ thuật và tăng năng suất.</li>
</ul>

<h3>IV. Bảo dưỡng, sửa chữa thiết bị cơ khí</h3>
<ul>
<li>Kiểm tra tình trạng và khả năng làm việc của máy định kì, phát hiện lỗi; bảo trì, khắc phục hư hỏng; đề xuất phương án cải thiện; lập kế hoạch, quy trình tháo lắp, sửa chữa.</li>
<li>Yêu cầu: hiểu nguyên lí hoạt động, kiến thức chuyên sâu về thiết bị; sức khỏe tốt, kĩ năng giao tiếp; được đào tạo phù hợp và tuân thủ nội quy lao động.</li>
</ul>

<h3>V. Bảng tổng hợp nghề và nơi làm việc</h3>
<div class="tbl"><table>
<thead><tr><th>Nhóm công việc</th><th>Nghề tiêu biểu</th><th>Nơi làm việc</th><th>Ngành đào tạo</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế</b></td><td>Kĩ sư kĩ thuật cơ khí, kĩ sư cơ điện tử</td><td>Phòng kĩ thuật của doanh nghiệp cơ khí</td><td>Công nghệ kĩ thuật cơ khí, chế tạo máy, cơ điện tử, kĩ thuật nhiệt</td></tr>
<tr><td><b>Gia công</b></td><td>Thợ cắt gọt kim loại, thợ hàn, thợ rèn dập</td><td>Phân xưởng sản xuất phụ tùng ô tô, xe máy, đóng tàu</td><td>Cắt gọt kim loại, vận hành máy công cụ</td></tr>
<tr><td><b>Lắp ráp</b></td><td>Kĩ sư, kĩ thuật viên cơ khí, kĩ thuật viên máy, công cụ</td><td>Phân xưởng lắp ráp của nhà máy cơ khí, ô tô, xe máy</td><td>Công nghệ kĩ thuật cơ khí, chế tạo máy, hàn…</td></tr>
<tr><td><b>Bảo dưỡng, sửa chữa</b></td><td>Kĩ sư, kĩ thuật viên cơ khí, máy, công cụ</td><td>Nhà máy, xưởng dịch vụ sửa chữa</td><td>Kĩ thuật cơ khí, kĩ thuật nhiệt, cơ điện tử</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Bốn nhóm công việc: <b>thiết kế – gia công – lắp ráp – bảo dưỡng, sửa chữa</b>. Thiết kế gắn với phần mềm CAD và bản vẽ; lắp ráp dựa trên <b>bản vẽ lắp</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đừng gán <b>thợ hàn, thợ cắt gọt</b> vào nhóm thiết kế: đó là nhóm <b>gia công</b>. Lập quy trình lắp từ bản vẽ lắp thuộc nhóm <b>lắp ráp</b>, còn kiểm tra định kì máy đang dùng thuộc nhóm <b>bảo dưỡng, sửa chữa</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Công nghiệp 4.0 làm các nghề cơ khí <b>giao thoa với tin học và điều khiển</b>: thợ gia công lập trình và giám sát máy CNC, robot; người bảo dưỡng đọc dữ liệu cảm biến để <b>bảo trì dự đoán</b> (sửa trước khi hỏng). Khi trả lời câu hỏi định hướng nghề, hãy nêu cả yêu cầu mới này bên cạnh yêu cầu truyền thống (sức khỏe, cẩn thận, tuân thủ an toàn).</div>
`,
      ex: [
        { q: 'Bạn An khéo tay, cẩn thận, thích vận hành máy và có sức khỏe tốt nhưng không thích ngồi lâu trước máy tính để vẽ. Nhóm công việc nào phù hợp nhất? Vì sao?',
          a: '<p>Nhóm <b>gia công cơ khí</b> (hoặc bảo dưỡng, sửa chữa): đòi hỏi vận hành máy công cụ, cẩn thận, bình tĩnh, sức khỏe tốt; nhóm thiết kế thiên về phần mềm và tính toán nên ít phù hợp hơn. Lưu ý máy CNC vẫn cần làm quen với lập trình.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công việc sử dụng phần mềm như SolidWorks, AutoCAD để lên phương án và hoàn thiện bản vẽ gia công thuộc nhóm', o: ['thiết kế sản phẩm cơ khí.', 'lắp ráp sản phẩm cơ khí.', 'bảo dưỡng, sửa chữa.', 'vận chuyển sản phẩm.'], a: 0, why: 'Thiết kế sản phẩm cơ khí dùng phần mềm thiết kế để lập phương án và bản vẽ.' },
        { t: 'mc', lv: 1, q: 'Giai đoạn cuối cùng của quá trình sản xuất, tổ hợp các chi tiết thành sản phẩm hoàn chỉnh là', o: ['thiết kế.', 'gia công phôi.', 'lắp ráp.', 'bảo dưỡng.'], a: 2, why: 'Lắp ráp là giai đoạn cuối của sản xuất.' },
        { t: 'mc', lv: 2, q: 'Nghề nào sau đây thuộc nhóm gia công cơ khí?', o: ['Kĩ sư thiết kế phần mềm.', 'Thợ hàn.', 'Nhân viên bán hàng.', 'Kiến trúc sư cảnh quan.'], a: 1, why: 'Thợ hàn, thợ cắt gọt kim loại, thợ rèn dập thuộc nhóm gia công cơ khí.' },
        { t: 'mc', lv: 2, q: 'Quy trình lắp ráp sản phẩm cơ khí được xây dựng chủ yếu dựa trên', o: ['bản vẽ nhà.', 'bảng giá vật liệu.', 'sơ đồ điện gia đình.', 'bản vẽ lắp.'], a: 3, why: 'Người lắp ráp dựa trên bản vẽ lắp để thiết kế quy trình lắp hợp lí.' },
        { t: 'mc', lv: 3, q: 'Kĩ thuật viên định kì kiểm tra máy tiện, phát hiện ổ trục kêu và lập kế hoạch tháo thay. Công việc này thuộc nhóm', o: ['thiết kế.', 'bảo dưỡng, sửa chữa thiết bị cơ khí.', 'chế tạo phôi.', 'lắp ráp sản phẩm mới.'], a: 1, why: 'Kiểm tra định kì, phát hiện lỗi, lập kế hoạch tháo lắp, sửa chữa thuộc bảo dưỡng, sửa chữa.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về ngành nghề cơ khí chế tạo.', it: [
          ['Gia công cơ khí có thể dùng nhiều phương pháp như đúc, hàn, rèn, tiện, phay, cắt laser.', 1, 'Đúng.'],
          ['Người gia công trên máy công cụ không cần quan sát hoạt động của máy.', 0, 'Sai. Phải quan sát để phát hiện lỗi và điều chỉnh.'],
          ['Lắp ráp sản phẩm cơ khí thường được thực hiện ở phân xưởng lắp ráp của nhà máy.', 1, 'Đúng.'],
          ['Bảo dưỡng, sửa chữa thiết bị không đòi hỏi hiểu nguyên lí hoạt động của thiết bị.', 0, 'Sai. Cần hiểu nguyên lí hoạt động và kiến thức chuyên sâu.']
        ] }
      ]
    }
  ]
});
