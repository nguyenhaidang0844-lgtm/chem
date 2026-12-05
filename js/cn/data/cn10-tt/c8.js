/* Công nghệ 10 · Trồng trọt · Chương 8 Bảo vệ môi trường trong trồng trọt (Bài 26–28) và Tổng ôn. Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 26–27 và lời giải (vietjack.com); Bài 28 (thực hành) chưa có bản tóm tắt nên viết theo kĩ thuật trồng nấm rơm phổ biến. */
CN.chapter({
  book: 'cn10-tt', ch: 8, title: 'Bảo vệ môi trường trong trồng trọt',
  lead: 'Ô nhiễm môi trường do trồng trọt và biện pháp hạn chế; công nghệ vi sinh xử lí chất thải; thực hành trồng nấm rơm; tổng ôn cả sách.',
  lessons: [
    {
      no: 26, title: 'Sự cần thiết phải bảo vệ môi trường trong trồng trọt',
      aim: 'Học xong bài này em cần: nêu khái niệm ô nhiễm môi trường; phân tích nguyên nhân, ảnh hưởng; đề xuất biện pháp hạn chế ô nhiễm trong trồng trọt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ruộng đồng không đóng kín: thứ gì rải thừa xuống sẽ <b>ngấm vào đất, trôi xuống nước, bay lên trời</b> rồi quay lại với chính con người.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Ô nhiễm môi trường</b> là sự thay đổi tính chất vật lí, hoá học, sinh học của môi trường theo <b>chiều hướng xấu, vượt ngưỡng cho phép</b>.</p></div>

<h3>II. Nguyên nhân</h3>
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="Đường ô nhiễm từ đồng ruộng: phân bón, thuốc ngấm xuống nước ngầm, chảy ra ao hồ, đốt rơm rạ thải khói vào không khí">
<rect x="2" y="86" width="240" height="40" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<rect x="2" y="126" width="356" height="20" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/>
<path d="M242 86 H358 V126 H242 Z" fill="#fff" stroke="#2a0a14" stroke-width="2"/><path d="M250 96 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#9b1c40" stroke-width="2"/>
<g stroke="#2a0a14" stroke-width="2"><path d="M30 86 V70 M46 86 V68 M62 86 V72"/></g><g fill="#9b1c40"><circle cx="30" cy="68" r="5"/><circle cx="46" cy="65" r="5"/><circle cx="62" cy="69" r="5"/></g>
<path d="M130 86 l10 -18 l8 18 Z" fill="#c8301a"/>
<g fill="none" stroke="#9b1c40" stroke-width="2.5"><path d="M139 66 Q150 52 140 42 Q130 32 142 20"/><path d="M96 100 V128"/><path d="M200 94 H262"/></g>
<g fill="#9b1c40"><path d="M142 12 l-6 11 l11 -1 z"/><path d="M96 138 l-5 -10 h10 z"/><path d="M270 94 l-10 -5 v10 z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14"><text x="154" y="22">khói đốt rơm rạ</text><text x="104" y="118">ngấm xuống</text><text x="182" y="80">rửa trôi</text><text x="300" y="118" text-anchor="middle">ao, hồ</text><text x="180" y="141" text-anchor="middle">nước ngầm</text></g>
</svg></figure>
<ul>
<li><b>Thuốc bảo vệ thực vật, phân bón</b> dùng quá mức, sai cách: ngấm vào đất, xuống nước ngầm, chảy ra ao hồ.</li>
<li><b>Chất thải trồng trọt</b> (rơm rạ, thân lá, vỏ, bao bì thuốc) không xử lí: ô nhiễm đất, nước, không khí.</li>
</ul>

<h3>III. Ảnh hưởng</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Nguồn</th><th>Ảnh hưởng</th></tr></thead>
<tbody>
<tr><td>Chất độc trong thuốc, phân</td><td>Ức chế sinh trưởng, giảm năng suất; hại sức khoẻ con người</td></tr>
<tr><td>Hoạt động trồng trọt không hợp lí</td><td>Hại sinh vật đất, nước; mất cân bằng sinh thái; ô nhiễm thứ cấp</td></tr>
<tr><td>Đốt phụ phẩm</td><td>Khói bụi ô nhiễm không khí, hại người và vật nuôi</td></tr>
</tbody></table></div>

<h3>IV. Biện pháp hạn chế</h3>
<ul>
<li>Phân bón, thuốc theo nguyên tắc <b>đúng loại, đúng liều lượng, đúng thời điểm, đúng phương pháp</b>.</li>
<li>Tăng <b>phân hữu cơ, phân vi sinh</b>.</li>
<li>Dùng <b>thuốc bảo vệ thực vật sinh học, thiên địch</b> thay thuốc hoá học.</li>
<li><b>Không đốt chất thải bừa bãi</b>; thu gom, tái chế.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Hai nguồn chính: <b>hoá chất (phân, thuốc)</b> và <b>chất thải trồng trọt</b>. Giải pháp: <b>4 đúng, hữu cơ – vi sinh, sinh học, không đốt bừa</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phân bón <b>tốt</b> nhưng bón thừa vẫn gây ô nhiễm: nitrate ngấm vào nước, đạm và lân trôi ra ao hồ làm tảo nở hoa. Phân hữu cơ <b>chưa hoai</b> cũng là nguồn ô nhiễm.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Phú dưỡng</b>: N, P dư thừa → tảo bùng phát → tảo chết, vi khuẩn phân huỷ dùng hết oxygen → cá chết. Ruộng lúa ngập nước còn thải <b>CH<sub>4</sub></b>; bón đạm dư sinh <b>N<sub>2</sub>O</b>, đều là khí nhà kính. Tưới "ướt – khô xen kẽ" giúp giảm CH<sub>4</sub>.</div>
`,
      ex: [
        { q: 'Sau vụ gặt, nhiều hộ đốt rơm ngay trên ruộng. Phân tích tác hại và đề xuất hai cách xử lí thay thế.',
          a: '<p>Tác hại: khói bụi, khí độc ảnh hưởng hô hấp, che khuất giao thông; mất hữu cơ, dinh dưỡng, giết sinh vật đất. Thay thế: <b>cày vùi kèm chế phẩm vi sinh</b>; cuộn rơm làm thức ăn trâu bò, <b>trồng nấm rơm</b>, ủ phân hữu cơ vi sinh.</p>' },
        { q: 'Vì sao bón đạm quá liều gây ô nhiễm nước?',
          a: '<p>Cây không hút hết, phần dư chuyển thành <b>nitrate</b> dễ tan, không được keo đất giữ, ngấm xuống nước ngầm hoặc trôi ra ao hồ gây phú dưỡng; nitrate trong nước uống cao có hại cho sức khoẻ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ô nhiễm môi trường là sự thay đổi tính chất của môi trường theo hướng', o: ['tốt hơn, dưới ngưỡng.', 'xấu đi, vượt ngưỡng cho phép.', 'không đổi.', 'chỉ thay đổi màu sắc đất.'], a: 1, why: 'Đúng khái niệm.' },
        { t: 'mc', lv: 1, q: 'Nguyên nhân gây ô nhiễm trong trồng trọt là', o: ['trồng cây che phủ đất.', 'dùng thiên địch trừ sâu.', 'ủ phân hữu cơ hoai mục.', 'lạm dụng thuốc bảo vệ thực vật và phân hoá học.'], a: 3, why: 'Lạm dụng hoá chất là nguồn ô nhiễm.' },
        { t: 'mc', lv: 2, q: 'Biện pháp <b>không</b> giúp hạn chế ô nhiễm là', o: ['đốt toàn bộ phụ phẩm ngay trên ruộng.', 'bón phân đúng liều, đúng lúc.', 'dùng thuốc sinh học thay thuốc hoá học.', 'thu gom bao bì thuốc đã dùng.'], a: 0, why: 'Đốt phụ phẩm gây ô nhiễm không khí.' },
        { t: 'mc', lv: 2, q: 'Hiện tượng ao hồ nở hoa tảo rồi cá chết thường liên quan đến', o: ['thiếu ánh sáng.', 'nước quá sạch.', 'dư thừa N, P trôi từ đồng ruộng.', 'trồng cây bên bờ ao.'], a: 2, why: 'Phú dưỡng do dư N, P.' },
        { t: 'mc', lv: 3, q: 'Một vùng trồng rau muốn giảm ô nhiễm mà vẫn giữ năng suất. Giải pháp tổng hợp hợp lí nhất là', o: ['ngừng hẳn việc bón phân.', 'bón cân đối theo nhu cầu, tăng hữu cơ vi sinh, áp dụng IPM, xử lí phụ phẩm.', 'tăng gấp đôi lượng thuốc phun phòng.', 'xả nước rửa phân thải ra kênh.'], a: 1, why: 'Kết hợp 4 đúng, hữu cơ, IPM và xử lí phụ phẩm.' },
        { t: 'tf', lv: 2, q: 'Xét ô nhiễm trong trồng trọt.', it: [
          ['Thuốc bảo vệ thực vật dư thừa có thể ngấm vào nước ngầm.', 1, 'Đúng.'],
          ['Đốt rơm rạ tạo khói bụi hại sức khoẻ.', 1, 'Đúng.'],
          ['Phân bón hoá học bón bao nhiêu cũng không gây hại.', 0, 'Sai. Thừa gây ô nhiễm đất, nước.'],
          ['Sử dụng thiên địch giúp giảm thuốc hoá học.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 27, title: 'Ứng dụng công nghệ vi sinh trong bảo vệ môi trường và xử lí chất thải trồng trọt',
      aim: 'Học xong bài này em cần: trình bày quy trình sản xuất phân hữu cơ vi sinh và thức ăn ủ chua từ chất thải trồng trọt; nêu vai trò của công nghệ vi sinh với môi trường.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Rơm, thân, lá không phải rác: thả đúng <b>vi sinh vật</b> vào, chúng thành <b>phân bón</b> hoặc <b>thức ăn mùa đông</b> cho trâu bò.</div>

<h3>I. Sản xuất phân bón hữu cơ vi sinh từ chất thải trồng trọt</h3>
<p>Không xử lí thì chất thải gây ô nhiễm; xử lí đúng vừa <b>bảo vệ môi trường</b> vừa có <b>phân bón tốt</b>.</p>
<div class="eq">Chuẩn bị mặt bằng → xử lí nguyên liệu → ủ → theo dõi, đảo trộn đống ủ → trộn bổ sung chế phẩm vi sinh vật<span class="nm">năm bước theo bài học</span></div>

<h3>II. Sản xuất thức ăn ủ chua cho trâu, bò</h3>
<p>Mùa đông thiếu cỏ: ủ chua phụ phẩm giúp <b>tăng protein, tăng tỉ lệ tiêu hoá</b>, trâu bò ăn nhiều hơn, năng suất cao hơn, thức ăn <b>để được lâu</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td>1. Chuẩn bị nguyên liệu</td><td>Phụ phẩm nhặt sạch, băm, nghiền nhỏ; rỉ mật đường hoặc cám ngô, cám gạo; muối ăn; chế phẩm vi sinh</td></tr>
<tr><td>2. Trộn</td><td>Trộn đều các nguyên liệu theo tỉ lệ</td></tr>
<tr><td>3. Ủ</td><td>Ủ trong <b>túi</b> (buộc kín, ghi ngày) hoặc <b>hố ủ</b> có lót; khoảng <b>1 tháng</b> dùng được</td></tr>
</tbody></table></div>

<h3>III. Vai trò của công nghệ vi sinh với môi trường</h3>
<ul>
<li>Chế phẩm từ vi sinh vật hữu ích <b>giảm mùi hôi thối, làm sạch môi trường</b>.</li>
<li><b>Thay thế một phần phân bón, thuốc</b> bảo vệ thực vật hoá học.</li>
<li>Xử lí chất thải, hạn chế ô nhiễm, tạo vòng tuần hoàn hữu cơ.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Phân hữu cơ vi sinh: <b>5 bước</b>. Ủ chua: <b>chuẩn bị – trộn – ủ kín</b>, khoảng 1 tháng. Rỉ mật, cám cung cấp <b>đường</b> cho vi sinh vật lên men.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Ủ chua cần <b>kị khí</b> (nén chặt, kín): để không khí lọt vào sẽ mốc, thối. Ủ phân hữu cơ thì cần <b>đảo trộn</b> để cung cấp oxygen và đều nhiệt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Ủ chua dựa vào vi khuẩn <b>lactic</b>: đường → acid lactic làm <b>pH giảm</b> (khoảng dưới 4,5), ức chế vi khuẩn gây thối. Ủ rơm với <b>urea</b> (kiềm hoá) cũng tăng đạm và độ tiêu hoá. Đây là ví dụ <b>nông nghiệp tuần hoàn</b>: phụ phẩm trồng trọt → thức ăn → phân chuồng → trả lại ruộng.</div>
`,
      ex: [
        { q: 'Một gia đình có nhiều thân cây ngô sau thu hoạch và nuôi 3 con bò. Đề xuất cách dùng thân ngô.',
          a: '<p><b>Ủ chua</b>: băm thân ngô còn xanh, trộn rỉ mật hoặc cám, muối, chế phẩm vi sinh; nén chặt trong túi hoặc hố lót kín; sau khoảng 1 tháng cho bò ăn dần mùa thiếu cỏ.</p>' },
        { q: 'Vì sao khi ủ phân hữu cơ cần theo dõi và đảo trộn đống ủ?',
          a: '<p>Theo dõi nhiệt, ẩm để vi sinh vật hoạt động tốt; <b>đảo trộn</b> bổ sung oxygen, phân giải đều, tránh chỗ bí khí sinh mùi hôi, giúp nhiệt cao diệt mầm bệnh khắp đống.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước cuối cùng của quy trình sản xuất phân hữu cơ vi sinh từ chất thải trồng trọt theo bài học là', o: ['trộn bổ sung chế phẩm vi sinh vật.', 'chuẩn bị mặt bằng.', 'xử lí nguyên liệu.', 'đốt nguyên liệu.'], a: 0, why: 'Bước 5 bổ sung chế phẩm vi sinh.' },
        { t: 'mc', lv: 2, q: 'Mục đích chính của ủ chua phụ phẩm cho trâu bò là', o: ['biến phụ phẩm thành thuốc trừ sâu.', 'làm thức ăn bớt dinh dưỡng.', 'tăng giá trị dinh dưỡng, tiêu hoá và dự trữ thức ăn.', 'diệt hết vi sinh vật có ích trong dạ cỏ.'], a: 2, why: 'Ủ chua giữ, nâng cao chất lượng thức ăn.' },
        { t: 'mc', lv: 2, q: 'Rỉ mật đường hoặc cám được bổ sung khi ủ chua nhằm', o: ['làm khô nguyên liệu.', 'cung cấp đường, tinh bột cho vi sinh vật lên men.', 'thay muối ăn.', 'tạo mùi khai.'], a: 1, why: 'Vi khuẩn lactic cần đường.' },
        { t: 'mc', lv: 2, q: 'Điều kiện cần giữ khi ủ chua thức ăn là', o: ['phơi hở ngoài nắng.', 'đảo trộn hằng ngày cho thoáng khí.', 'ngâm ngập nước.', 'nén chặt, ủ kín.'], a: 3, why: 'Ủ chua cần kị khí.' },
        { t: 'mc', lv: 3, q: 'Trại chăn nuôi gần ruộng có mùi hôi và phụ phẩm chất đống. Giải pháp vi sinh phù hợp là', o: ['dùng chế phẩm vi sinh khử mùi, ủ phụ phẩm thành phân hữu cơ vi sinh.', 'rải thuốc trừ sâu lên đống phụ phẩm.', 'đổ phụ phẩm xuống kênh.', 'chôn lẫn bao bì thuốc vào ruộng.'], a: 0, why: 'Vi sinh vật hữu ích khử mùi, xử lí chất thải.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ vi sinh xử lí chất thải.', it: [
          ['Chất thải trồng trọt có thể làm phân hữu cơ vi sinh.', 1, 'Đúng.'],
          ['Thức ăn ủ chua giúp trâu bò có thức ăn mùa đông.', 1, 'Đúng.'],
          ['Chế phẩm vi sinh làm tăng mùi hôi chuồng trại.', 0, 'Sai. Giúp giảm mùi hôi.'],
          ['Đảo trộn đống phân hữu cơ giúp cung cấp oxygen.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 28, title: 'Thực hành: Sử dụng rơm, rạ để trồng nấm rơm',
      aim: 'Học xong bài này em cần: chuẩn bị được nguyên liệu, giống nấm; thực hiện các bước trồng, chăm sóc, thu hái nấm rơm; bảo đảm an toàn, vệ sinh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Rơm → làm sạch bằng <b>nước vôi</b> → <b>ủ nóng</b> cho mềm → <b>đóng mô, cấy meo</b> → giữ nóng ẩm → <b>hái khi nấm còn hình trứng</b>. Đây là quy trình phổ biến để ôn tập; liều lượng, thời gian cụ thể theo sách và hướng dẫn.</div>

<h3>I. Chuẩn bị</h3>
<ul>
<li><b>Rơm rạ</b> khô sạch, không mốc đen, không nhiễm thuốc trừ cỏ.</li>
<li><b>Meo giống</b> nấm rơm (<i>Volvariella volvacea</i>) mới, trắng, không mốc lạ.</li>
<li><b>Nước vôi</b>, bạt ủ, khuôn gỗ, bình phun, nhiệt kế.</li>
</ul>

<h3>II. Quy trình</h3>
<figure class="fig"><svg viewBox="0 0 360 98" role="img" aria-label="Năm bước trồng nấm rơm: ngâm nước vôi, ủ đống, đóng mô cấy meo, chăm sóc, thu hái">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="2" y="18" width="60" height="58"/><rect x="76" y="18" width="60" height="58"/><rect x="150" y="18" width="60" height="58"/><rect x="224" y="18" width="60" height="58"/><rect x="298" y="18" width="60" height="58" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="32" y="44">Ngâm</text><text x="32" y="60">nước vôi</text><text x="106" y="44">Ủ đống</text><text x="106" y="60">rơm</text><text x="180" y="44">Đóng mô,</text><text x="180" y="60">cấy meo</text><text x="254" y="44">Chăm</text><text x="254" y="60">sóc</text><text x="328" y="52">Thu hái</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M62 47 H70"/><path d="M136 47 H144"/><path d="M210 47 H218"/><path d="M284 47 H292"/></g>
<g fill="#9b1c40"><path d="M76 47 l-7 -5 v10 z"/><path d="M150 47 l-7 -5 v10 z"/><path d="M224 47 l-7 -5 v10 z"/><path d="M298 47 l-7 -5 v10 z"/></g>
</svg></figure>
<ol>
<li><b>Xử lí rơm</b>: ngâm hoặc tưới đẫm nước vôi loãng để diệt bớt mầm bệnh, làm mềm rơm.</li>
<li><b>Ủ đống</b>: chất đống, phủ bạt vài ngày, đảo một lần; rơm nóng lên, mềm, đủ ẩm (nắm chặt rỉ vài giọt nước).</li>
<li><b>Đóng mô, cấy meo</b>: xếp từng lớp rơm vào khuôn, rắc meo <b>viền quanh mép</b> mỗi lớp, nén chặt; lớp trên cùng phủ rơm.</li>
<li><b>Chăm sóc</b>: giữ nhiệt độ khoảng <b>30 – 35 °C</b>, độ ẩm cao; phun sương khi khô; đảo, che đậy; sau vài ngày tơ nấm lan trắng.</li>
<li><b>Thu hái</b>: sau khoảng <b>2 tuần</b>, hái khi nấm còn <b>hình trứng</b>, chưa bung mũ; hái nhẹ cả gốc.</li>
</ol>

<h3>III. An toàn, vệ sinh, đánh giá</h3>
<p>Đeo găng, khẩu trang khi làm với vôi, rơm; rửa tay; dọn bã nấm làm <b>phân hữu cơ</b>. Đánh giá: tơ nấm lan đều, năng suất (kg nấm / kg rơm khô), nấm sạch, không bệnh.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Nấm rơm ưa <b>nóng, ẩm</b>; rơm phải <b>sạch, đã xử lí vôi và ủ</b>; hái ở giai đoạn <b>hình trứng</b> cho ngon.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Hái muộn khi mũ đã xoè, nấm giảm chất lượng. Rơm quá ướt làm mô <b>bí khí, thối</b>; quá khô tơ nấm không lan.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Nấm là <b>sinh vật dị dưỡng</b>, tiết enzyme phân giải cellulose trong rơm: vì thế trồng nấm là cách <b>xử lí chất thải và tạo thực phẩm</b> cùng lúc. Bã rơm sau trồng nấm dễ hoai, làm phân hoặc giá thể.</div>
`,
      ex: [
        { q: 'Mô nấm sau một tuần xuất hiện nhiều mốc xanh đen, tơ nấm rơm ít. Nguyên nhân và cách khắc phục?',
          a: '<p>Rơm bị mốc, xử lí vôi và ủ chưa đạt, meo giống nhiễm tạp, hoặc quá ẩm bí khí. Khắc phục: loại phần mốc, dùng rơm sạch, xử lí vôi và ủ đúng, meo giống tốt, giữ thoáng và ẩm vừa phải.</p>' },
        { q: 'Vì sao trồng nấm rơm góp phần bảo vệ môi trường?',
          a: '<p>Tận dụng rơm rạ thay vì đốt, giảm khói bụi, khí nhà kính; tạo thực phẩm, thu nhập; bã nấm trả lại hữu cơ cho đất.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nguyên liệu chính của bài thực hành trồng nấm rơm là', o: ['mùn cưa gỗ lim.', 'rơm, rạ khô sạch.', 'cát biển.', 'than đá.'], a: 1, why: 'Nấm rơm trồng trên rơm rạ.' },
        { t: 'mc', lv: 2, q: 'Ngâm, tưới rơm bằng nước vôi nhằm', o: ['làm rơm có màu đẹp.', 'diệt bớt mầm bệnh và làm mềm rơm.', 'cung cấp thức ăn chính cho nấm.', 'làm rơm khô hẳn.'], a: 1, why: 'Vôi khử khuẩn, làm mềm.' },
        { t: 'mc', lv: 2, q: 'Thời điểm thu hái nấm rơm cho chất lượng tốt nhất là', o: ['khi mũ nấm đã xoè rộng.', 'khi nấm đã thâm đen.', 'một tháng sau khi mọc.', 'khi nấm còn hình trứng, chưa bung mũ.'], a: 3, why: 'Hái giai đoạn hình trứng.' },
        { t: 'mc', lv: 2, q: 'Meo giống thường được rắc', o: ['viền quanh mép mỗi lớp rơm.', 'chỉ trên nền đất cách xa mô.', 'ngâm trong nước sôi trước khi rắc.', 'trộn với thuốc trừ nấm.'], a: 0, why: 'Rắc viền giúp nấm mọc quanh mô.' },
        { t: 'mc', lv: 3, q: 'Mô nấm đóng quá ướt, ép chặt, mùi chua, tơ nấm không lan. Nguyên nhân chính là', o: ['thiếu ánh sáng mạnh.', 'rơm quá ẩm, bí khí.', 'dùng rơm sạch.', 'nhiệt độ đúng 32 °C.'], a: 1, why: 'Quá ẩm làm thiếu oxygen, dễ thối.' },
        { t: 'tf', lv: 2, q: 'Xét thực hành trồng nấm rơm.', it: [
          ['Nấm rơm ưa điều kiện nóng, ẩm.', 1, 'Đúng.'],
          ['Bã rơm sau trồng nấm có thể ủ làm phân.', 1, 'Đúng.'],
          ['Rơm mốc đen vẫn dùng tốt để trồng nấm.', 0, 'Sai. Phải chọn rơm sạch, không mốc.'],
          ['Nấm rơm tự quang hợp để tạo chất hữu cơ.', 0, 'Sai. Nấm sống dị dưỡng.']
        ] }
      ]
    },
    {
      no: 0, title: 'Tổng ôn Công nghệ 10 · Trồng trọt',
      aim: 'Hệ thống lại cả sách: sơ đồ tư duy tám chương, con số cần nhớ, cặp khái niệm dễ nhầm và câu hỏi tổng hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả sách</b>Một vụ trồng đi từ <b>nền tảng</b> (cây, đất, phân, giống) đến <b>bảo vệ</b> (sâu bệnh), <b>thực hiện</b> (quy trình, thu hoạch, chế biến), <b>nâng tầm</b> (công nghệ cao) và <b>giữ gìn</b> (môi trường).</div>

<h3>Sơ đồ tư duy</h3>
<div class="mind">
<div class="mind-c">Công nghệ 10 · Trồng trọt<small>nền tảng, kĩ thuật, công nghệ, môi trường</small></div>
<div class="node"><h5>Ch.1 · Giới thiệu (Bài 1–2)</h5><ul><li>Vai trò: lương thực, thức ăn, nguyên liệu, xuất khẩu, việc làm</li><li>Phân loại cây: nguồn gốc, sinh học, mục đích</li><li>Yếu tố: giống, ánh sáng, nhiệt, nước, đất, dinh dưỡng, canh tác</li></ul></div>
<div class="node"><h5>Ch.2 · Đất (Bài 3–6)</h5><ul><li>Rắn, lỏng, khí, sinh vật; keo đất</li><li>Chua &lt; 6,6; trung tính 6,6–7,5; kiềm &gt; 7,5</li><li>Cải tạo đất chua, mặn (2,56‰), bạc màu</li><li>Giá thể hữu cơ, trơ cứng; đo pH, EC</li></ul></div>
<div class="node"><h5>Ch.3 · Phân bón (Bài 7–10)</h5><ul><li>Hoá học – hữu cơ – vi sinh</li><li>Ủ nóng, ủ nguội, hỗn hợp</li><li>Cố định đạm, chuyển hoá lân, phân giải hữu cơ</li><li>Nhận biết: tan, mùi khai, màu</li></ul></div>
<div class="node"><h5>Ch.4 · Giống (Bài 11–14)</h5><ul><li>Chọn lọc hỗn hợp, cá thể</li><li>Lai, đột biến, công nghệ gene</li><li>Tác giả → siêu nguyên chủng → nguyên chủng → xác nhận</li><li>Giâm, chiết, ghép, nuôi cấy mô</li></ul></div>
<div class="node"><h5>Ch.5 · Sâu bệnh (Bài 15–18)</h5><ul><li>Canh tác, cơ giới, sinh học, hoá học, IPM</li><li>Sâu tơ, rầy nâu, sâu keo, ruồi đục quả</li><li>Thán thư, greening, đạo ôn, héo xanh</li><li>Chế phẩm vi khuẩn, virus, nấm</li></ul></div>
<div class="node"><h5>Ch.6 · Kĩ thuật (Bài 19–22)</h5><ul><li>Làm đất → gieo trồng → chăm sóc → thu hoạch</li><li>Silo, kho lạnh, chiếu xạ, CA, plasma lạnh</li><li>Sấy lạnh, áp suất cao, chiên chân không</li></ul></div>
<div class="node"><h5>Ch.7 · Công nghệ cao (Bài 23–25)</h5><ul><li>Nhà kính đơn giản, liên hoàn, hiện đại</li><li>Nhỏ giọt, phun sương, phun mưa; IoT</li><li>Thuỷ canh hồi lưu, không hồi lưu; khí canh</li></ul></div>
<div class="node"><h5>Ch.8 · Môi trường (Bài 26–28)</h5><ul><li>Ô nhiễm do hoá chất, chất thải</li><li>Phân hữu cơ vi sinh, thức ăn ủ chua</li><li>Trồng nấm rơm</li></ul></div>
</div>

<h3>Con số cần nhớ</h3>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Số liệu</th></tr></thead>
<tbody>
<tr><td>Hạt đất: cát / limon / sét</td><td>0,02–2 mm / 0,002–0,02 mm / &lt; 0,002 mm</td></tr>
<tr><td>Phần rắn của đất</td><td>Vô cơ ≈ 95%, hữu cơ ≈ 5%</td></tr>
<tr><td>Đất mặn</td><td>Muối tan &gt; 2,56‰</td></tr>
<tr><td>Ủ nóng phân hữu cơ</td><td>60–70 °C</td></tr>
<tr><td>Bảo quản phân vi sinh</td><td>khoảng 4 tháng (hè), 6 tháng (đông)</td></tr>
<tr><td>Sâu chết sau chế phẩm vi khuẩn / virus / nấm</td><td>2–4 / 2–5 / 2–7 ngày</td></tr>
<tr><td>Xử lí áp suất cao</td><td>4–10 °C</td></tr>
<tr><td>Nhà kính đơn giản / hiện đại</td><td>5–10 năm / trên 15 năm</td></tr>
</tbody></table></div>

<h3>Cặp dễ nhầm</h3>
<div class="tbl"><table>
<thead><tr><th>Cặp</th><th>Phân biệt</th></tr></thead>
<tbody>
<tr><td>Phân hữu cơ – phân vi sinh</td><td>Chất hữu cơ – có vi sinh vật sống chọn lọc</td></tr>
<tr><td>Ủ nóng – ủ chua</td><td>Hiếu khí, nóng – kị khí, lên men lactic</td></tr>
<tr><td>Chiết – giâm</td><td>Ra rễ trên cây mẹ – cắt rời rồi ra rễ</td></tr>
<tr><td>Nguyên chủng – xác nhận</td><td>Dùng sản xuất giống xác nhận – dùng trồng đại trà</td></tr>
<tr><td>Đạo ôn – bạc lá</td><td>Nấm – vi khuẩn</td></tr>
<tr><td>Thuỷ canh – khí canh</td><td>Rễ trong dung dịch – rễ trong không khí có sương dinh dưỡng</td></tr>
<tr><td>Chiếu xạ – plasma lạnh</td><td>Xuyên qua sản phẩm – chỉ diệt trên bề mặt</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Cách ôn</b>Học theo bảng so sánh, tự vẽ lại quy trình (nhân giống, chế phẩm vi sinh, ủ phân), luyện câu đúng/sai và đề HSG định hướng Nông nghiệp.</div>
`,
      ex: [
        { q: 'Một hộ trồng rau ăn lá gần khu dân cư muốn sản xuất sạch. Lập phương án ngắn gồm đất, phân, giống, sâu bệnh, thu hoạch, môi trường.',
          a: '<p>Đất: đo pH, bón vôi nếu chua, bổ sung hữu cơ. Phân: hữu cơ hoai + vi sinh, đạm vừa đủ, ngừng bón đạm trước thu hoạch. Giống: kháng bệnh, hợp vụ. Sâu bệnh: luân canh, bẫy, chế phẩm Bt, thiên địch, thuốc theo 4 đúng, đủ cách li. Thu hoạch: đúng độ, sáng sớm, làm mát nhanh. Môi trường: ủ phụ phẩm, thu gom bao bì.</p>' },
        { q: 'Tính: ruộng cần 46 kg N. Dùng urea 46% N cần bao nhiêu kg? Nếu thay bằng NPK 20-10-10 thì cần bao nhiêu để đủ N?',
          a: '<p>Urea: 46 : 0,46 = <b>100 kg</b>. NPK 20-10-10: 46 : 0,20 = <b>230 kg</b> (khi đó đã kèm 23 kg P<sub>2</sub>O<sub>5</sub> và 23 kg K<sub>2</sub>O).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đất có pH = 5,5 thuộc loại', o: ['đất chua.', 'đất trung tính.', 'đất kiềm.', 'đất mặn.'], a: 0, why: 'pH < 6,6.' },
        { t: 'mc', lv: 2, q: 'Loại phân có chứa vi sinh vật sống là', o: ['urea.', 'superphosphate.', 'phân vi sinh.', 'kali chloride.'], a: 2, why: 'Phân vi sinh chứa vi sinh vật sống.' },
        { t: 'mc', lv: 2, q: 'Cấp giống dùng sản xuất đại trà là', o: ['tác giả.', 'siêu nguyên chủng.', 'nguyên chủng.', 'xác nhận.'], a: 3, why: 'Giống xác nhận.' },
        { t: 'mc', lv: 2, q: 'Trong IPM, biện pháp được chú trọng là', o: ['hoá học liều cao định kì.', 'biện pháp sinh học.', 'đốt đồng.', 'bỏ ruộng.'], a: 1, why: 'IPM chú trọng sinh học.' },
        { t: 'mc', lv: 2, q: 'Hệ thống trồng cây có bơm đưa dung dịch đi rồi thu về bể là', o: ['thuỷ canh hồi lưu.', 'thuỷ canh không hồi lưu.', 'canh tác đất.', 'nuôi cấy mô.'], a: 0, why: 'Hồi lưu là tuần hoàn.' },
        { t: 'mc', lv: 3, q: 'Ruộng cần 92 kg N. Khối lượng urea (46% N) cần bón là', o: ['92 kg.', '142 kg.', '200 kg.', '460 kg.'], a: 2, fix: 1, why: '92 : 0,46 = 200 kg.' },
        { t: 'mc', lv: 3, q: 'Cặp bệnh và tác nhân nào đúng?', o: ['Đạo ôn – vi khuẩn.', 'Thán thư – virus.', 'Héo xanh – nấm.', 'Vàng lá greening – vi khuẩn.'], a: 3, why: 'Greening do vi khuẩn Candidatus Liberibacter.' },
        { t: 'mc', lv: 3, q: 'Muốn nhân nhanh hàng vạn cây giống sạch bệnh, đồng đều, nên dùng', o: ['gieo hạt F<sub>2</sub> của giống lai.', 'nuôi cấy mô tế bào.', 'chiết cành.', 'ghép từng cây một.'], a: 1, why: 'Nuôi cấy mô cho hệ số nhân cao, sạch bệnh.' },
        { t: 'tf', lv: 2, q: 'Tổng hợp về đất, phân, giống.', it: [
          ['Keo âm giữ được cation K<sup>+</sup>, NH<sub>4</sub><sup>+</sup>.', 1, 'Đúng.'],
          ['Ủ nóng phân hữu cơ diễn ra trong điều kiện hiếu khí.', 1, 'Đúng.'],
          ['Chọn lọc hỗn hợp cho hiệu quả cao hơn chọn lọc cá thể.', 0, 'Sai. Chọn lọc hỗn hợp đơn giản nhưng hiệu quả không cao.'],
          ['Phân lân chủ yếu dùng bón thúc lúc cây sắp thu hoạch.', 0, 'Sai. Chủ yếu bón lót.']
        ] },
        { t: 'tf', lv: 3, q: 'Tổng hợp về bảo vệ cây và môi trường.', it: [
          ['Thả ong kí sinh trứng sâu là biện pháp sinh học.', 1, 'Đúng.'],
          ['Chế phẩm virus được nhân nuôi trên vật chủ sống.', 1, 'Đúng.'],
          ['Khí canh tốn ít điện và không sợ mất điện.', 0, 'Sai. Khí canh tốn điện, mất điện rễ khô nhanh.'],
          ['Ủ chua là quá trình kị khí tạo acid lactic.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
