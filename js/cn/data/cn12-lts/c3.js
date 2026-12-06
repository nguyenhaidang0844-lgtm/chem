/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 3 Bảo vệ và khai thác tài nguyên rừng bền vững (Bài 6–7). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Số liệu thực trạng trồng rừng theo trang tóm tắt, cần đối chiếu SGK.
   Phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 3, title: 'Bảo vệ và khai thác tài nguyên rừng bền vững',
  lead: 'Ý nghĩa, nhiệm vụ và thực trạng bảo vệ, khai thác rừng; sáu nhóm biện pháp bảo vệ rừng; khai thác trắng, khai thác dần, khai thác chọn.',
  lessons: [
    {
      no: 6, title: 'Ý nghĩa, nhiệm vụ, thực trạng của việc bảo vệ và khai thác rừng',
      aim: 'Học xong bài này em cần: nêu ý nghĩa của bảo vệ, khai thác rừng bền vững; phân biệt nhiệm vụ của toàn dân, chủ rừng, Uỷ ban nhân dân; đánh giá thực trạng ở nước ta.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Giữ rừng không phải việc riêng của kiểm lâm: <b>người dân, chủ rừng và chính quyền</b> mỗi bên một phần việc; còn khai thác thì phải <b>lấy có chừng, trồng lại ngay</b>.</div>

<h3>I. Ý nghĩa</h3>
<ul>
<li>Bảo vệ rừng là bảo vệ môi trường sống của nhiều loài thực vật, động vật rừng, trong đó có loài quý hiếm.</li>
<li>Bảo vệ <b>đa dạng sinh học</b>, bảo tồn <b>nguồn gene</b> quý.</li>
<li>Duy trì diện tích rừng, <b>điều hoà không khí</b>, giảm ô nhiễm, bảo vệ <b>nguồn nước</b>, hạn chế <b>lũ lụt, sạt lở</b>.</li>
</ul>

<h3>II. Nhiệm vụ</h3>
<p>Bảo vệ rừng cấp thiết vì suy thoái rừng góp phần gây khí hậu bất thường, suy giảm tầng ozone, đa dạng sinh học và đất canh tác.</p>
<div class="tbl"><table>
<thead><tr><th>Chủ thể</th><th>Nhiệm vụ bảo vệ rừng</th></tr></thead>
<tbody>
<tr><td><b>Toàn dân</b> (tổ chức, hộ, cá nhân)</td><td>Chấp hành Luật Lâm nghiệp và luật liên quan; <b>báo kịp thời</b> cháy rừng, sinh vật gây hại, hành vi vi phạm; chấp hành <b>huy động</b> người, phương tiện khi cháy</td></tr>
<tr><td><b>Chủ rừng</b></td><td>Bảo vệ rừng của mình; lập, thực hiện <b>phương án</b> bảo vệ hệ sinh thái; chống chặt phá, săn bắt trái phép; <b>phòng cháy chữa cháy</b>; phòng trừ sinh vật gây hại</td></tr>
<tr><td><b>Uỷ ban nhân dân các cấp</b></td><td><b>Tuyên truyền</b> pháp luật; tổ chức, chỉ đạo chữa cháy, trừ sinh vật hại, ngăn hành vi phá rừng; <b>kiểm tra, thanh tra, xử phạt</b></td></tr>
</tbody></table></div>
<p><b>Khai thác rừng bền vững</b>: đúng pháp luật, đúng chiến lược, quy hoạch; <b>hài hoà</b> lợi ích kinh tế với phòng hộ, môi trường, bảo tồn; sau khai thác <b>trồng lại ngay trong vụ kế tiếp hoặc tái sinh rừng</b>.</p>

<h3>III. Thực trạng ở nước ta</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Trồng, chăm sóc</th><th>Bảo vệ, khai thác</th></tr></thead>
<tbody>
<tr><td><b>Tích cực</b></td><td>Trồng một tỉ cây xanh 2021–2025 đạt nhiều kết quả; nhiều chính sách; diện tích rừng tăng</td><td>Ý thức tuân thủ tăng; cháy, phá rừng giảm; buôn bán loài hoang dã dần được kiểm soát; thêm khu bảo tồn, vườn quốc gia; chú trọng chứng chỉ quản lí rừng bền vững</td></tr>
<tr><td><b>Hạn chế</b></td><td>Chưa đạt nhiều chỉ tiêu diện tích; thiên về rừng kinh tế gỗ ngắn ngày, chưa ưu tiên phòng hộ, đặc dụng</td><td>Diện tích rừng thiệt hại do cháy, khai thác trái phép (2011–2022) có giảm nhưng <b>còn cao</b></td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 122" role="img" aria-label="So sánh mục tiêu và thực hiện: trồng rừng đạt khoảng 0,23 trên mục tiêu 0,3 triệu ha mỗi năm; cây phân tán đạt khoảng 55 trên mục tiêu 200 triệu cây mỗi năm">
<g font-size="11" font-weight="800" fill="#2a0a14"><text x="4" y="14">Trồng rừng (triệu ha/năm)</text><text x="4" y="76">Cây phân tán (triệu cây/năm)</text></g>
<g stroke="#2a0a14" stroke-width="1.5"><rect x="4" y="20" width="250" height="15" fill="#ffe6ee"/><rect x="4" y="39" width="192" height="15" fill="#9b1c40"/><rect x="4" y="82" width="250" height="15" fill="#ffe6ee"/><rect x="4" y="101" width="69" height="15" fill="#9b1c40"/></g>
<g font-size="11" font-weight="700" fill="#2a0a14"><text x="260" y="32">0,3 (mục tiêu)</text><text x="202" y="51">đạt 0,23</text><text x="260" y="94">200 (mục tiêu)</text><text x="79" y="113">đạt 55</text></g>
</svg></figure>
<p>Ngoài ra, rừng trồng mới đạt trên 0,78 triệu ha (2006–2010) và trên 1,23 triệu ha (2011–2019), đều thấp hơn kế hoạch đặt ra.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Toàn dân: <b>chấp hành, báo tin, hỗ trợ chữa cháy</b>. Chủ rừng: <b>giữ rừng của mình</b>. UBND: <b>tuyên truyền, chỉ đạo, thanh tra</b>. Khai thác: <b>đúng luật, hài hoà, trồng lại ngay</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Xử phạt vi phạm</b> là việc của cơ quan nhà nước (UBND), không phải của chủ rừng hay người dân.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Chứng chỉ quản lí rừng bền vững</b> (FSC; hệ thống VFCS được PEFC công nhận) xác nhận gỗ khai thác hợp pháp, bền vững, giúp vào thị trường khó tính và bán giá cao hơn: kinh tế trở thành động lực giữ rừng.</div>
`,
      ex: [
        { q: 'Một hộ nhận khoán rừng thấy người lạ đặt bẫy thú trong rừng của mình. Hộ cần làm gì?',
          a: '<p>Với vai trò chủ rừng: ngăn chặn trong khả năng an toàn, tháo bẫy, ghi nhận bằng chứng và <b>báo ngay</b> cơ quan kiểm lâm, UBND xã; tăng tuần tra, dựng biển cấm. Không tự ý xử phạt hay hành hung người vi phạm.</p>' },
        { q: 'Vì sao quy định phải trồng lại rừng ngay trong vụ kế tiếp sau khai thác?',
          a: '<p>Để đất không bị bỏ trống lâu, tránh xói mòn, rửa trôi, mất độ phì, cỏ dại lấn chiếm; sớm khôi phục chức năng phòng hộ, giữ diện tích rừng và duy trì nguồn nguyên liệu lâu dài.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ý nghĩa của bảo vệ rừng là', o: ['bảo vệ đa dạng sinh học, bảo tồn nguồn gene quý.', 'làm tăng khí nhà kính.', 'làm đất bị rửa trôi nhanh hơn.', 'thu hẹp nơi sống của động vật rừng.'], a: 0, why: 'Rừng là nơi sống của nhiều loài.' },
        { t: 'mc', lv: 1, q: 'Khi phát hiện cháy rừng, người dân cần', o: ['bỏ đi, không báo cho ai.', 'đợi đám cháy tự tắt.', 'báo kịp thời cho cơ quan có thẩm quyền hoặc chủ rừng.', 'chỉ quay phim đăng lên mạng.'], a: 2, why: 'Báo sớm để huy động chữa cháy.' },
        { t: 'mc', lv: 2, q: 'Nhiệm vụ thuộc Uỷ ban nhân dân các cấp là', o: ['chỉ bảo vệ diện tích rừng của riêng mình.', 'kiểm tra, thanh tra, xử phạt vi phạm hành chính về bảo vệ rừng.', 'tổ chức khai thác trắng rừng phòng hộ.', 'thay mọi hộ dân canh tác nương rẫy.'], a: 1, why: 'Cơ quan quản lí nhà nước.' },
        { t: 'mc', lv: 2, q: 'Sau khi khai thác rừng, yêu cầu để bảo đảm bền vững là', o: ['bỏ đất trống nhiều năm cho đất nghỉ.', 'chuyển ngay sang đất ở.', 'đốt sạch thực bì rồi bỏ hoang.', 'trồng lại ngay trong vụ trồng kế tiếp hoặc tái sinh rừng.'], a: 3, why: 'Phục hồi rừng kịp thời.' },
        { t: 'mc', lv: 2, q: 'Một hạn chế trong trồng rừng ở nước ta được nêu là', o: ['chưa ưu tiên trồng rừng phòng hộ, rừng đặc dụng.', 'không trồng rừng kinh tế nào.', 'vượt rất xa mục tiêu trồng cây phân tán.', 'diện tích rừng không hề tăng ở đâu.'], a: 0, why: 'Chủ yếu trồng gỗ ngắn ngày.' },
        { t: 'mc', lv: 3, q: 'Một doanh nghiệp được giao rừng nhưng không lập phương án phòng cháy, để rừng bị chặt phá. Doanh nghiệp đã không làm tròn nhiệm vụ của', o: ['khách tham quan.', 'Uỷ ban nhân dân.', 'chủ rừng.', 'người tiêu dùng gỗ.'], a: 2, why: 'Bên được giao rừng là chủ rừng.' },
        { t: 'tf', lv: 2, q: 'Xét bảo vệ và khai thác rừng.', it: [
          ['Bảo vệ rừng góp phần hạn chế lũ lụt, sạt lở đất.', 1, 'Đúng.'],
          ['Khai thác rừng bền vững chỉ cần chú trọng lợi ích kinh tế.', 0, 'Sai. Phải hài hoà với phòng hộ, môi trường, bảo tồn.'],
          ['Khi cháy rừng, người dân phải chấp hành sự huy động của cơ quan có thẩm quyền.', 1, 'Đúng.'],
          ['Thiệt hại rừng giai đoạn 2011–2022 đã hết hẳn.', 0, 'Sai. Có giảm nhưng còn ở mức cao.']
        ] }
      ]
    },
    {
      no: 7, title: 'Biện pháp bảo vệ và khai thác tài nguyên rừng',
      aim: 'Học xong bài này em cần: trình bày các biện pháp bảo vệ tài nguyên rừng; phân biệt khai thác trắng, khai thác dần, khai thác chọn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Giữ rừng bằng <b>ý thức, trồng cây, ngăn phá, chống cháy, khu bảo tồn và luật</b>; lấy gỗ bằng một trong ba cách: <b>chặt hết một lần, chặt hết dần, chỉ chọn cây già</b>.</div>

<h3>I. Biện pháp bảo vệ tài nguyên rừng</h3>
<div class="tbl"><table>
<thead><tr><th>Biện pháp</th><th>Nội dung chính</th></tr></thead>
<tbody>
<tr><td><b>Nâng cao ý thức</b></td><td>Tuyên truyền giá trị rừng với biến đổi khí hậu, kinh tế, xã hội, quốc phòng; giáo dục chấp hành luật lâm nghiệp</td></tr>
<tr><td><b>Trồng cây</b></td><td>Trồng rừng, cây xanh đô thị và nông thôn: trường học, bệnh viện, nhà máy, vỉa hè, công viên, vườn nhà, ven đường, ven sông</td></tr>
<tr><td><b>Ngăn chặn hành vi phá rừng</b></td><td>Nghiêm cấm; tuần tra, giám sát; làm hàng rào, phòng trừ sinh vật hại</td></tr>
<tr><td><b>Phòng chống cháy rừng</b></td><td>Tuân thủ luật; tập huấn, kiểm tra; biển báo nơi nguy cơ cao; chuẩn bị phương tiện, dụng cụ</td></tr>
<tr><td><b>Khu bảo tồn thiên nhiên</b></td><td>Vườn quốc gia, khu dự trữ thiên nhiên, khu bảo tồn loài – sinh cảnh, khu bảo vệ cảnh quan: giữ hệ sinh thái nguyên vẹn, đa dạng sinh học, nguồn gene quý; giáo dục, nghiên cứu</td></tr>
<tr><td><b>Chính sách, pháp luật</b></td><td>Đầu tư cho rừng đặc dụng, phòng hộ; lực lượng chữa cháy chuyên ngành; hỗ trợ làm giàu rừng tự nhiên nghèo, trồng gỗ lớn, gỗ quý, đặc sản; khuyến khích nhận đất trống, đồi trọc để trồng rừng</td></tr>
</tbody></table></div>

<h3>II. Phương thức khai thác</h3>
<figure class="fig"><svg viewBox="0 0 360 138" role="img" aria-label="Ba phương thức khai thác rừng: khai thác trắng chặt hết trong một mùa rồi trồng lại; khai thác dần chặt hết qua nhiều mùa; khai thác chọn chỉ chặt cây thành thục, hai cách sau phục hồi nhờ tái sinh tự nhiên">
<g stroke="#2a0a14" stroke-width="1.5"><path d="M4 80 H112"/><path d="M126 80 H234"/><path d="M248 80 H356"/></g>
<g fill="#c8301a" stroke="#2a0a14" stroke-width="1"><rect x="14" y="72" width="8" height="8"/><rect x="34" y="72" width="8" height="8"/><rect x="54" y="72" width="8" height="8"/><rect x="74" y="72" width="8" height="8"/><rect x="94" y="72" width="8" height="8"/><rect x="136" y="72" width="8" height="8"/><rect x="156" y="72" width="8" height="8"/><rect x="176" y="72" width="8" height="8"/><rect x="278" y="72" width="8" height="8"/><rect x="318" y="72" width="8" height="8"/></g>
<g fill="#9b1c40" stroke="#2a0a14" stroke-width="1"><path d="M191 74 L200 38 L209 74 Z"/><path d="M211 74 L220 40 L229 74 Z"/><path d="M253 74 L262 48 L271 74 Z"/><path d="M294 74 L302 50 L310 74 Z"/><path d="M335 74 L342 52 L349 74 Z"/></g>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="58" y="16">Khai thác trắng</text><text x="180" y="16">Khai thác dần</text><text x="302" y="16">Khai thác chọn</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="58" y="98">chặt hết, 1 mùa</text><text x="180" y="98">chặt hết, nhiều mùa</text><text x="302" y="98">chặt cây thành thục</text><text x="58" y="126">→ trồng lại rừng</text><text x="180" y="126">→ tự tái sinh</text><text x="302" y="126">→ tự tái sinh</text></g>
</svg><figcaption>Ô đỏ là gốc cây đã chặt.</figcaption></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Phương thức</th><th>Cách chặt</th><th>Phục hồi</th></tr></thead>
<tbody>
<tr><td><b>Khai thác trắng</b></td><td>Toàn bộ cây trong khu vực, <b>một mùa</b></td><td>Trồng rừng</td></tr>
<tr><td><b>Khai thác dần</b></td><td>Toàn bộ cây, qua <b>nhiều mùa</b>, kéo dài</td><td>Tái sinh tự nhiên</td></tr>
<tr><td><b>Khai thác chọn</b></td><td>Chọn cây <b>thành thục</b>, giữ cây non, cây khoẻ, phẩm chất tốt</td><td>Tái sinh tự nhiên</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Bảo vệ: <b>ý thức, trồng cây, ngăn phá, chống cháy, khu bảo tồn, chính sách</b>. Khai thác <b>trắng → trồng lại</b>; <b>dần, chọn → tái sinh tự nhiên</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Khai thác <b>dần</b> cuối cùng vẫn chặt <b>hết</b> cây (chỉ khác là làm nhiều đợt); khai thác <b>chọn</b> mới luôn để lại rừng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khai thác trắng làm mất tán đột ngột nên dễ gây <b>xói mòn, lũ quét</b> trên đất dốc; chủ yếu hợp rừng trồng sản xuất nơi ít dốc, còn rừng tự nhiên, rừng phòng hộ ưu tiên khai thác chọn.</div>
`,
      ex: [
        { q: 'So sánh khai thác trắng và khai thác chọn về tác động môi trường, chi phí phục hồi.',
          a: '<p><b>Trắng</b>: thu gỗ nhanh, tổ chức đơn giản nhưng mất tán, xói mòn, tốn công trồng lại. <b>Chọn</b>: giữ tán rừng, ít tác động, phục hồi nhờ tái sinh tự nhiên, nhưng khai thác khó, năng suất mỗi lần thấp.</p>' },
        { q: 'Đề xuất ba việc học sinh có thể làm để góp phần bảo vệ rừng.',
          a: '<p>Tuyên truyền trong gia đình, trường lớp; trồng và chăm cây xanh; không mua sản phẩm từ động vật, gỗ quý trái phép; không mang lửa bất cẩn vào rừng; báo người lớn, kiểm lâm khi thấy cháy hoặc phá rừng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khai thác trắng là', o: ['chặt toàn bộ cây ở một khu vực trong một mùa khai thác.', 'chỉ chặt những cây thành thục.', 'chặt toàn bộ cây qua nhiều mùa.', 'chỉ tỉa cành, không chặt cây.'], a: 0, why: 'Chặt hết một lần.' },
        { t: 'mc', lv: 1, q: 'Sau khai thác trắng, rừng được phục hồi chủ yếu bằng', o: ['chờ cây mẹ tái sinh.', 'trồng rừng.', 'chăn thả gia súc.', 'bỏ hoang.'], a: 1, why: 'Không còn cây mẹ trên khu khai thác.' },
        { t: 'mc', lv: 2, q: 'Phương thức giữ lại cây non, cây phẩm chất tốt, chỉ chặt cây thành thục là', o: ['khai thác trắng.', 'khai thác dần.', 'khai thác chọn.', 'phát rừng làm rẫy.'], a: 2, why: 'Chọn cây đạt tuổi thành thục.' },
        { t: 'mc', lv: 2, q: 'Đối tượng <b>không</b> thuộc hệ thống khu bảo tồn thiên nhiên là', o: ['vườn quốc gia.', 'khu dự trữ thiên nhiên.', 'khu bảo tồn loài – sinh cảnh.', 'khu công nghiệp tập trung.'], a: 3, why: 'Khu công nghiệp không phải khu bảo tồn.' },
        { t: 'mc', lv: 2, q: 'Biện pháp phòng chống cháy rừng phù hợp là', o: ['đốt dọn nương sát bìa rừng mùa khô.', 'đặt biển báo nơi nguy cơ cao, tập huấn, chuẩn bị phương tiện.', 'thả gia súc tự do trong rừng.', 'khai thác trắng toàn bộ rừng phòng hộ.'], a: 1, why: 'Phòng trước, sẵn sàng chữa.' },
        { t: 'mc', lv: 3, q: 'Muốn thu một phần gỗ ở rừng phòng hộ đầu nguồn mà vẫn giữ được chức năng phòng hộ, nên chọn', o: ['khai thác trắng cả sườn đồi.', 'đốt rồi thu gỗ.', 'khai thác trắng nhiều lô lớn cùng lúc.', 'khai thác chọn theo quy định.'], a: 3, why: 'Giữ tán rừng.' },
        { t: 'tf', lv: 2, q: 'Xét biện pháp bảo vệ và khai thác rừng.', it: [
          ['Khai thác dần chặt hết cây trong khu vực nhưng kéo dài qua nhiều mùa.', 1, 'Đúng.'],
          ['Khai thác chọn phục hồi nhờ tái sinh tự nhiên.', 1, 'Đúng.'],
          ['Trồng cây ở trường học, vỉa hè không liên quan đến bảo vệ môi trường.', 0, 'Sai. Đó là biện pháp trồng cây xanh.'],
          ['Nhà nước có chính sách đầu tư cho rừng đặc dụng, rừng phòng hộ.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
